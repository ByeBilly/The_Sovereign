import { motion } from "motion/react";

export function Orb() {
  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      {/* Ambient Outer Glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-accent-blue blur-xl"
      />
      
      {/* Core Structure */}
      <motion.div
        animate={{ scale: [0.98, 1.02, 0.98] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/20 backdrop-blur-md shadow-[inset_0_0_15px_rgba(255,255,255,0.1)] flex items-center justify-center overflow-hidden"
      >
        {/* Inner Pulse */}
        <motion.div 
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute inset-1 rounded-full bg-accent-blue blur-sm" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-full" />
      </motion.div>
    </div>
  );
}
