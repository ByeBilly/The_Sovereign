import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";

export function SystemSummary() {
  return (
    <GlassPanel className="p-6 md:p-8 flex flex-col justify-between h-full min-h-[200px]">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-lg font-medium text-white tracking-tight mb-1">Executive Summary</h2>
          <p className="text-sm text-gray-400">All sovereign boundaries intact. 3 outcomes delivered in the last hour.</p>
        </div>
        <div className="px-3 py-1 rounded-full bg-accent-emerald/10 border border-accent-emerald/20 text-accent-emerald text-xs font-mono tracking-tight">
          SYS.STABLE
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <TacticalData label="Active Agents" value="12 / 12" status="emerald" />
        <TacticalData label="Compute Load" value="42.8%" status="neutral" />
        <TacticalData label="Pending Approvals" value="02" status="amber" />
        <TacticalData label="Network Health" value="Optimal" status="emerald" />
      </div>
    </GlassPanel>
  );
}
