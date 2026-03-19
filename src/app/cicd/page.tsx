import { GitBranch, Copy, CheckCircle, Terminal } from "lucide-react";

const yamlExample = `name: AgentBench Evaluation
on:
  pull_request:
    branches: [main]

jobs:
  evaluate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Run AgentBench Evaluation
        uses: anylabs/agentbench-action@v1
        with:
          api-key: \${{ secrets.AGENTBENCH_API_KEY }}
          agent-id: "agent-1"
          suite-id: "suite-1"
          fail-threshold: 70

      - name: Comment PR with Results
        if: always()
        uses: anylabs/agentbench-comment@v1
        with:
          api-key: \${{ secrets.AGENTBENCH_API_KEY }}`;

const webhookExample = `curl -X POST https://api.agentbench.dev/v1/evaluate \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "agent-1",
    "suite_id": "suite-1",
    "metadata": {
      "commit_sha": "a3f8b2c",
      "branch": "main",
      "triggered_by": "webhook"
    }
  }'`;

export default function CICDPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">CI/CD Integration</h1>
        <p className="text-gray-400 mt-1">Integrate AgentBench into your deployment pipeline</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "GitHub Actions", status: "Available", icon: GitBranch, desc: "Native GitHub Actions integration" },
          { title: "Webhook API", status: "Available", icon: Terminal, desc: "Trigger evaluations via REST API" },
          { title: "GitLab CI", status: "Coming Soon", icon: GitBranch, desc: "GitLab pipeline integration" },
        ].map((item) => (
          <div key={item.title} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <item.icon className="w-5 h-5 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">{item.title}</h3>
            </div>
            <p className="text-xs text-gray-400 mb-3">{item.desc}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${item.status === "Available" ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/10" : "border-gray-700 text-gray-500 bg-gray-800"}`}>
              {item.status}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">GitHub Actions Workflow</h3>
          <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            <Copy className="w-3.5 h-3.5" />
            Copy
          </button>
        </div>
        <pre className="p-5 text-sm text-gray-300 overflow-x-auto font-mono leading-relaxed">
          {yamlExample}
        </pre>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">Webhook API</h3>
          <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            <Copy className="w-3.5 h-3.5" />
            Copy
          </button>
        </div>
        <pre className="p-5 text-sm text-gray-300 overflow-x-auto font-mono leading-relaxed">
          {webhookExample}
        </pre>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-base font-semibold text-white mb-4">Setup Checklist</h3>
        <div className="space-y-3">
          {[
            { text: "Generate API key in Settings", done: true },
            { text: "Add AGENTBENCH_API_KEY to repository secrets", done: true },
            { text: "Copy workflow file to .github/workflows/", done: false },
            { text: "Configure fail threshold for quality gate", done: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <CheckCircle className={`w-4 h-4 ${item.done ? "text-emerald-400" : "text-gray-600"}`} />
              <span className={`text-sm ${item.done ? "text-gray-300" : "text-gray-500"}`}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
