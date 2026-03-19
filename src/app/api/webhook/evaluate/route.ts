import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    // Validate API key
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing or invalid authorization header" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { agent_id, suite_id, metadata } = body;

    if (!agent_id || !suite_id) {
      return NextResponse.json(
        { error: "agent_id and suite_id are required" },
        { status: 400 }
      );
    }

    // Verify agent exists
    const agent = await prisma.agent.findUnique({ where: { id: agent_id } });
    if (!agent) {
      return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    }

    // Verify suite exists
    const suite = await prisma.evalSuite.findUnique({ where: { id: suite_id } });
    if (!suite) {
      return NextResponse.json({ error: "Eval suite not found" }, { status: 404 });
    }

    // Create evaluation
    const evaluation = await prisma.evaluation.create({
      data: {
        agentId: agent_id,
        evalSuiteId: suite_id,
        triggeredBy: metadata?.triggered_by || "webhook",
        commitSha: metadata?.commit_sha || null,
        branch: metadata?.branch || null,
        status: "pending",
      },
    });

    return NextResponse.json(
      {
        id: evaluation.id,
        status: evaluation.status,
        message: "Evaluation queued successfully",
      },
      { status: 202 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
