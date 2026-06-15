"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

export default function StoryScroll3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  // We track the scroll progress of this specific container, which is 400vh tall
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth the scroll
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100, mass: 0.5 });

  // Define 3 phases based on scroll progress:
  // Phase 1 (0 - 0.3): Chaos - Messy CSVs flying at the camera
  // Phase 2 (0.3 - 0.6): Processing - Sucked into the center
  // Phase 3 (0.6 - 1.0): Order - Clean Dashboard emerges

  const messyZ = useTransform(smoothProgress, [0, 0.3, 0.6], [500, 0, -1000]);
  const messyOpacity = useTransform(smoothProgress, [0, 0.3, 0.4], [0, 1, 0]);
  const messyScale = useTransform(smoothProgress, [0, 0.3, 0.4], [2, 1, 0]);
  const messyRotate = useTransform(smoothProgress, [0, 0.3], [-15, 0]);

  const dashboardZ = useTransform(smoothProgress, [0.5, 0.8, 1], [-1000, 0, 0]);
  const dashboardOpacity = useTransform(smoothProgress, [0.5, 0.8, 1], [0, 1, 1]);
  const dashboardRotateX = useTransform(smoothProgress, [0.5, 0.8, 1], [45, 0, 0]);

  // Center terminal / "Engine" that acts as the transition
  const engineOpacity = useTransform(smoothProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const engineScale = useTransform(smoothProgress, [0.3, 0.4, 0.6, 0.7], [0.5, 1, 1, 2]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-[var(--color-background)]">
      {/* Sticky container that stays in view while we scroll past the 400vh height */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-[1000px] border-y-4 border-[var(--color-foreground)]">
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10" 
             style={{ backgroundImage: 'linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

        <div className="absolute top-10 left-10 text-[var(--color-muted)] font-mono text-sm">
          <p>STATUS: <span className="text-[var(--color-foreground)] font-bold">AUTOMATION IN PROGRESS</span></p>
          <p>SCROLL_Y: {scrollYProgress.get().toFixed(2)}</p>
        </div>

        {/* Phase 1: The Messy Data */}
        <motion.div 
          className="absolute shadow-2xl border-2 border-red-500 bg-white"
          style={{ 
            translateZ: messyZ, 
            opacity: messyOpacity, 
            scale: messyScale,
            rotateZ: messyRotate
          }}
        >
          <Image 
            src="/messy_data.png" 
            alt="Broken Excel CSV Data" 
            width={800} 
            height={600} 
            className="w-[80vw] md:w-[800px] object-cover"
          />
          <div className="absolute -top-4 -left-4 bg-red-600 text-white font-mono px-4 py-1 text-sm shadow-md">
            FATAL_ERROR_IN_VLOOKUP
          </div>
        </motion.div>

        {/* Phase 2: The Engine (Script) */}
        <motion.div 
          className="absolute bg-[var(--color-surface-alt)] border border-[var(--color-border-color)] p-6 shadow-2xl font-mono text-green-400 w-[90vw] md:w-[600px]"
          style={{ opacity: engineOpacity, scale: engineScale }}
        >
          <div className="flex gap-2 mb-4 border-b border-gray-700 pb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <div className="w-3 h-3 bg-green-500 rounded-full" />
          </div>
          <p>$ python3 run_reconciliation.py</p>
          <p className="text-gray-400">&gt; Loading messy_data_export.csv...</p>
          <p className="text-gray-400">&gt; Sanitizing inputs...</p>
          <p className="text-gray-400">&gt; Rebuilding index...</p>
          <p className="text-yellow-400">&gt; 11,200 anomalies resolved.</p>
          <p className="text-white">&gt; Exporting to Dashboard...</p>
          <p className="mt-4 animate-pulse">_</p>
        </motion.div>

        {/* Phase 3: The Dashboard */}
        <motion.div 
          className="absolute shadow-2xl border border-[var(--color-border-color)]"
          style={{ 
            translateZ: dashboardZ, 
            opacity: dashboardOpacity, 
            rotateX: dashboardRotateX 
          }}
        >
          <Image 
            src="/clean_dashboard.png" 
            alt="Clean Executive Dashboard" 
            width={1000} 
            height={600} 
            className="w-[90vw] md:w-[1000px] object-cover"
          />
          <div className="absolute -top-4 -right-4 bg-green-600 text-white font-mono px-4 py-1 text-sm shadow-md">
            RECONCILIATION_COMPLETE
          </div>
        </motion.div>

      </div>
    </div>
  );
}
