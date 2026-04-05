import { Activity, Shield, Box, Cpu, Lock, History, Command, Network } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Activity, label: "Master Console" },
  { icon: Box, label: "Departments" },
  { icon: Command, label: "Strategic Composer" },
  { icon: Shield, label: "Shadow Approval" },
  { icon: Cpu, label: "Infrastructure" },
  { icon: Network, label: "Skills Map" },
  { icon: History, label: "Pulse Timeline" },
  { icon: Lock, label: "Privacy Vault" },
];

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function Navigation({ currentView, onViewChange }: NavigationProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-20 border-r border-obsidian-border bg-obsidian-900/50 backdrop-blur-xl h-screen sticky top-0 py-8 items-center justify-between z-50">
        <div className="flex flex-col gap-8 items-center">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-gray-200 to-gray-500 shadow-[0_0_15px_rgba(255,255,255,0.1)]" />
          <nav className="flex flex-col gap-6">
            {navItems.map((item, i) => {
              const isActive = currentView === item.label;
              return (
                <button
                  key={i}
                  onClick={() => onViewChange(item.label)}
                  className={cn(
                    "p-3 rounded-xl transition-all duration-300",
                    isActive 
                      ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" 
                      : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                  )}
                  title={item.label}
                >
                  <item.icon className="w-5 h-5" strokeWidth={1.5} />
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 border-t border-obsidian-border bg-obsidian-900/80 backdrop-blur-xl z-50 flex items-center justify-around px-6 pb-safe">
        {navItems.slice(0, 4).map((item, i) => {
          const isActive = currentView === item.label;
          return (
            <button
              key={i}
              onClick={() => onViewChange(item.label)}
              className={cn(
                "p-3 rounded-xl transition-all duration-300",
                isActive 
                  ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]" 
                  : "text-gray-500"
              )}
            >
              <item.icon className="w-5 h-5" strokeWidth={1.5} />
            </button>
          );
        })}
      </nav>
    </>
  );
}
