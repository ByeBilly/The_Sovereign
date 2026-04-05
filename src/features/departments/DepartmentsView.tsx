import React from "react";
import { motion } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

const departments = [
  {
    id: "ops",
    name: "Operations",
    pulse: "active",
    lead: "Paperclip",
    workers: 14,
    mission: "VPS Load Redistribution",
    progress: "In Progress (60%)",
    risk: "Low",
    recentOutput: "Rebalanced EU nodes to prevent latency spike.",
    valueSaved: "400ms latency / 2 hrs manual work",
  },
  {
    id: "mktg",
    name: "Marketing",
    pulse: "active",
    lead: "Jyebot",
    workers: 8,
    mission: "Q3 Launch Campaign",
    progress: "Drafting (80%)",
    risk: "Low",
    recentOutput: "Generated 3 campaign directions and asset placeholders.",
    valueSaved: "6 hrs drafting",
  },
  {
    id: "research",
    name: "Research",
    pulse: "idle",
    lead: "Jyebot",
    workers: 4,
    mission: "Competitor Movement Analysis",
    progress: "Completed",
    risk: "Low",
    recentOutput: "Executive brief delivered to vault.",
    valueSaved: "12 hrs analysis",
  },
  {
    id: "support",
    name: "Support",
    pulse: "active",
    lead: "Paperclip",
    workers: 22,
    mission: "Enterprise Ticket Resolution",
    progress: "Continuous",
    risk: "Medium",
    recentOutput: "Drafted 4 replies to high-priority tickets.",
    valueSaved: "SLA maintained < 1hr",
  },
  {
    id: "finance",
    name: "Finance",
    pulse: "idle",
    lead: "Paperclip",
    workers: 2,
    mission: "Redundant Spend Audit",
    progress: "Awaiting Approval",
    risk: "Low",
    recentOutput: "Flagged 3 unused SaaS subscriptions.",
    valueSaved: "$340/mo identified",
  }
];

export default function DepartmentsView() {
  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Departments</h1>
          <p className="text-gray-500 text-sm mt-1">Live orchestration of autonomous sectors.</p>
        </div>
      </header>

      <div className="space-y-6">
        {departments.map(dept => (
           <GlassPanel key={dept.id} className="p-6 md:p-8 flex flex-col lg:flex-row gap-8 lg:items-center justify-between">
              {/* Identity & Pulse */}
              <div className="flex items-start gap-6 lg:w-1/4 shrink-0">
                 <div className="relative mt-1.5">
                    <div className={cn("w-3 h-3 rounded-full", dept.pulse === 'active' ? "bg-accent-blue" : "bg-gray-600")} />
                    {dept.pulse === 'active' && (
                      <motion.div 
                        animate={{ scale: [1, 2.5, 1], opacity: [0.4, 0, 0.4] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 rounded-full bg-accent-blue"
                      />
                    )}
                 </div>
                 <div>
                    <h2 className="text-lg font-medium text-white tracking-tight">{dept.name}</h2>
                    <div className="flex items-center gap-4 mt-3">
                       <span className="text-xs font-mono text-gray-500">LEAD: <span className="text-gray-300">{dept.lead}</span></span>
                       <span className="text-xs font-mono text-gray-500 flex items-center gap-1.5">
                         <Users className="w-3 h-3"/> {dept.workers}
                       </span>
                    </div>
                 </div>
              </div>

              {/* Mission & Progress */}
              <div className="lg:w-1/3 space-y-5 shrink-0">
                 <TacticalData label="Current Mission" value={dept.mission} />
                 <div className="grid grid-cols-2 gap-6">
                    <TacticalData label="Progress" value={dept.progress} status={dept.pulse === 'active' ? 'blue' : 'neutral'} />
                    <TacticalData label="Risk Level" value={dept.risk} status={dept.risk === 'Medium' ? 'amber' : 'emerald'} />
                 </div>
              </div>

              {/* Output & Value */}
              <div className="lg:w-1/3 space-y-5 border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8">
                 <TacticalData label="Recent Output" value={dept.recentOutput} />
                 <TacticalData label="Value Created" value={dept.valueSaved} status="emerald" />
              </div>
           </GlassPanel>
        ))}
      </div>
    </div>
  );
}
