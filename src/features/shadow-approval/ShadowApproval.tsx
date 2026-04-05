import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { MachinedButton } from "@/components/ui/MachinedButton";
import { luxuryTransition } from "@/lib/physics";
import { ShieldAlert, ArrowRight, Check, X, Edit2 } from "lucide-react";

const pendingApprovals = [
  {
    id: "REQ-442",
    title: "Apply VPS load redistribution",
    dept: "Ops",
    agent: "Paperclip",
    confidence: "99%",
    impact: "Reduces EU latency by 40ms",
    risk: "Medium (Brief connection drop)",
    fallback: "Auto-revert to previous node config",
    before: "Node A: 92% Load\nNode B: 14% Load\nNode C: 18% Load",
    after: "Node A: 45% Load\nNode B: 42% Load\nNode C: 37% Load",
  },
  {
    id: "REQ-441",
    title: "Release content batch",
    dept: "Marketing",
    agent: "Jyebot",
    confidence: "94%",
    impact: "High visibility (Est. 45k reach)",
    risk: "Low",
    fallback: "Hold in draft state",
    before: "Drafts (3 items)\n- Q3 Launch Thread\n- Feature Teaser Video\n- Partner Announcement",
    after: "Published (Scheduled)\n- Q3 Launch Thread (10:00 AM)\n- Feature Teaser Video (12:00 PM)\n- Partner Announcement (14:00 PM)",
  }
];

export default function ShadowApproval() {
  const [selectedId, setSelectedId] = useState(pendingApprovals[0].id);
  const selected = pendingApprovals.find(a => a.id === selectedId)!;

  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Shadow Approval</h1>
          <p className="text-gray-500 text-sm mt-1">Review intended agent actions before execution.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-accent-amber/10 border border-accent-amber/20">
          <ShieldAlert className="w-4 h-4 text-accent-amber" />
          <span className="text-xs font-mono text-accent-amber tracking-widest">{pendingApprovals.length} PENDING</span>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        {/* Queue Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-3 shrink-0">
          {pendingApprovals.map((approval) => (
            <GlassPanel 
              key={approval.id} 
              interactive 
              onClick={() => setSelectedId(approval.id)}
              className={`p-4 cursor-pointer transition-colors ${selectedId === approval.id ? 'border-white/20 bg-white/[0.04]' : ''}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-mono text-gray-500">{approval.id}</span>
                <span className="text-[10px] uppercase tracking-widest text-accent-amber">{approval.dept}</span>
              </div>
              <h3 className="text-sm text-gray-200 font-medium">{approval.title}</h3>
            </GlassPanel>
          ))}
        </div>

        {/* Decision Chamber */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={luxuryTransition}
            className="flex-1 flex flex-col min-h-0"
          >
            <GlassPanel className="flex-1 flex flex-col p-6 md:p-8 overflow-y-auto">
              {/* Mission Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10 pb-8 border-b border-white/5">
                <div>
                  <h2 className="text-xl md:text-2xl font-medium text-white mb-2">{selected.title}</h2>
                  <p className="text-sm text-gray-400">Proposed by <span className="text-gray-200">{selected.agent}</span></p>
                </div>
                <div className="flex gap-6">
                  <TacticalData label="Confidence" value={selected.confidence} status="blue" />
                  <TacticalData label="Risk Level" value={selected.risk} status={selected.risk.includes("Medium") ? "amber" : "emerald"} />
                </div>
              </div>

              {/* Before / After Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">Current State</span>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-gray-400 whitespace-pre-wrap leading-relaxed h-40 overflow-y-auto">
                    {selected.before}
                  </div>
                </div>
                <div className="space-y-3 relative">
                  <div className="hidden md:flex absolute -left-3 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-obsidian-800 border border-white/10 items-center justify-center z-10">
                    <ArrowRight className="w-4 h-4 text-gray-500" />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-accent-blue font-medium">Intended State</span>
                  <div className="p-4 rounded-xl bg-accent-blue/[0.02] border border-accent-blue/20 font-mono text-xs text-gray-200 whitespace-pre-wrap leading-relaxed h-40 overflow-y-auto shadow-[inset_0_0_20px_rgba(59,130,246,0.05)]">
                    {selected.after}
                  </div>
                </div>
              </div>

              {/* Impact & Fallback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-auto">
                <GlassPanel className="p-5 bg-white/[0.01]">
                  <TacticalData label="Estimated Impact" value={selected.impact} />
                </GlassPanel>
                <GlassPanel className="p-5 bg-white/[0.01]">
                  <TacticalData label="Fallback Path" value={selected.fallback} />
                </GlassPanel>
              </div>

              {/* Approval Controls */}
              <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <MachinedButton variant="danger" className="w-full sm:w-auto">
                  <X className="w-4 h-4" />
                  Reject
                </MachinedButton>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <MachinedButton variant="secondary" className="w-full sm:w-auto">
                    <Edit2 className="w-4 h-4" />
                    Refine
                  </MachinedButton>
                  <MachinedButton variant="primary" className="w-full sm:w-auto">
                    <Check className="w-4 h-4" />
                    Approve Execution
                  </MachinedButton>
                </div>
              </div>
            </GlassPanel>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
