// SlideShell.tsx — The base wrapper every slide uses
// Defines the dark gradient background, eyebrow label, page progress, and ambient particle field.

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SlideShellProps {
  eyebrow?: string;            // e.g., "PART 02 — CABIN FILTER"
  pageNumber: number;
  totalPages: number;
  variant?: "content" | "divider" | "hero";
  accent?: "air-cyan" | "lime-energy" | "alert-coral";
  children: ReactNode;
}

export function SlideShell({
  eyebrow,
  pageNumber,
  totalPages,
  variant = "content",
  accent = "air-cyan",
  children,
}: SlideShellProps) {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="
        relative
        w-screen h-screen
        bg-bg-deep
        text-pure-white
        overflow-hidden
        flex flex-col
        px-16 py-12
      "
    >
      {/* Ambient radial glow — colored by accent */}
      <div
        className={`
          absolute inset-0 pointer-events-none
          ${accent === "air-cyan" ? "gradient-cyan-glow" : ""}
          ${accent === "lime-energy" ? "gradient-lime-glow" : ""}
          opacity-60
        `}
      />

      {/* Eyebrow */}
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 0.7, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-eyebrow text-trust-steel relative z-10"
        >
          {eyebrow}
        </motion.p>
      )}

      {/* Main content */}
      <div className="flex-1 relative z-10 flex flex-col justify-center">
        {children}
      </div>

      {/* Footer — page number + brand */}
      <div className="relative z-10 flex items-center justify-between text-xs text-trust-mid">
        <span>3AC Co., Ltd. · Confidential</span>
        <span className="font-mono">
          {String(pageNumber).padStart(2, "0")} / {totalPages}
        </span>
      </div>
    </motion.section>
  );
}
