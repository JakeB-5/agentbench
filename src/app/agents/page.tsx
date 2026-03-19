import { mockAgents } from "@/lib/mock-data";
import { Bot, Plus, ExternalLink, Activity } from "lucide-react";

const frameworkColors: Record<string, string> = {
  langchain: "bg-green-500/10 text-green-400 border-green-500/20",
  crewai: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  autogen: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  custom: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Agents</h1>
          <p className="text-gray-400 mt-1">Register and manage your AI agents</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus className="w-4 h-4" />
          Register Agent
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockAgents.map((agent) => (
          <div key={agent.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{agent.description}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${frameworkColors[agent.framework] || frameworkColors.custom}`}>
                {agent.framework}
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Active</span>
                </div>
                {agent.endpoint && (
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="font-mono truncate max-w-[200px]">{agent.endpoint}</span>
                  </div>
                )}
              </div>
              <span className="text-xs text-gray-500">
                Updated {agent.updatedAt.toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
