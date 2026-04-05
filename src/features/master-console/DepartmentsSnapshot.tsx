import { GlassPanel } from "@/components/ui/GlassPanel";
import { TacticalData } from "@/components/ui/TacticalData";

const departments = [
  { name: "Marketing", status: "Active", load: "68%" },
  { name: "Ops", status: "Active", load: "32%" },
  { name: "Research", status: "Idle", load: "0%" },
  { name: "Support", status: "Active", load: "14%" },
];

export function DepartmentsSnapshot() {
  return (
    <GlassPanel className="p-6 flex flex-col h-full">
      <h3 className="text-sm font-medium text-white mb-6">Departments</h3>
      
      <div className="space-y-4 mt-auto">
        {departments.map((dept) => (
          <div key={dept.name} className="flex items-center justify-between">
            <span className="text-sm text-gray-400">{dept.name}</span>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-gray-500 w-8 text-right">{dept.load}</span>
              <div className={`w-1.5 h-1.5 rounded-full ${dept.status === 'Active' ? 'bg-accent-emerald' : 'bg-gray-600'}`} />
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
