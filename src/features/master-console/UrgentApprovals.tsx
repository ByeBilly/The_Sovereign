import { GlassPanel } from "@/components/ui/GlassPanel";
import { ShieldAlert } from "lucide-react";

const approvals = [
  { id: "REQ-441", title: "Release content batch", dept: "Marketing" },
  { id: "REQ-442", title: "Apply VPS load redistribution", dept: "Ops" },
];

export function UrgentApprovals() {
  return (
    <GlassPanel className="p-6 flex flex-col h-full border-accent-amber/20 bg-accent-amber/[0.02]">
      <div className="flex items-center gap-3 mb-6">
        <ShieldAlert className="w-4 h-4 text-accent-amber" strokeWidth={1.5} />
        <h3 className="text-sm font-medium text-white">Action Required</h3>
      </div>
      
      <div className="space-y-3 mt-auto">
        {approvals.map((req) => (
          <div key={req.id} className="p-3 rounded-lg bg-black/20 border border-white/5 flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <span className="text-sm text-gray-200">{req.title}</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-[10px] uppercase tracking-widest text-gray-500">{req.dept}</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs font-medium text-gray-400 hover:text-white transition-colors">Reject</button>
                <button className="px-3 py-1 text-xs font-medium text-black bg-accent-amber hover:bg-amber-400 rounded transition-colors">Approve</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
