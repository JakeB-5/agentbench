import { CostChart } from "@/components/cost-chart";
import { StatCard } from "@/components/stat-card";
import { mockCostData } from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { DollarSign, Zap, AlertTriangle, TrendingDown } from "lucide-react";

export default function CostsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Cost Monitor</h1>
        <p className="text-gray-400 mt-1">Track token usage and manage budgets across your agents</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Monthly Spend"
          value={formatCurrency(mockCostData.totalMonth)}
          change={`${((mockCostData.totalMonth / mockCostData.budgetLimit) * 100).toFixed(0)}% of $${mockCostData.budgetLimit} budget`}
          changeType="neutral"
          icon={DollarSign}
          iconColor="text-cyan-400"
        />
        <StatCard
          title="Total Tokens"
          value={formatNumber(mockCostData.totalTokens)}
          change="This month"
          changeType="neutral"
          icon={Zap}
          iconColor="text-yellow-400"
        />
        <StatCard
          title="Budget Remaining"
          value={formatCurrency(mockCostData.budgetLimit - mockCostData.totalMonth)}
          change="12 days left in period"
          changeType="positive"
          icon={TrendingDown}
          iconColor="text-emerald-400"
        />
        <StatCard
          title="Active Alerts"
          value="1"
          change="80% threshold warning"
          changeType="negative"
          icon={AlertTriangle}
          iconColor="text-red-400"
        />
      </div>

      <CostChart data={mockCostData.daily} />

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-800">
          <h3 className="text-base font-semibold text-white">Cost by Agent</h3>
        </div>
        <div className="p-5 space-y-4">
          {mockCostData.byAgent.map((agent) => (
            <div key={agent.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-300">{agent.name}</span>
                <span className="text-white font-medium">{formatCurrency(agent.cost)}</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all"
                  style={{ width: `${agent.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-base font-semibold text-white mb-4">Budget Alerts</h3>
        <div className="space-y-3">
          {[
            { name: "Monthly Spend Alert", threshold: 200, period: "monthly", active: true, triggered: false },
            { name: "Daily Spike Alert", threshold: 30, period: "daily", active: true, triggered: true },
            { name: "Per-Agent Limit", threshold: 50, period: "monthly", active: false, triggered: false },
          ].map((alert) => (
            <div key={alert.name} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${alert.active ? (alert.triggered ? "bg-red-400 animate-pulse" : "bg-emerald-400") : "bg-gray-600"}`} />
                <div>
                  <p className="text-sm text-white">{alert.name}</p>
                  <p className="text-xs text-gray-500">Threshold: {formatCurrency(alert.threshold)} / {alert.period}</p>
                </div>
              </div>
              <button className={`text-xs px-3 py-1 rounded-full border ${alert.active ? "border-emerald-500/20 text-emerald-400" : "border-gray-700 text-gray-500"}`}>
                {alert.active ? "Active" : "Disabled"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
