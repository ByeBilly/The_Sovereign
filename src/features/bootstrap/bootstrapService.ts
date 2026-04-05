import { LocalScanResult, HandshakeResult, VpsLinkResult, VaultingInput, VaultingResult } from './types';

// Toggle this to test the handshake failure and manual override flow
const CHAOS_MODE = false;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const deterministicDelay = () => delay(1200 + Math.random() * 300);

export const BootstrapService = {
  async runLocalScan(): Promise<LocalScanResult> {
    await deterministicDelay();
    return {
      hardwareId: 'SOV-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
      osVersion: 'SovereignOS v1.0.4-edge',
      memoryAvailable: 64000,
    };
  },

  async initiateHandshake(): Promise<HandshakeResult> {
    await deterministicDelay();
    if (CHAOS_MODE) {
      return {
        success: false,
        latency: 999,
        gatewayVersion: 'unknown',
        errorDetail: 'ERR_CONNECTION_REFUSED: Gateway unreachable',
      };
    }
    return {
      success: true,
      latency: 42,
      gatewayVersion: '1.4.2-stable',
    };
  },

  async linkVps(): Promise<VpsLinkResult> {
    await deterministicDelay();
    return {
      tunnelEstablished: true,
      ipAssigned: '192.168.1.104',
    };
  },

  async vaultCredentials(data: VaultingInput): Promise<VaultingResult> {
    await deterministicDelay();
    const mask = (str: string) => {
      if (!str) return undefined;
      if (str.length <= 8) return '********';
      return `${str.substring(0, 4)}••••••••${str.substring(str.length - 4)}`;
    };

    return {
      success: true,
      results: [
        { provider: 'Zernio', linked: !!data.zernioKey, maskedValue: mask(data.zernioKey), errorReason: !data.zernioKey ? 'Missing key' : undefined },
        { provider: 'Postiz', linked: !!data.postizKey, maskedValue: mask(data.postizKey), errorReason: !data.postizKey ? 'Missing token' : undefined },
        { provider: 'Lemon Squeezy', linked: !!data.lemonSqueezyKey, maskedValue: mask(data.lemonSqueezyKey), errorReason: !data.lemonSqueezyKey ? 'Missing key' : undefined },
      ]
    };
  }
};
