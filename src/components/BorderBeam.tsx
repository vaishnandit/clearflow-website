"use client";

import React from "react";
import { motion } from "framer-motion";

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  borderWidth?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
}

export default function BorderBeam({
  className = "",
  size = 200,
  duration = 8,
  borderWidth = 2,
  colorFrom = "var(--color-accent)",
  colorTo = "transparent",
  delay = 0,
}: BorderBeamProps) {
  return (
    <div
      className={`absolute inset-0 z-10 pointer-events-none rounded-[inherit] ${className}`}
      style={{
        maskImage: `linear-gradient(white, white)`,
        maskComposite: "exclude",
        WebkitMaskComposite: "xor",
        WebkitMaskImage: `linear-gradient(white, white), linear-gradient(white, white)`,
        WebkitMaskClip: `padding-box, border-box`,
        padding: borderWidth,
      }}
    >
      <motion.div
        className="absolute inset-[-100%] rounded-full opacity-50"
        style={{
          background: `conic-gradient(from 0deg, transparent 70%, ${colorFrom} 85%, ${colorTo} 100%)`,
        }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
          delay,
        }}
      />
    </div>
  );
}
