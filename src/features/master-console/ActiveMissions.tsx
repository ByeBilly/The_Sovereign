import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";

const missions = [
  { id: "M-092", title: "Daily Briefing", agent: "Jyebot", status: "In Progress", progress: "80%" },
  { id: "M-093", title: "Server Stability Watch", agent: "Paperclip", status: "Monitoring", progress: "---" },
];

export function ActiveMissions() {
  return (
    <GlassPanel className="p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-white">Active Missions</h3>
        <span className="text-[10px] uppercase tracking-widest text-gray-500">2 Active</span>
      </div>
      
      <div className="space-y-3 mt-auto">
        {missions.map((mission) => (
          <div key={mission.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between group hover:bg-white/[0.04] transition-colors">
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-gray-500">{mission.id}</span>
              <div>
                <p className="text-sm text-gray-200">{mission.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">Assigned: {mission.agent}</p>
              </div>
            </div>
            <TacticalData label="Status" value={mission.status} status={mission.status === "In Progress" ? "blue" : "neutral"} className="items-end text-right" />
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
