import React from "react";
import { cn } from "@/lib/utils";

interface TacticalDataProps {
  label: string;
  value: React.ReactNode;
  status?: "emerald" | "amber" | "crimson" | "blue" | "neutral";
  className?: string;
}

export function TacticalData({ label, value, status = "neutral", className }: TacticalDataProps) {
  const statusColors = {
    emerald: "text-accent-emerald",
    amber: "text-accent-amber",
    crimson: "text-accent-crimson",
    blue: "text-accent-blue",
    neutral: "text-gray-200",
  };

  return (
    <div className={cn("flex flex-col space-y-1", className)}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">
        {label}
      </span>
      <span className={cn("font-mono text-sm tracking-tight", statusColors[status])}>
        {value}
      </span>
    </div>
  );
}
