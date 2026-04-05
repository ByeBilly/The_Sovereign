export type Stage = 'IDLE' | 'SCANNING' | 'HANDSHAKE' | 'VPS_LINK' | 'VAULTING' | 'COMMISSIONED';
export type Status = 'idle' | 'running' | 'success' | 'error' | 'warning';
export type LogLevel = 'SYS' | 'SEC' | 'WARN' | 'ERR';

export interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
}

export interface LocalScanResult {
  hardwareId: string;
  osVersion: string;
  memoryAvailable: number;
}

export interface HandshakeResult {
  success: boolean;
  latency: number;
  gatewayVersion: string;
  errorDetail?: string;
}

export interface VpsLinkResult {
  tunnelEstablished: boolean;
  ipAssigned: string;
}

export interface VaultingInput {
  zernioKey: string;
  postizKey: string;
  lemonSqueezyKey: string;
}

export interface ProviderVaultResult {
  provider: string;
  linked: boolean;
  maskedValue?: string;
  errorReason?: string;
}

export interface VaultingResult {
  success: boolean;
  results: ProviderVaultResult[];
}

export interface HandshakeSnapshot {
  timestamp: string;
  latency: number;
  overrideUsed: boolean;
  gatewayVersion: string;
}

export interface CommissioningSnapshot {
  isCommissioned: boolean;
  lastKnownEdgeIp: string | null;
  lastSuccessfulHandshakeTime: string | null;
  overrideUsed: boolean;
}
