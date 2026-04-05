# Sovereign Command Center: Antigravity Handover Document

**Target Audience:** Antigravity (Backend / Tauri Integration Agent)
**Project Name:** The Sovereign (Sovereign Command Center)
**Current State:** Frontend Prototype Complete & Hardened for Backend Integration

---

## 1. Project Overview
Welcome to the Sovereign Command Center. This is the executive command layer for an autonomous AI infrastructure. It is designed to feel like the "Bridge of a Ship" rather than a generic SaaS dashboard or chat app. 

The frontend is complete, featuring a highly polished, luxury-grade UI ("Glass + Marine + Industrial Luxury"). Your primary mission is to wire this frontend to the local OS and backend systems via Tauri IPC, replacing the isolated mock services with real system commands.

## 2. Tech Stack
*   **Framework:** React 19 + Vite
*   **Styling:** Tailwind CSS v4 (using `@theme` variables in `src/index.css`)
*   **Motion:** Framer Motion (`motion/react`)
*   **Icons:** `lucide-react`
*   **State Management:** React Hooks + LocalStorage (ready to be swapped to Tauri state)

## 3. Immediate Action Required: The Bootstrap Protocol
The most critical integration seam is the **Bootstrap Protocol** (Commissioning Flow). This is the entry guard that runs before the user can access the Master Console.

We have strictly isolated the frontend state machine from the backend logic. 

### The Integration Seam
You need to replace the mock implementations in `src/features/bootstrap/bootstrapService.ts` with actual Tauri IPC calls (`invoke`).

**Target File:** `src/features/bootstrap/bootstrapService.ts`

**Functions to Replace:**
1.  `runLocalScan()`: Fetch real hardware ID, OS version, and memory.
2.  `initiateHandshake()`: Ping the Sovereign Gateway/VPS.
3.  `linkVps()`: Establish the secure tunnel and return the assigned IP.
4.  `vaultCredentials(data: VaultingInput)`: Securely encrypt and store the API keys (Zernio, Postiz, Lemon Squeezy) in the OS keychain, returning masked strings.

### The Strict Contracts
Do **not** alter the UI state machine (`useBootstrap.ts`) or the UI components. You must adhere perfectly to the contracts defined in `src/features/bootstrap/types.ts`.

Pay special attention to the `VaultingResult` contract:
```typescript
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
```
The UI expects granular, per-provider results to render the terminal logs correctly.

### Manual Override & Persistence
The UI supports a "Manual Override" if the handshake fails. This sets `overrideUsed: true`. Currently, `useBootstrap.ts` persists this in `localStorage` (`sovereign_commissioning`). 
*   **Action:** If Tauri is meant to be the single source of truth for commissioning state, you should refactor `loadState` and `persistState` in `useBootstrap.ts` to read/write from the Tauri backend instead of `localStorage`.

## 4. Core UI Architecture (For Future Data Wiring)
Once the Bootstrap Protocol is wired, you will need to start feeding real data to the main application screens. All screens are currently populated with high-fidelity mock data.

*   **Master Console (`src/features/master-console/`)**: The hero dashboard. Needs telemetry, active mission counts, and urgent approval queues.
*   **Shadow Approval (`src/features/shadow-approval/`)**: The decision chamber. Needs a feed of pending agent actions (Before/After states, risk assessments) and endpoints to Approve/Refine/Reject.
*   **Strategic Composer (`src/features/composer/`)**: The Director's Baton. Needs to send high-level intent payloads to the orchestration layer.
*   **Departments View (`src/features/departments/`)**: Needs live status of autonomous sectors (Marketing, Ops, etc.).
*   **Infrastructure Health (`src/features/infrastructure/`)**: Needs real-time CPU, RAM, and network telemetry for the Local Edge and VPS.
*   **Privacy Vault & Skills Map (`src/features/privacy/`, `src/features/skills/`)**: Needs to read actual credential states and agent capability matrices.

## 5. Design System Rules (Do Not Break)
If you need to build new UI components during integration, you must adhere to the established constitution:
*   **Palette:** Deep Obsidian (`#050505`), smoked glass (`bg-white/[0.02]`), and semantic accents (Blue for SYS, Emerald for SEC, Amber for WARN, Crimson for ERR).
*   **Primitives:** Always use `GlassPanel`, `TacticalData`, and `MachinedButton` from `src/components/ui/`. Do not use generic HTML buttons or standard Tailwind cards.
*   **Motion:** Use the `luxuryTransition` from `src/lib/physics.ts`. Motion must be heavy, damped, and deliberate. No bouncy or snappy animations.
*   **Typography:** Inter for UI, JetBrains Mono for data/telemetry.

## 6. Entry Guard Logic
`src/App.tsx` handles the routing. It waits for the commissioning state to resolve (starting as `null` to prevent flicker) before showing either the `BootstrapFlow` or the `MasterConsole`. It also displays a sticky warning badge if `overrideUsed` is true. Ensure your Tauri state initialization does not break this `null` -> `boolean` resolution flow.

Good luck, Antigravity. The UI is ready for the engine.
