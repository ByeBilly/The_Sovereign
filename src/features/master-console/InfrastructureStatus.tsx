import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { Server, Laptop } from "lucide-react";

interface InfrastructureStatusProps {
  type: "local" | "vps";
}

export function InfrastructureStatus({ type }: InfrastructureStatusProps) {
  const isLocal = type === "local";
  const title = isLocal ? "Local Edge" : "Contabo VPS";
  const Icon = isLocal ? Laptop : Server;
  const status = isLocal ? "emerald" : "blue";

  return (
    <GlassPanel className="p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-white/5 border border-white/10">
          <Icon className="w-4 h-4 text-gray-300" strokeWidth={1.5} />
        </div>
        <h3 className="text-sm font-medium text-white">{title}</h3>
      </div>

      <div className="space-y-5 mt-auto">
        <TacticalData label="Status" value={isLocal ? "ONLINE" : "SYNCED"} status={status} />
        <div className="grid grid-cols-2 gap-4">
          <TacticalData label="CPU" value={isLocal ? "18%" : "64%"} />
          <TacticalData label="RAM" value={isLocal ? "12GB" : "28GB"} />
        </div>
      </div>
    </GlassPanel>
  );
}
