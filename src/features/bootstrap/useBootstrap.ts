import { useState, useEffect, useCallback } from 'react';
import { Stage, Status, LogEntry, LogLevel, VaultingInput, CommissioningSnapshot } from './types';
import { BootstrapService } from './bootstrapService';

export function useBootstrap() {
  const [currentStage, setCurrentStage] = useState<Stage>('IDLE');
  const [currentStatus, setCurrentStatus] = useState<Status>('idle');
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);

  const [isCommissioned, setIsCommissioned] = useState<boolean | null>(null);
  const [lastKnownEdgeIp, setLastKnownEdgeIp] = useState<string | null>(null);
  const [lastSuccessfulHandshakeTime, setLastSuccessfulHandshakeTime] = useState<string | null>(null);
  const [overrideUsed, setOverrideUsed] = useState<boolean>(false);

  const loadState = useCallback(() => {
    const stored = localStorage.getItem('sovereign_commissioning');
    if (stored) {
      try {
        const parsed: CommissioningSnapshot = JSON.parse(stored);
        setIsCommissioned(parsed.isCommissioned);
        setLastKnownEdgeIp(parsed.lastKnownEdgeIp);
        setLastSuccessfulHandshakeTime(parsed.lastSuccessfulHandshakeTime);
        setOverrideUsed(parsed.overrideUsed);
      } catch (e) {
        setIsCommissioned(false);
      }
    } else {
      setIsCommissioned(false);
    }
  }, []);

  useEffect(() => {
    loadState();
    window.addEventListener('sovereign_storage_update', loadState);
    return () => window.removeEventListener('sovereign_storage_update', loadState);
  }, [loadState]);

  const persistState = useCallback((updates: Partial<CommissioningSnapshot>) => {
    const stored = localStorage.getItem('sovereign_commissioning');
    let current: CommissioningSnapshot = {
      isCommissioned: false,
      lastKnownEdgeIp: null,
      lastSuccessfulHandshakeTime: null,
      overrideUsed: false
    };
    if (stored) {
      try { current = JSON.parse(stored); } catch (e) {}
    }
    const newState = { ...current, ...updates };
    localStorage.setItem('sovereign_commissioning', JSON.stringify(newState));
    window.dispatchEvent(new Event('sovereign_storage_update'));
  }, []);

  const addLog = useCallback((level: LogLevel, message: string) => {
    setLogEntries(prev => [...prev, {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      level,
      message
    }]);
  }, []);

  const start = async () => {
    setCurrentStage('SCANNING');
    setCurrentStatus('running');
    addLog('SYS', 'Initiating local hardware scan...');

    try {
      const scanRes = await BootstrapService.runLocalScan();
      addLog('SYS', `Hardware ID: ${scanRes.hardwareId} | OS: ${scanRes.osVersion}`);
      
      setCurrentStage('HANDSHAKE');
      addLog('SEC', 'Attempting gateway handshake...');
      const hsRes = await BootstrapService.initiateHandshake();
      
      if (!hsRes.success) {
        setCurrentStatus('error');
        addLog('ERR', `Handshake failed: ${hsRes.errorDetail}`);
        return;
      }

      addLog('SEC', `Handshake successful. Latency: ${hsRes.latency}ms`);
      persistState({ lastSuccessfulHandshakeTime: new Date().toISOString() });

      setCurrentStage('VPS_LINK');
      addLog('SYS', 'Establishing secure VPS tunnel...');
      const vpsRes = await BootstrapService.linkVps();
      addLog('SYS', `Tunnel established. Edge IP assigned: ${vpsRes.ipAssigned}`);
      persistState({ lastKnownEdgeIp: vpsRes.ipAssigned });

      setCurrentStage('VAULTING');
      setCurrentStatus('idle');
      addLog('SYS', 'Awaiting credential vaulting...');

    } catch (error) {
      setCurrentStatus('error');
      addLog('ERR', `Unexpected error during bootstrap: ${error}`);
    }
  };

  const retry = () => {
    setLogEntries(prev => [
      ...prev, 
      { id: Math.random().toString(36).substring(2, 9), timestamp: new Date().toISOString(), level: 'SYS', message: '--- RETRYING SEQUENCE ---' }
    ]);
    start();
  };

  const manualOverride = () => {
    addLog('WARN', 'MANUAL OVERRIDE INITIATED. Bypassing handshake security checks.');
    persistState({ overrideUsed: true });
    setCurrentStatus('running');
    
    setCurrentStage('VPS_LINK');
    addLog('SYS', 'Establishing secure VPS tunnel (Override Mode)...');
    BootstrapService.linkVps().then(vpsRes => {
      addLog('SYS', `Tunnel established. Edge IP assigned: ${vpsRes.ipAssigned}`);
      persistState({ lastKnownEdgeIp: vpsRes.ipAssigned });
      setCurrentStage('VAULTING');
      setCurrentStatus('idle');
      addLog('SYS', 'Awaiting credential vaulting...');
    }).catch(error => {
      setCurrentStatus('error');
      addLog('ERR', `VPS Link failed during override: ${error}`);
    });
  };

  const updateEdgeIp = (ip: string) => {
    persistState({ lastKnownEdgeIp: ip });
    addLog('SYS', `Edge IP manually updated to: ${ip}`);
  };

  const submitCredentials = async (data: VaultingInput) => {
    setCurrentStatus('running');
    addLog('SEC', 'Encrypting and vaulting credentials...');
    try {
      const vaultRes = await BootstrapService.vaultCredentials(data);
      
      vaultRes.results.forEach(res => {
        if (res.linked) {
          addLog('SEC', `[${res.provider}] Linked: ${res.maskedValue}`);
        } else {
          addLog('WARN', `[${res.provider}] Failed: ${res.errorReason}`);
        }
      });

      if (vaultRes.success) {
        addLog('SYS', 'Vaulting complete. System commissioned.');
        setCurrentStage('COMMISSIONED');
        setCurrentStatus('success');
        
        // Delay persistence slightly to allow the UI to trigger the reveal animation
        setTimeout(() => {
          persistState({ isCommissioned: true });
        }, 1800);
      } else {
        setCurrentStatus('error');
        addLog('ERR', 'Vaulting incomplete. Missing required credentials.');
      }
    } catch (error) {
      setCurrentStatus('error');
      addLog('ERR', `Vaulting failed: ${error}`);
    }
  };

  return {
    currentStage,
    currentStatus,
    logEntries,
    isCommissioned,
    lastKnownEdgeIp,
    lastSuccessfulHandshakeTime,
    overrideUsed,
    start,
    retry,
    manualOverride,
    updateEdgeIp,
    submitCredentials
  };
}
