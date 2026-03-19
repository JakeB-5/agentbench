import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const agentId = searchParams.get("agentId");
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "20");

    const where: Record<string, unknown> = {};
    if (agentId) where.agentId = agentId;
    if (status) where.status = status;

    const evaluations = await prisma.evaluation.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit,
      include: {
        agent: { select: { name: true, framework: true } },
        evalSuite: { select: { name: true } },
      },
    });

    return NextResponse.json(evaluations);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch evaluations" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { agentId, evalSuiteId, triggeredBy, commitSha, branch } = body;

    if (!agentId || !evalSuiteId) {
      return NextResponse.json(
        { error: "agentId and evalSuiteId are required" },
        { status: 400 }
      );
    }

    const evaluation = await prisma.evaluation.create({
      data: {
        agentId,
        evalSuiteId,
        triggeredBy: triggeredBy || "manual",
        commitSha,
        branch,
        status: "pending",
      },
    });

    // In production, this would trigger an async evaluation job
    // For demo, we simulate by updating after creation
    simulateEvaluation(evaluation.id);

    return NextResponse.json(evaluation, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create evaluation" },
      { status: 500 }
    );
  }
}

async function simulateEvaluation(evaluationId: string) {
  // Simulate: mark as running
  await prisma.evaluation.update({
    where: { id: evaluationId },
    data: { status: "running" },
  });

  // Simulate: complete after delay (in production, this would be a background job)
  setTimeout(async () => {
    try {
      const totalTests = Math.floor(Math.random() * 100) + 50;
      const passedTests = Math.floor(totalTests * (0.6 + Math.random() * 0.35));
      const failedTests = totalTests - passedTests;
      const score = (passedTests / totalTests) * 100;

      await prisma.evaluation.update({
        where: { id: evaluationId },
        data: {
          status: "completed",
          score,
          totalTests,
          passedTests,
          failedTests,
          duration: Math.floor(Math.random() * 60000) + 10000,
        },
      });
    } catch {
      // Ignore errors in simulation
    }
  }, 5000);
}
