import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const suites = await prisma.evalSuite.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { evaluations: true },
        },
      },
    });
    return NextResponse.json(suites);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch eval suites" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, testCases } = body;

    if (!name || !testCases) {
      return NextResponse.json(
        { error: "Name and testCases are required" },
        { status: 400 }
      );
    }

    const suite = await prisma.evalSuite.create({
      data: {
        name,
        description,
        testCases: typeof testCases === "string" ? testCases : JSON.stringify(testCases),
      },
    });

    return NextResponse.json(suite, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create eval suite" },
      { status: 500 }
    );
  }
}
