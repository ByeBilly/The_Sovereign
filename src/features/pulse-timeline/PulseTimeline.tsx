import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { luxuryTransition } from "@/lib/physics";
import { CheckCircle2, ChevronDown, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const timelineEvents = [
  {
    id: "EVT-892",
    time: "14:22:05 UTC",
    dept: "Ops",
    agent: "Paperclip",
    action: "Detected load increase and redistributed queued tasks.",
    result: "VPS queue stabilized at 14 items. Local edge absorbed 30% of background processing.",
    value: "Prevented estimated 400ms latency spike.",
    status: "Auto-executed",
    expanded: false,
  },
  {
    id: "EVT-891",
    time: "13:45:12 UTC",
    dept: "Marketing",
    agent: "Jyebot",
    action: "Prepared 3 campaign directions for Q3 launch.",
    result: "Drafts compiled, asset placeholders generated, and copy variations staged.",
    value: "Saved 6 hours of manual drafting.",
    status: "Pending Approval",
    expanded: false,
  },
  {
    id: "EVT-890",
    time: "11:30:00 UTC",
    dept: "Research",
    agent: "Jyebot",
    action: "Summarized competitor movement from 14 industry sources.",
    result: "Executive brief delivered to vault. Key threat identified in pricing strategy.",
    value: "Strategic visibility increased.",
    status: "Auto-executed",
    expanded: false,
  },
  {
    id: "EVT-889",
    time: "09:15:44 UTC",
    dept: "Support",
    agent: "Paperclip",
    action: "Drafted 4 replies to high-priority enterprise tickets.",
    result: "Drafts injected into helpdesk system with 98% confidence score.",
    value: "SLA response time maintained under 1 hour.",
    status: "Approved & Sent",
    expanded: false,
  },
  {
    id: "EVT-888",
    time: "08:05:10 UTC",
    dept: "Finance",
    agent: "Paperclip",
    action: "Flagged redundant spend across 3 SaaS subscriptions.",
    result: "Cancellation workflows staged for review.",
    value: "Potential $340/mo savings identified.",
    status: "Pending Approval",
    expanded: false,
  }
];

export default function PulseTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>(timelineEvents[0].id);

  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-4xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Pulse Timeline</h1>
          <p className="text-gray-500 text-sm mt-1">Executive narrative of autonomous operations.</p>
        </div>
      </header>

      <div className="relative flex-1">
        {/* Vertical Timeline Line */}
        <div className="absolute left-[27px] top-4 bottom-4 w-[1px] bg-white/5 hidden md:block" />

        <div className="space-y-6">
          {timelineEvents.map((evt) => {
            const isExpanded = expandedId === evt.id;
            
            return (
              <div key={evt.id} className="relative flex items-start gap-6">
                {/* Timeline Node */}
                <div className="hidden md:flex mt-6 w-14 justify-center shrink-0 relative z-10">
                  <div className="w-3 h-3 rounded-full bg-obsidian-900 border-2 border-white/20" />
                </div>

                {/* Event Card */}
                <GlassPanel 
                  interactive
                  onClick={() => setExpandedId(isExpanded ? null : evt.id)}
                  className={cn(
                    "flex-1 p-5 md:p-6 cursor-pointer transition-all duration-500",
                    isExpanded ? "bg-white/[0.04] border-white/20" : ""
                  )}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-gray-500">{evt.time}</span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-[10px] uppercase tracking-widest text-accent-blue">{evt.dept}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {evt.status.includes("Pending") ? (
                        <span className="text-[10px] uppercase tracking-widest text-accent-amber flex items-center gap-1">
                          <Zap className="w-3 h-3" /> {evt.status}
                        </span>
                      ) : (
                        <span className="text-[10px] uppercase tracking-widest text-gray-500 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> {evt.status}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base text-gray-200 font-medium leading-relaxed mb-2">
                    {evt.action}
                  </h3>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={luxuryTransition}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/5 space-y-4">
                          <div>
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 block mb-1">Execution Result</span>
                            <p className="text-sm text-gray-400 leading-relaxed">{evt.result}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-accent-emerald/[0.02] border border-accent-emerald/10 flex items-start gap-3">
                            <CheckCircle2 className="w-4 h-4 text-accent-emerald mt-0.5 shrink-0" />
                            <div>
                              <span className="text-[10px] uppercase tracking-widest text-accent-emerald block mb-1">Value Created</span>
                              <p className="text-sm text-gray-300">{evt.value}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 pt-2">
                            <TacticalData label="Agent" value={evt.agent} />
                            <TacticalData label="Event ID" value={evt.id} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6">
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={luxuryTransition}
                    >
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    </motion.div>
                  </div>
                </GlassPanel>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
