import React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { luxuryTransition } from "@/lib/physics";

interface GlassPanelProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  interactive?: boolean;
}

export function GlassPanel({ children, className, interactive = false, ...props }: GlassPanelProps) {
  return (
    <motion.div
      layout
      transition={luxuryTransition}
      whileHover={interactive ? { scale: 1.01, backgroundColor: "rgba(255, 255, 255, 0.04)" } : undefined}
      whileTap={interactive ? { scale: 0.99 } : undefined}
      className={cn(
        "relative bg-obsidian-glass border border-obsidian-border backdrop-blur-xl rounded-2xl overflow-hidden",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
