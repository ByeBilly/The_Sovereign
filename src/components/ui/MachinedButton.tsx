import React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { luxuryTransition } from "@/lib/physics";

interface MachinedButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "danger";
  children: React.ReactNode;
}

export function MachinedButton({ variant = "secondary", className, children, ...props }: MachinedButtonProps) {
  const variants = {
    primary: "bg-white text-obsidian-900 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:bg-gray-100",
    secondary: "bg-obsidian-glass border border-obsidian-border text-white hover:bg-white/5",
    danger: "bg-accent-crimson/10 border border-accent-crimson/30 text-accent-crimson hover:bg-accent-crimson/20",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={luxuryTransition}
      className={cn(
        "px-6 py-2.5 rounded-lg font-medium text-sm tracking-wide transition-colors flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
