import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create agents
  const agents = await Promise.all([
    prisma.agent.create({
      data: {
        name: "Customer Support Agent",
        framework: "langchain",
        description: "Handles customer inquiries and ticket resolution",
        endpoint: "https://api.example.com/agents/support",
      },
    }),
    prisma.agent.create({
      data: {
        name: "Code Review Agent",
        framework: "crewai",
        description: "Automated code review and suggestions",
        endpoint: "https://api.example.com/agents/codereview",
      },
    }),
    prisma.agent.create({
      data: {
        name: "Data Analysis Agent",
        framework: "autogen",
        description: "Analyzes datasets and generates reports",
        endpoint: "https://api.example.com/agents/analyst",
      },
    }),
    prisma.agent.create({
      data: {
        name: "Content Writer Agent",
        framework: "langchain",
        description: "Generates marketing copy and blog posts",
        endpoint: "https://api.example.com/agents/writer",
      },
    }),
  ]);

  // Create eval suites
  const suites = await Promise.all([
    prisma.evalSuite.create({
      data: {
        name: "Response Quality Suite",
        description: "Tests response accuracy, relevance, and completeness",
        testCases: JSON.stringify([
          { input: "How do I reset my password?", expected: "password reset instructions", type: "similarity" },
          { input: "I want a refund", expected: "refund process explanation", type: "similarity" },
        ]),
      },
    }),
    prisma.evalSuite.create({
      data: {
        name: "Hallucination Detection",
        description: "Detects factual inaccuracies and made-up information",
        testCases: JSON.stringify([
          { input: "What is the company return policy?", context: "30-day return policy", type: "faithfulness" },
        ]),
      },
    }),
    prisma.evalSuite.create({
      data: {
        name: "Latency Benchmark",
        description: "Measures response time under various conditions",
        testCases: JSON.stringify([
          { input: "Quick question", maxLatency: 2000, type: "latency" },
        ]),
      },
    }),
  ]);

  // Create evaluations
  const evaluationData = [
    { agentIdx: 0, suiteIdx: 0, status: "completed", score: 94.2, total: 150, passed: 141, failed: 9, duration: 45200, by: "ci", sha: "a3f8b2c", branch: "main" },
    { agentIdx: 1, suiteIdx: 1, status: "completed", score: 67.8, total: 80, passed: 54, failed: 26, duration: 32100, by: "webhook", sha: "f91d3e7", branch: "feature/new-model" },
    { agentIdx: 2, suiteIdx: 2, status: "completed", score: 88.5, total: 100, passed: 89, failed: 11, duration: 28700, by: "scheduled", sha: null, branch: "main" },
    { agentIdx: 3, suiteIdx: 0, status: "failed", score: 42.1, total: 60, passed: 25, failed: 35, duration: 18400, by: "ci", sha: "b22e4a1", branch: "dev" },
  ];

  for (const e of evaluationData) {
    await prisma.evaluation.create({
      data: {
        agentId: agents[e.agentIdx].id,
        evalSuiteId: suites[e.suiteIdx].id,
        status: e.status,
        score: e.score,
        totalTests: e.total,
        passedTests: e.passed,
        failedTests: e.failed,
        duration: e.duration,
        triggeredBy: e.by,
        commitSha: e.sha,
        branch: e.branch,
      },
    });
  }

  // Create cost records
  for (const agent of agents) {
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const inputTokens = Math.floor(Math.random() * 50000) + 10000;
      const outputTokens = Math.floor(Math.random() * 20000) + 5000;
      await prisma.costRecord.create({
        data: {
          agentId: agent.id,
          inputTokens,
          outputTokens,
          totalTokens: inputTokens + outputTokens,
          cost: (inputTokens + outputTokens) * 0.00001,
          model: ["gpt-4", "claude-3-sonnet", "gpt-4o"][Math.floor(Math.random() * 3)],
          operation: "evaluation",
          createdAt: date,
        },
      });
    }
  }

  // Create budget alerts
  await prisma.budgetAlert.create({
    data: {
      name: "Monthly Spend Limit",
      threshold: 200,
      period: "monthly",
      isActive: true,
    },
  });

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
