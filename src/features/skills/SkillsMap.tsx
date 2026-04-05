import React from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { Network } from "lucide-react";

const skills = [
  {
    name: "Content Generation",
    readiness: "99.9%",
    reliability: "High",
    usage: "142 / wk",
    dependencies: "Jyebot, OpenAI API",
    expansion: "Video generation module offline",
    status: "emerald"
  },
  {
    name: "Server Monitoring",
    readiness: "100%",
    reliability: "Critical",
    usage: "Continuous",
    dependencies: "Paperclip, Contabo Node",
    expansion: "Auto-scaling triggers pending approval",
    status: "emerald"
  },
  {
    name: "Competitor Research",
    readiness: "85.0%",
    reliability: "Medium",
    usage: "12 / wk",
    dependencies: "Jyebot, Web Scraper API",
    expansion: "Requires proxy rotation upgrade",
    status: "blue"
  },
  {
    name: "Support Drafting",
    readiness: "94.5%",
    reliability: "High",
    usage: "850 / wk",
    dependencies: "Paperclip, Zendesk API",
    expansion: "Voice synthesis in beta",
    status: "emerald"
  },
  {
    name: "Financial Auditing",
    readiness: "Offline",
    reliability: "Untested",
    usage: "0 / wk",
    dependencies: "Plaid API (Missing Credentials)",
    expansion: "Awaiting sovereign boundary clearance",
    status: "amber"
  },
  {
    name: "Lead Handling",
    readiness: "92.0%",
    reliability: "High",
    usage: "45 / wk",
    dependencies: "Jyebot, CRM API",
    expansion: "LinkedIn outreach module paused",
    status: "blue"
  }
];

export default function SkillsMap() {
  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Capability Map</h1>
          <p className="text-gray-500 text-sm mt-1">Operational readiness and system skills lattice.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Network className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-mono text-gray-400 tracking-widest">24 SKILLS ONLINE</span>
        </div>
      </header>

      {/* Background Lattice Effect */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {skills.map((skill, i) => (
          <GlassPanel key={i} className="p-6 flex flex-col h-full">
            <div className="flex items-start justify-between mb-6 border-b border-white/5 pb-4">
              <h3 className="text-lg font-medium text-white">{skill.name}</h3>
              <div className={`w-2 h-2 rounded-full mt-2 ${
                skill.status === 'emerald' ? 'bg-accent-emerald' : 
                skill.status === 'blue' ? 'bg-accent-blue' : 'bg-accent-amber'
              }`} />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <TacticalData label="Readiness" value={skill.readiness} status={skill.status as any} />
              <TacticalData label="Reliability" value={skill.reliability} />
              <TacticalData label="Usage" value={skill.usage} />
            </div>

            <div className="mt-auto space-y-4 pt-4 border-t border-white/5">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 block mb-1">Dependencies</span>
                <span className="text-xs text-gray-300">{skill.dependencies}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-500 block mb-1">Expansion</span>
                <span className="text-xs text-gray-400 italic">{skill.expansion}</span>
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
