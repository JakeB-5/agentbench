"use client";

import { cn, getStatusColor, getScoreColor, formatDate } from "@/lib/utils";
import { GitBranch } from "lucide-react";

interface EvaluationRow {
  id: string;
  agentName: string;
  suiteName: string;
  status: string;
  score: number | null;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  duration: number | null;
  triggeredBy: string;
  commitSha: string | null;
  branch: string | null;
  createdAt: Date;
}

export function EvaluationTable({ evaluations }: { evaluations: EvaluationRow[] }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-800">
        <h3 className="text-base font-semibold text-white">Recent Evaluations</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Agent</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Suite</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Score</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Tests</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Source</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {evaluations.map((evaluation) => (
              <tr key={evaluation.id} className="hover:bg-gray-800/30 transition-colors cursor-pointer">
                <td className="px-5 py-3.5">
                  <p className="text-sm font-medium text-white">{evaluation.agentName}</p>
                </td>
                <td className="px-5 py-3.5">
                  <p className="text-sm text-gray-300">{evaluation.suiteName}</p>
                </td>
                <td className="px-5 py-3.5">
                  <span className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                    getStatusColor(evaluation.status)
                  )}>
                    {evaluation.status === "running" && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-1.5 animate-pulse" />
                    )}
                    {evaluation.status}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  {evaluation.score !== null ? (
                    <span className={cn("text-sm font-semibold", getScoreColor(evaluation.score))}>
                      {evaluation.score.toFixed(1)}
                    </span>
                  ) : (
                    <span className="text-sm text-gray-500">—</span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 text-xs">
                    <span className="text-emerald-400">{evaluation.passedTests}</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-red-400">{evaluation.failedTests}</span>
                    <span className="text-gray-600">/</span>
                    <span className="text-gray-400">{evaluation.totalTests}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    {evaluation.commitSha && (
                      <span className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-800 px-2 py-0.5 rounded font-mono">
                        <GitBranch className="w-3 h-3" />
                        {evaluation.commitSha}
                      </span>
                    )}
                    <span className="text-xs text-gray-500">{evaluation.triggeredBy}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs text-gray-500">{formatDate(evaluation.createdAt)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
