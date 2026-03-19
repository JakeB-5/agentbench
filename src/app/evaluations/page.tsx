import { EvaluationTable } from "@/components/evaluation-table";
import { mockEvaluations } from "@/lib/mock-data";
import { FlaskConical, Plus } from "lucide-react";

export default function EvaluationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Evaluations</h1>
          <p className="text-gray-400 mt-1">Manage and run evaluation suites against your agents</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          New Evaluation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: "Response Quality Suite", tests: 150, lastRun: "2 hours ago", avgScore: 94.2 },
          { name: "Hallucination Detection", tests: 80, lastRun: "1 day ago", avgScore: 67.8 },
          { name: "Latency Benchmark", tests: 100, lastRun: "2 days ago", avgScore: 88.5 },
        ].map((suite) => (
          <div key={suite.name} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <FlaskConical className="w-5 h-5 text-violet-400" />
              <span className="text-xs text-gray-500">{suite.lastRun}</span>
            </div>
            <h3 className="text-sm font-semibold text-white">{suite.name}</h3>
            <p className="text-xs text-gray-400 mt-1">{suite.tests} test cases</p>
            <div className="mt-3 pt-3 border-t border-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Avg. Score</span>
                <span className={`text-sm font-bold ${suite.avgScore >= 80 ? "text-emerald-400" : suite.avgScore >= 60 ? "text-yellow-400" : "text-red-400"}`}>
                  {suite.avgScore}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <EvaluationTable evaluations={mockEvaluations} />
    </div>
  );
}
