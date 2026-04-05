import { Orb } from "@/components/core/Orb";
import { SystemSummary } from "./SystemSummary";
import { InfrastructureStatus } from "./InfrastructureStatus";
import { DepartmentsSnapshot } from "./DepartmentsSnapshot";
import { ActiveMissions } from "./ActiveMissions";
import { UrgentApprovals } from "./UrgentApprovals";
import { RecentOutcomes } from "./RecentOutcomes";

export default function MasterConsole() {
  return (
    <div className="p-6 md:p-8 lg:p-12 max-w-7xl mx-auto space-y-8 relative z-10 pb-32 md:pb-12">
      <header className="flex items-center justify-between mb-4 md:mb-12">
        <div>
          <h1 className="text-2xl md:text-3xl font-medium text-white tracking-tight">Master Console</h1>
          <p className="text-gray-500 text-sm mt-1">Sovereign boundaries intact.</p>
        </div>
        <Orb />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
        {/* Top Row */}
        <div className="md:col-span-8">
          <SystemSummary />
        </div>
        <div className="md:col-span-4">
          <UrgentApprovals />
        </div>

        {/* Middle Row */}
        <div className="md:col-span-4">
          <InfrastructureStatus type="local" />
        </div>
        <div className="md:col-span-4">
          <InfrastructureStatus type="vps" />
        </div>
        <div className="md:col-span-4">
          <DepartmentsSnapshot />
        </div>

        {/* Bottom Row */}
        <div className="md:col-span-6">
          <ActiveMissions />
        </div>
        <div className="md:col-span-6">
          <RecentOutcomes />
        </div>
      </div>
    </div>
  );
}
