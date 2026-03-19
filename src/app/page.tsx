import { StatCard } from "@/components/stat-card";
import { EvaluationTable } from "@/components/evaluation-table";
import { CostChart } from "@/components/cost-chart";
import { ScoreChart } from "@/components/score-chart";
import { mockEvaluations, mockCostData, mockScoreHistory } from "@/lib/mock-data";
import { FlaskConical, Bot, DollarSign, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const avgScore = mockEvaluations
    .filter((e) => e.score !== null)
    .reduce((sum, e) => sum + (e.score || 0), 0) / mockEvaluations.filter((e) => e.score !== null).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Overview of your AI agent evaluations and costs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Evaluations"
          value="47"
          change="+12 this week"
          changeType="positive"
          icon={FlaskConical}
          iconColor="text-violet-400"
        />
        <StatCard
          title="Active Agents"
          value="4"
          change="All healthy"
          changeType="positive"
          icon={Bot}
          iconColor="text-emerald-400"
        />
        <StatCard
          title="Avg. Quality Score"
          value={avgScore.toFixed(1)}
          change="+2.3 vs last week"
          changeType="positive"
          icon={TrendingUp}
          iconColor="text-yellow-400"
        />
        <StatCard
          title="Monthly Cost"
          value={formatCurrency(mockCostData.totalMonth)}
          change={`${((mockCostData.totalMonth / mockCostData.budgetLimit) * 100).toFixed(0)}% of budget`}
          changeType="neutral"
          icon={DollarSign}
          iconColor="text-cyan-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CostChart data={mockCostData.daily} />
        <ScoreChart data={mockScoreHistory} />
      </div>

      <EvaluationTable evaluations={mockEvaluations} />
    </div>
  );
}
