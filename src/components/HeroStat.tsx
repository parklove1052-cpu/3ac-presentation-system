// HeroStat.tsx — Reference component for animated hero stats
// This is a SKELETON — Claude Design uses this as a hint for component conventions.
// Final implementation lives in the consumer app (Next.js deck).

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";

interface HeroStatProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  labelEn?: string;
  color?: "air-cyan" | "lime-energy" | "alert-coral";
  duration?: number; // seconds
  emphasis?: "primary" | "secondary";
}

const colorMap = {
  "air-cyan": {
    text: "text-air-cyan",
    glow: "drop-shadow-[0_0_40px_rgba(0,212,255,0.4)]",
  },
  "lime-energy": {
    text: "text-lime-energy",
    glow: "drop-shadow-[0_0_40px_rgba(181,255,58,0.35)]",
  },
  "alert-coral": {
    text: "text-alert-coral",
    glow: "drop-shadow-[0_0_40px_rgba(255,107,107,0.4)]",
  },
};

export function HeroStat({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  labelEn,
  color = "air-cyan",
  duration = 1.8,
  emphasis = "primary",
}: HeroStatProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const tone = colorMap[color];

  return (
    <div ref={ref} className="flex flex-col items-start gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`font-mono font-black ${tone.text} ${tone.glow} ${
          emphasis === "primary" ? "text-stat-hero" : "text-slide-title"
        } leading-none tracking-tight`}
      >
        {prefix}
        {inView && (
          <CountUp
            end={value}
            duration={duration}
            decimals={decimals}
            separator=","
            useEasing
          />
        )}
        {suffix}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: duration * 0.6 }}
        className="space-y-1"
      >
        <p className="text-pure-white text-base font-semibold tracking-tight">
          {label}
        </p>
        {labelEn && (
          <p className="text-trust-mid text-sm italic font-light">{labelEn}</p>
        )}
      </motion.div>
    </div>
  );
}
