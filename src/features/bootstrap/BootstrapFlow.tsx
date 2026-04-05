import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useBootstrap } from './useBootstrap';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { MachinedButton } from '@/components/ui/MachinedButton';
import { Terminal, Lock } from 'lucide-react';
import { luxuryTransition } from '@/lib/physics';

export default function BootstrapFlow({ onComplete }: { onComplete: () => void }) {
  const {
    currentStage,
    currentStatus,
    logEntries,
    start,
    retry,
    manualOverride,
    submitCredentials
  } = useBootstrap();

  const terminalRef = useRef<HTMLDivElement>(null);
  const [creds, setCreds] = useState({ zernioKey: '', postizKey: '', lemonSqueezyKey: '' });

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logEntries]);

  const isCommissioned = currentStage === 'COMMISSIONED';

  const handleVaultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitCredentials(creds);
  };

  return (
    <motion.div
      animate={isCommissioned ? { scale: 1.08, opacity: 0, filter: "blur(12px)" } : { scale: 1, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={() => {
        if (isCommissioned) onComplete();
      }}
      className="fixed inset-0 z-[100] bg-obsidian-900 flex items-center justify-center p-6"
    >
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        
        {/* Left Column: Terminal */}
        <GlassPanel className="h-[600px] flex flex-col overflow-hidden border-white/10 bg-black/40">
          <div className="flex items-center gap-3 p-4 border-b border-white/5 bg-white/[0.02]">
            <Terminal className="w-5 h-5 text-gray-400" />
            <h2 className="text-sm font-medium text-white tracking-widest uppercase">Bootstrap Protocol</h2>
            <div className="ml-auto flex gap-2">
              <div className={`w-2 h-2 rounded-full ${currentStatus === 'running' ? 'bg-accent-blue animate-pulse' : currentStatus === 'error' ? 'bg-accent-crimson' : currentStatus === 'success' ? 'bg-accent-emerald' : 'bg-gray-600'}`} />
            </div>
          </div>
          
          <div ref={terminalRef} className="flex-1 overflow-y-auto p-6 font-mono text-xs space-y-2 custom-scrollbar">
            {logEntries.length === 0 && currentStage === 'IDLE' && (
              <div className="text-gray-500">System standing by. Awaiting initialization...</div>
            )}
            {logEntries.map((log) => (
              <div key={log.id} className="flex gap-4 leading-relaxed">
                <span className="text-gray-600 shrink-0">[{log.timestamp.split('T')[1].split('Z')[0]}]</span>
                <span className={`shrink-0 w-12 ${
                  log.level === 'SYS' ? 'text-accent-blue' :
                  log.level === 'SEC' ? 'text-accent-emerald' :
                  log.level === 'WARN' ? 'text-accent-amber' :
                  'text-accent-crimson'
                }`}>[{log.level}]</span>
                <span className="text-gray-300 break-all">{log.message}</span>
              </div>
            ))}
          </div>

          {/* Terminal Controls */}
          <div className="p-4 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
            {currentStage === 'IDLE' && (
              <MachinedButton variant="primary" onClick={start} className="w-full">
                Initiate Sequence
              </MachinedButton>
            )}
            {currentStatus === 'error' && (
              <div className="flex gap-4 w-full">
                <MachinedButton variant="secondary" onClick={retry} className="flex-1">
                  Retry Handshake
                </MachinedButton>
                <MachinedButton variant="danger" onClick={manualOverride} className="flex-1">
                  Manual Override
                </MachinedButton>
              </div>
            )}
          </div>
        </GlassPanel>

        {/* Right Column: Vaulting UI */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: currentStage === 'VAULTING' || currentStage === 'COMMISSIONED' ? 1 : 0.3, x: 0 }}
            transition={luxuryTransition}
            className={`transition-all duration-500 ${currentStage === 'VAULTING' || currentStage === 'COMMISSIONED' ? 'pointer-events-auto' : 'pointer-events-none blur-sm'}`}
          >
            <GlassPanel className="p-8 border-white/10">
              <div className="flex items-center gap-3 mb-8">
                <Lock className="w-6 h-6 text-accent-emerald" />
                <div>
                  <h3 className="text-xl font-medium text-white tracking-tight">Credential Vaulting</h3>
                  <p className="text-sm text-gray-500 mt-1">Secure local storage for operational keys.</p>
                </div>
              </div>

              <form onSubmit={handleVaultSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-widest">Zernio API Key</label>
                    <input 
                      type="password" 
                      value={creds.zernioKey}
                      onChange={e => setCreds({...creds, zernioKey: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white font-mono text-sm focus:outline-none focus:border-accent-emerald/50 transition-colors"
                      placeholder="zr_live_..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-widest">Postiz Access Token</label>
                    <input 
                      type="password" 
                      value={creds.postizKey}
                      onChange={e => setCreds({...creds, postizKey: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white font-mono text-sm focus:outline-none focus:border-accent-emerald/50 transition-colors"
                      placeholder="pt_..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-widest">Lemon Squeezy Key</label>
                    <input 
                      type="password" 
                      value={creds.lemonSqueezyKey}
                      onChange={e => setCreds({...creds, lemonSqueezyKey: e.target.value})}
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white font-mono text-sm focus:outline-none focus:border-accent-emerald/50 transition-colors"
                      placeholder="eyJhbG..."
                      required
                    />
                  </div>
                </div>

                <MachinedButton 
                  variant="primary" 
                  type="submit" 
                  className="w-full"
                  disabled={currentStatus === 'running' || currentStage === 'COMMISSIONED'}
                >
                  {currentStatus === 'running' && currentStage === 'VAULTING' ? 'Encrypting...' : 'Vault Credentials & Commission'}
                </MachinedButton>
              </form>
            </GlassPanel>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
