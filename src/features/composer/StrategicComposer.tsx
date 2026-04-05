import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { MachinedButton } from "@/components/ui/MachinedButton";
import { TacticalData } from "@/components/ui/TacticalData";
import { Command, Globe, Lock, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { luxuryTransition } from "@/lib/physics";

const modes = [
  "Advise only", 
  "Draft", 
  "Approval required", 
  "Autonomous within constraints"
];

export default function StrategicComposer() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("Approval required");
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-5xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Strategic Composer</h1>
          <p className="text-gray-500 text-sm mt-1">Set high-level intent. The system will orchestrate execution.</p>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div 
            key="composer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={luxuryTransition}
            className="flex flex-col gap-6"
          >
            <GlassPanel className="p-1">
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter strategic directive..."
                className="w-full h-48 md:h-64 bg-transparent text-white text-lg md:text-xl placeholder:text-gray-600 p-6 md:p-8 resize-none focus:outline-none font-sans leading-relaxed"
              />
              
              <div className="p-4 md:p-6 border-t border-white/5 bg-black/20 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                <div className="flex flex-wrap gap-4">
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-widest text-gray-500">Execution Mode</span>
                    <div className="flex flex-wrap gap-2">
                      {modes.map(m => (
                        <button 
                          key={m}
                          onClick={() => setMode(m)}
                          className={cn(
                            "px-3 py-1.5 rounded text-xs font-mono transition-colors border",
                            mode === m 
                              ? "bg-accent-blue/10 border-accent-blue/30 text-accent-blue" 
                              : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10"
                          )}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <MachinedButton 
                  variant="primary" 
                  onClick={() => setIsSubmitted(true)} 
                  className="w-full md:w-auto shrink-0"
                  disabled={!prompt.trim()}
                >
                  <Command className="w-4 h-4" />
                  Orchestrate Intent
                </MachinedButton>
              </div>
            </GlassPanel>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <GlassPanel className="p-5 flex items-center gap-4">
                <Globe className="w-5 h-5 text-gray-500" />
                <TacticalData label="Scope" value="Global Infrastructure" />
              </GlassPanel>
              <GlassPanel className="p-5 flex items-center gap-4">
                <Clock className="w-5 h-5 text-gray-500" />
                <TacticalData label="Urgency" value="Standard" />
              </GlassPanel>
              <GlassPanel className="p-5 flex items-center gap-4">
                <Lock className="w-5 h-5 text-gray-500" />
                <TacticalData label="Privacy" value="Strict Boundary" />
              </GlassPanel>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={luxuryTransition}
            className="flex flex-col gap-6"
          >
            <GlassPanel className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-16 h-16 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center mb-6 relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-t-2 border-accent-blue opacity-50"
                />
                <Command className="w-6 h-6 text-accent-blue" />
              </div>
              <h2 className="text-xl font-medium text-white mb-2">Intent Orchestrated</h2>
              <p className="text-gray-400 text-sm max-w-md mx-auto mb-10">
                The directive has been parsed and distributed to relevant departments. Execution will proceed under "{mode}" constraints.
              </p>
              
              <div className="w-full max-w-2xl text-left space-y-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-gray-500">01</span>
                    <span className="text-sm text-gray-200">Marketing Dept</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-accent-blue">Task Assigned</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-gray-500">02</span>
                    <span className="text-sm text-gray-200">Ops Dept</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-accent-amber">Review Required</span>
                </div>
              </div>

              <MachinedButton variant="secondary" onClick={() => { setIsSubmitted(false); setPrompt(""); }} className="mt-12">
                Issue New Directive
              </MachinedButton>
            </GlassPanel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
