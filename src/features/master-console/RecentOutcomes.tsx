import { GlassPanel } from "@/components/ui/GlassPanel";
import { CheckCircle2 } from "lucide-react";

const outcomes = [
  { time: "10:42 AM", desc: "Weekly analytics report compiled and stored." },
  { time: "09:15 AM", desc: "Database backup verified on Contabo VPS." },
  { time: "08:30 AM", desc: "Morning system health check passed." },
];

export function RecentOutcomes() {
  return (
    <GlassPanel className="p-6 flex flex-col h-full">
      <h3 className="text-sm font-medium text-white mb-6">Recent Outcomes</h3>
      
      <div className="space-y-4 mt-auto">
        {outcomes.map((outcome, i) => (
          <div key={i} className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-accent-emerald mt-0.5 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-sm text-gray-300">{outcome.desc}</p>
              <p className="text-xs font-mono text-gray-500 mt-1">{outcome.time}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
