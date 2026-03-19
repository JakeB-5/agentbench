import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const agentId = searchParams.get("agentId");
    const days = parseInt(searchParams.get("days") || "30");

    const since = new Date();
    since.setDate(since.getDate() - days);

    const where: Record<string, unknown> = {
      createdAt: { gte: since },
    };
    if (agentId) where.agentId = agentId;

    const costs = await prisma.costRecord.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        agent: { select: { name: true } },
      },
    });

    // Aggregate stats
    const totalCost = costs.reduce((sum, c) => sum + c.cost, 0);
    const totalTokens = costs.reduce((sum, c) => sum + c.totalTokens, 0);

    // Group by agent
    const byAgent = costs.reduce((acc, c) => {
      const name = c.agent.name;
      if (!acc[name]) acc[name] = { cost: 0, tokens: 0 };
      acc[name].cost += c.cost;
      acc[name].tokens += c.totalTokens;
      return acc;
    }, {} as Record<string, { cost: number; tokens: number }>);

    return NextResponse.json({
      records: costs,
      summary: { totalCost, totalTokens, byAgent },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch costs" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { agentId, inputTokens, outputTokens, model, operation } = body;

    if (!agentId || inputTokens === undefined || outputTokens === undefined) {
      return NextResponse.json(
        { error: "agentId, inputTokens, and outputTokens are required" },
        { status: 400 }
      );
    }

    const totalTokens = inputTokens + outputTokens;
    // Simple cost calculation based on model
    const costPerToken: Record<string, number> = {
      "gpt-4": 0.00003,
      "gpt-4o": 0.000005,
      "claude-3-opus": 0.00003,
      "claude-3-sonnet": 0.000006,
      "claude-3-haiku": 0.0000005,
    };
    const rate = costPerToken[model] || 0.00001;
    const cost = totalTokens * rate;

    const record = await prisma.costRecord.create({
      data: {
        agentId,
        inputTokens,
        outputTokens,
        totalTokens,
        cost,
        model: model || "unknown",
        operation: operation || "inference",
      },
    });

    return NextResponse.json(record, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to record cost" },
      { status: 500 }
    );
  }
}
