import React from "react";
import { motion } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { MachinedButton } from "@/components/ui/MachinedButton";
import { Server, Laptop, Cloud, Zap, Activity } from "lucide-react";

const nodes = [
  {
    id: "local",
    name: "Local Edge",
    hardware: "Nitro V15",
    icon: Laptop,
    status: "emerald",
    metrics: { cpu: "18%", ram: "12GB / 32GB", latency: "2ms", queue: "0" }
  },
  {
    id: "vps",
    name: "Sovereign VPS",
    hardware: "Contabo 8-Core",
    icon: Server,
    status: "blue",
    metrics: { cpu: "64%", ram: "28GB / 32GB", latency: "45ms", queue: "14" }
  },
  {
    id: "cloud",
    name: "External APIs",
    hardware: "OpenAI / Anthropic",
    icon: Cloud,
    status: "neutral",
    metrics: { cpu: "---", ram: "---", latency: "120ms", queue: "3" }
  }
];

export default function InfrastructureHealth() {
  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Infrastructure</h1>
          <p className="text-gray-500 text-sm mt-1">Edge-to-cloud telemetry and workload distribution.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-accent-blue/10 border border-accent-blue/20">
          <Activity className="w-4 h-4 text-accent-blue" />
          <span className="text-xs font-mono text-accent-blue tracking-widest">GRID SYNCED</span>
        </div>
      </header>

      {/* Energy Flow / Node Map */}
      <GlassPanel className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden mb-6">
        {/* Animated connection lines */}
        <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-white/5 hidden md:block z-0">
          <motion.div 
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-1/3 h-full bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent"
          />
        </div>

        {nodes.map((node, i) => (
          <div key={node.id} className="relative z-10 flex flex-col items-center gap-4 w-full md:w-1/3 my-6 md:my-0">
            <div className={`w-16 h-16 rounded-full bg-obsidian-800 border border-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] relative`}>
              <node.icon className={`w-6 h-6 ${node.status === 'emerald' ? 'text-accent-emerald' : node.status === 'blue' ? 'text-accent-blue' : 'text-gray-400'}`} strokeWidth={1.5} />
              {/* Node Pulse */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                className={`absolute inset-0 rounded-full blur-md ${node.status === 'emerald' ? 'bg-accent-emerald' : node.status === 'blue' ? 'bg-accent-blue' : 'bg-gray-500'}`}
              />
            </div>
            <div className="text-center">
              <h3 className="text-sm font-medium text-white">{node.name}</h3>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{node.hardware}</p>
            </div>
          </div>
        ))}
      </GlassPanel>

      {/* Telemetry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {nodes.map((node) => (
          <GlassPanel key={`${node.id}-metrics`} className="p-6 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-sm text-gray-300">{node.name}</span>
              <div className={`w-2 h-2 rounded-full ${node.status === 'emerald' ? 'bg-accent-emerald' : node.status === 'blue' ? 'bg-accent-blue' : 'bg-gray-500'}`} />
            </div>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              <TacticalData label="CPU Load" value={node.metrics.cpu} status={parseInt(node.metrics.cpu) > 60 ? "amber" : "neutral"} />
              <TacticalData label="Memory" value={node.metrics.ram} />
              <TacticalData label="Latency" value={node.metrics.latency} />
              <TacticalData label="Queue" value={node.metrics.queue} status={parseInt(node.metrics.queue) > 10 ? "amber" : "neutral"} />
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* Strategic Suggestions */}
      <GlassPanel className="p-6 border-accent-amber/20 bg-accent-amber/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-accent-amber/10 border border-accent-amber/20 shrink-0">
            <Zap className="w-5 h-5 text-accent-amber" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-white mb-1">Workload Rebalance Recommended</h3>
            <p className="text-sm text-gray-400">VPS queue depth is increasing. Offload non-critical Research tasks to Local Edge to maintain optimal latency.</p>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto shrink-0">
          <MachinedButton variant="secondary" className="w-full md:w-auto">Defer</MachinedButton>
          <MachinedButton variant="primary" className="w-full md:w-auto">Execute Rebalance</MachinedButton>
        </div>
      </GlassPanel>
    </div>
  );
}
