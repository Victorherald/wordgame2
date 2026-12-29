"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LunarNewYearButtonProps {
  children: ReactNode;
  onClick?: () => void;
  featured?: boolean;
  className?: string;
}

export function LunarNewYearButton({
  children,
  onClick,
  featured = false,
  className = "",
}: LunarNewYearButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.96 }}
      className={`
        relative
        px-8 py-4
        rounded-2xl
        font-bold
        text-lg
        transition-all
        duration-300
        overflow-hidden
        ${
          featured
            ? `
              bg-gradient-to-br from-red-400 via-red-500 to-orange-500
              text-[#1a1005]
              shadow-[0_0_28px_rgba(251,191,36,0.55)]
              border border-amber-200/60
            `
            : `
              bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a]
              text-red-100
              border border-amber-400/40
              shadow-[0_0_18px_rgba(251,191,36,0.25)]
            `
        }
        ${className}
      `}
    >
      {/* Soft inner glow */}
      <div
        className={`
          absolute inset-0 pointer-events-none
          ${
            featured
              ? "bg-gradient-to-t from-transparent via-white/20 to-transparent"
              : "bg-gradient-to-t from-transparent via-amber-400/10 to-transparent"
          }
        `}
      />

      {/* Subtle sparkle dots */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-2 left-4 w-1 h-1 rounded-full bg-white" />
        <div className="absolute top-3 right-6 w-1.5 h-1.5 rounded-full bg-cyan-300" />
        <div className="absolute bottom-3 left-8 w-1 h-1 rounded-full bg-fuchsia-300" />
      </div>

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* Featured shine sweep */}
      {featured && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{ x: ["-120%", "220%"] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 1.8,
          }}
        />
      )}
    </motion.button>
  );
}