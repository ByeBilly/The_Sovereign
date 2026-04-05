import React from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";
import { Lock, Shield, Server, Laptop, Cloud, Key, Database } from "lucide-react";

export default function PrivacyVault() {
  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12 h-full flex flex-col">
      <header className="flex items-center justify-between mb-4 md:mb-8 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Privacy Vault</h1>
          <p className="text-gray-500 text-sm mt-1">Sovereign boundaries, encryption states, and data retention.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-accent-emerald/10 border border-accent-emerald/20">
          <Lock className="w-4 h-4 text-accent-emerald" />
          <span className="text-xs font-mono text-accent-emerald tracking-widest">LOCKED & SECURE</span>
        </div>
      </header>

      {/* Data Boundaries */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassPanel className="p-6 md:p-8 flex flex-col gap-6 border-accent-emerald/20 bg-accent-emerald/[0.02]">
          <div className="flex items-center gap-4 border-b border-white/5 pb-4">
            <div className="p-3 rounded-xl bg-accent-emerald/10 border border-accent-emerald/20">
              <Laptop className="w-5 h-5 text-accent-emerald" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-white">Local Edge</h2>
              <p className="text-xs font-mono text-gray-500">AIR-GAPPED ZONE</p>
            </div>
          </div>
          <div className="space-y-4">
            <TacticalData label="Data State" value="Raw / Unencrypted at rest" status="emerald" />
            <TacticalData label="Retention" value="Indefinite (Manual Wipe)" />
            <TacticalData label="Allowed Data" value="PII, Financials, Core Weights" />
          </div>
        </GlassPanel>

        <GlassPanel className="p-6 md:p-8 flex flex-col gap-6 border-accent-blue/20 bg-accent-blue/[0.02]">
          <div className="flex items-center gap-4 border-b border-white/5 pb-4">
            <div className="p-3 rounded-xl bg-accent-blue/10 border border-accent-blue/20">
              <Server className="w-5 h-5 text-accent-blue" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-white">Sovereign VPS</h2>
              <p className="text-xs font-mono text-gray-500">ENCRYPTED TUNNEL</p>
            </div>
          </div>
          <div className="space-y-4">
            <TacticalData label="Data State" value="AES-256 Encrypted" status="blue" />
            <TacticalData label="Retention" value="7 Days (Auto-Wipe)" />
            <TacticalData label="Allowed Data" value="Anonymized Workloads, Hashes" />
          </div>
        </GlassPanel>

        <GlassPanel className="p-6 md:p-8 flex flex-col gap-6 border-accent-amber/20 bg-accent-amber/[0.02]">
          <div className="flex items-center gap-4 border-b border-white/5 pb-4">
            <div className="p-3 rounded-xl bg-accent-amber/10 border border-accent-amber/20">
              <Cloud className="w-5 h-5 text-accent-amber" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-white">External APIs</h2>
              <p className="text-xs font-mono text-gray-500">SANITIZED ZONE</p>
            </div>
          </div>
          <div className="space-y-4">
            <TacticalData label="Data State" value="Sanitized Payloads Only" status="amber" />
            <TacticalData label="Retention" value="Zero Retention Enforced" />
            <TacticalData label="Allowed Data" value="Public Context, Generic Prompts" />
          </div>
        </GlassPanel>
      </div>

      {/* Active Credentials & Policies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <GlassPanel className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-medium text-white">Active Credentials</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: "OpenAI API Key", status: "Active", masked: "sk-proj-••••••••••••892a" },
              { name: "Contabo SSH Key", status: "Active", masked: "SHA256:••••••••••••x9q" },
              { name: "Stripe Restricted Key", status: "Active", masked: "rk_live_••••••••••••3f1" }
            ].map((cred, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
                <span className="text-sm text-gray-300">{cred.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-mono text-gray-500">{cred.masked}</span>
                  <span className="text-[10px] uppercase tracking-widest text-accent-emerald">{cred.status}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <Database className="w-5 h-5 text-gray-400" />
            <h3 className="text-lg font-medium text-white">Data Policies</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-200">PII Scrubbing</h4>
                <p className="text-xs text-gray-500 mt-1">Automatically redact names, emails, and phone numbers before external API calls.</p>
              </div>
              <div className="w-10 h-5 rounded-full bg-accent-emerald/20 border border-accent-emerald/50 relative">
                <div className="absolute right-1 top-0.5 w-4 h-4 rounded-full bg-accent-emerald" />
              </div>
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-200">Aggressive Memory Wipe</h4>
                <p className="text-xs text-gray-500 mt-1">Clear all agent short-term memory buffers every 24 hours.</p>
              </div>
              <div className="w-10 h-5 rounded-full bg-accent-emerald/20 border border-accent-emerald/50 relative">
                <div className="absolute right-1 top-0.5 w-4 h-4 rounded-full bg-accent-emerald" />
              </div>
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-200">Telemetry Sharing</h4>
                <p className="text-xs text-gray-500 mt-1">Share anonymized crash reports with framework maintainers.</p>
              </div>
              <div className="w-10 h-5 rounded-full bg-white/10 border border-white/20 relative">
                <div className="absolute left-1 top-0.5 w-4 h-4 rounded-full bg-gray-500" />
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
