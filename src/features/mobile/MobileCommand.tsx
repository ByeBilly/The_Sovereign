import React from "react";
import { Orb } from "@/components/core/Orb";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { ShieldAlert, Zap, CheckCircle2, AlertOctagon } from "lucide-react";

export default function MobileCommand() {
  return (
    <div className="p-6 space-y-6 pb-32">
      {/* Header / Mini Core */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-medium text-white tracking-tight">Sovereign Command</h1>
          <p className="text-xs text-accent-emerald font-mono tracking-widest mt-1">SYS.STABLE</p>
        </div>
        <div className="scale-75 origin-right">
          <Orb />
        </div>
      </header>

      {/* Emergency Controls */}
      <div className="grid grid-cols-2 gap-4">
        <button className="p-4 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
          <Zap className="w-5 h-5 text-accent-blue" />
          <span className="text-xs font-medium text-accent-blue">Quick Launch</span>
        </button>
        <button className="p-4 rounded-xl bg-accent-crimson/10 border border-accent-crimson/20 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
          <AlertOctagon className="w-5 h-5 text-accent-crimson" />
          <span className="text-xs font-medium text-accent-crimson">Lockdown</span>
        </button>
      </div>

      {/* Urgent Approvals */}
      <GlassPanel className="p-5 border-accent-amber/20 bg-accent-amber/[0.02]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-accent-amber" />
            <h3 className="text-sm font-medium text-white">Urgent Approvals</h3>
          </div>
          <span className="text-[10px] font-mono text-accent-amber">2 PENDING</span>
        </div>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-black/20 border border-white/5 flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-200">Release content batch</p>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Marketing</p>
            </div>
            <button className="px-3 py-1.5 text-xs font-medium text-black bg-accent-amber rounded">Review</button>
          </div>
        </div>
      </GlassPanel>

      {/* Live Status */}
      <div className="grid grid-cols-2 gap-4">
        <GlassPanel className="p-4">
          <TacticalData label="Active Agents" value="12 / 12" status="emerald" />
        </GlassPanel>
        <GlassPanel className="p-4">
          <TacticalData label="Compute Load" value="42.8%" />
        </GlassPanel>
      </div>

      {/* Recent Wins */}
      <GlassPanel className="p-5">
        <h3 className="text-sm font-medium text-white mb-4">Recent Outcomes</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-accent-emerald mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-gray-300">Weekly analytics report compiled.</p>
              <p className="text-xs font-mono text-gray-500 mt-1">10:42 AM</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-accent-emerald mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-gray-300">Database backup verified.</p>
              <p className="text-xs font-mono text-gray-500 mt-1">09:15 AM</p>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
