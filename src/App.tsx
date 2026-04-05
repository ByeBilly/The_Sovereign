/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navigation } from './components/core/Navigation';
import MasterConsole from './features/master-console/MasterConsole';
import ShadowApproval from './features/shadow-approval/ShadowApproval';
import InfrastructureHealth from './features/infrastructure/InfrastructureHealth';
import PulseTimeline from './features/pulse-timeline/PulseTimeline';
import DepartmentsView from './features/departments/DepartmentsView';
import StrategicComposer from './features/composer/StrategicComposer';
import PrivacyVault from './features/privacy/PrivacyVault';
import SkillsMap from './features/skills/SkillsMap';
import MobileCommand from './features/mobile/MobileCommand';
import BootstrapFlow from './features/bootstrap/BootstrapFlow';
import { useBootstrap } from './features/bootstrap/useBootstrap';
import { ShieldAlert } from 'lucide-react';

export default function App() {
  const { isCommissioned, overrideUsed } = useBootstrap();
  const [currentView, setCurrentView] = useState('Master Console');
  const [showBootstrap, setShowBootstrap] = useState<boolean | null>(null);

  useEffect(() => {
    if (isCommissioned !== null && showBootstrap === null) {
      setShowBootstrap(!isCommissioned);
    }
  }, [isCommissioned, showBootstrap]);

  if (isCommissioned === null || showBootstrap === null) {
    return <div className="min-h-screen bg-obsidian-900" />;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row overflow-hidden bg-obsidian-900">
      {showBootstrap && (
        <BootstrapFlow onComplete={() => setShowBootstrap(false)} />
      )}

      {!showBootstrap && (
        <>
          <Navigation currentView={currentView} onViewChange={setCurrentView} />
          <main className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col">
            {/* Ambient background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none" />
            
            {/* Override Warning Badge */}
            {overrideUsed && (
              <div className="absolute top-6 right-6 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-amber/10 border border-accent-amber/20 shadow-lg">
                <ShieldAlert className="w-4 h-4 text-accent-amber" />
                <span className="text-xs font-mono text-accent-amber tracking-widest uppercase">Warning: Sovereign Bypass Active</span>
              </div>
            )}

            {currentView === 'Master Console' && (
              <>
                <div className="hidden md:block h-full"><MasterConsole /></div>
                <div className="block md:hidden h-full"><MobileCommand /></div>
              </>
            )}
            {currentView === 'Departments' && <DepartmentsView />}
            {currentView === 'Strategic Composer' && <StrategicComposer />}
            {currentView === 'Shadow Approval' && <ShadowApproval />}
            {currentView === 'Infrastructure' && <InfrastructureHealth />}
            {currentView === 'Pulse Timeline' && <PulseTimeline />}
            {currentView === 'Skills Map' && <SkillsMap />}
            {currentView === 'Privacy Vault' && <PrivacyVault />}
            
            {/* Fallback for unimplemented views */}
            {currentView !== 'Master Console' && 
             currentView !== 'Departments' && 
             currentView !== 'Strategic Composer' && 
             currentView !== 'Shadow Approval' && 
             currentView !== 'Infrastructure' && 
             currentView !== 'Pulse Timeline' && 
             currentView !== 'Skills Map' && 
             currentView !== 'Privacy Vault' && (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-gray-500 font-mono text-sm tracking-widest uppercase">{currentView} - OFFLINE</p>
              </div>
            )}
          </main>
        </>
      )}
    </div>
  );
}
