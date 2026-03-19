import { Key, Users, Bell, Shield } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account, API keys, and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* API Keys */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Key className="w-4 h-4 text-violet-400" />
              <h3 className="text-base font-semibold text-white">API Keys</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div>
                  <p className="text-sm text-white font-mono">ab_live_****...7f3d</p>
                  <p className="text-xs text-gray-500 mt-0.5">Created Mar 1, 2026 · Last used 2 hours ago</p>
                </div>
                <button className="text-xs px-3 py-1 rounded border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors">
                  Revoke
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div>
                  <p className="text-sm text-white font-mono">ab_test_****...2a1c</p>
                  <p className="text-xs text-gray-500 mt-0.5">Created Mar 15, 2026 · Last used 5 days ago</p>
                </div>
                <button className="text-xs px-3 py-1 rounded border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors">
                  Revoke
                </button>
              </div>
            </div>
            <button className="mt-3 flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
              Generate New Key
            </button>
          </div>

          {/* Team */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-emerald-400" />
              <h3 className="text-base font-semibold text-white">Team Members</h3>
            </div>
            <div className="space-y-3">
              {[
                { name: "Jin Park", email: "jin@anylabs.dev", role: "Owner" },
                { name: "Alex Kim", email: "alex@anylabs.dev", role: "Admin" },
                { name: "Sarah Lee", email: "sarah@anylabs.dev", role: "Member" },
              ].map((member) => (
                <div key={member.email} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-white">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm text-white">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.email}</p>
                    </div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full border border-gray-700 text-gray-400">
                    {member.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar settings */}
        <div className="space-y-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-4 h-4 text-yellow-400" />
              <h3 className="text-base font-semibold text-white">Notifications</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: "Evaluation completed", enabled: true },
                { label: "Evaluation failed", enabled: true },
                { label: "Budget alert", enabled: true },
                { label: "Weekly report", enabled: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-300">{item.label}</span>
                  <div className={`w-9 h-5 rounded-full transition-colors ${item.enabled ? "bg-violet-500" : "bg-gray-700"} relative cursor-pointer`}>
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${item.enabled ? "left-[18px]" : "left-0.5"}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-cyan-400" />
              <h3 className="text-base font-semibold text-white">Plan</h3>
            </div>
            <div className="space-y-2">
              <p className="text-lg font-bold text-white">Free</p>
              <p className="text-xs text-gray-400">5 agents · 1,000 evals/mo · 1 team member</p>
              <button className="w-full mt-3 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-medium rounded-lg transition-all">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
