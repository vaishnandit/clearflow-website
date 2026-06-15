"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Settings, FileSpreadsheet, BarChart3, ArrowRight } from "lucide-react";

export default function MachineScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 300vh tall to give us plenty of scroll room
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100, mass: 0.5 });

  // --- Transformations ---
  
  // Gears rotate continuously over the whole scroll distance
  const gearRotation = useTransform(smoothProgress, [0, 1], [0, 1440]);
  const gearRotationReverse = useTransform(smoothProgress, [0, 1], [0, -1440]);

  // Box 1 (Messy Data) moves in from the left and stops in the center
  // 0.0 -> 0.4 progress
  const box1X = useTransform(smoothProgress, [0, 0.4], ["-80vw", "0vw"]);
  const box1Opacity = useTransform(smoothProgress, [0.35, 0.45], [1, 0]);
  const box1Scale = useTransform(smoothProgress, [0.35, 0.45], [1, 0.5]);

  // Machine Processing Phase
  // 0.4 -> 0.6 progress
  const engineGlow = useTransform(smoothProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
  const enginePulseScale = useTransform(smoothProgress, [0.4, 0.5, 0.6], [1, 1.05, 1]);

  // Box 2 (Clean Dashboard) moves out to the right
  // 0.6 -> 1.0 progress
  const box2X = useTransform(smoothProgress, [0.6, 1], ["0vw", "80vw"]);
  const box2Opacity = useTransform(smoothProgress, [0.55, 0.65], [0, 1]);
  const box2Scale = useTransform(smoothProgress, [0.55, 0.65], [0.5, 1]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full bg-[var(--color-surface-alt)] border-y border-[var(--color-border-color)] overflow-hidden">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[var(--color-surface-alt)]">
        
        {/* Title Overlay */}
        <div className="absolute top-12 text-center z-20">
          <h2 className="text-3xl font-heading font-semibold text-[var(--color-foreground)]">The Reconciliation Factory.</h2>
          <p className="text-[var(--color-muted)] font-sans mt-2 flex items-center justify-center gap-2">
            Scroll down to operate the belt <ArrowRight size={16} />
          </p>
        </div>

        {/* --- FACTORY SCENE --- */}
        <div className="relative w-full h-[60vh] max-w-6xl mx-auto flex items-center justify-center">

          {/* 1. The Conveyor Belt (Track) */}
          <div className="absolute top-1/2 left-0 w-full h-8 bg-gray-800 -translate-y-1/2 border-y-4 border-gray-900 z-0 overflow-hidden shadow-[inset_0_4px_6px_rgba(0,0,0,0.5)]">
             {/* Diagonal stripes on the belt to simulate movement */}
             <motion.div 
               className="w-[200%] h-full opacity-20"
               style={{ 
                 backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, #ffffff 10px, #ffffff 20px)",
                 x: useTransform(smoothProgress, [0, 1], ["0%", "-50%"])
               }} 
             />
          </div>

          {/* Gears underneath the belt */}
          <div className="absolute top-[calc(50%+16px)] left-0 w-full flex justify-between px-10 z-0">
             {[...Array(6)].map((_, i) => (
                <motion.div key={i} style={{ rotate: gearRotation }}>
                  <Settings className="w-12 h-12 text-gray-400" />
                </motion.div>
             ))}
          </div>

          {/* 2. Messy Data Box (Input) */}
          <motion.div 
            className="absolute top-1/2 -translate-y-[calc(50%+64px)] z-10"
            style={{ x: box1X, opacity: box1Opacity, scale: box1Scale }}
          >
             <div className="bg-white border-4 border-red-200 p-6 rounded-xl shadow-lg w-64 flex flex-col items-center">
                <FileSpreadsheet className="w-16 h-16 text-red-500 mb-4" />
                <div className="text-center">
                   <h3 className="font-sans font-bold text-red-700">RAW_DATA.csv</h3>
                   <p className="text-xs text-red-500 mt-1 font-mono">Errors: 4,092</p>
                </div>
                {/* Fake broken table lines */}
                <div className="mt-4 w-full space-y-2">
                   <div className="h-2 bg-red-100 rounded w-full"></div>
                   <div className="h-2 bg-red-200 rounded w-5/6"></div>
                   <div className="h-2 bg-red-100 rounded w-full"></div>
                   <div className="h-2 bg-red-300 rounded w-4/6"></div>
                </div>
             </div>
          </motion.div>

          {/* 3. The ClearFlow Engine (Center Machine) */}
          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+40px)] z-20"
            style={{ scale: enginePulseScale }}
          >
             <div className="bg-[var(--color-foreground)] text-white w-80 h-96 rounded-t-3xl rounded-b-xl border-[8px] border-gray-300 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                {/* Entrance / Exit Slots */}
                <div className="absolute top-auto bottom-8 left-0 w-4 h-24 bg-black rounded-r" />
                <div className="absolute top-auto bottom-8 right-0 w-4 h-24 bg-black rounded-l" />
                
                {/* Machine Internals */}
                <motion.div style={{ rotate: gearRotationReverse }} className="mb-6 opacity-80">
                   <Settings className="w-24 h-24 text-[var(--color-accent)]" />
                </motion.div>
                
                <h3 className="font-heading font-bold text-2xl mb-2 tracking-widest">ClearFlow</h3>
                <div className="font-mono text-xs text-gray-400 bg-gray-900 px-4 py-2 rounded-md">
                   ENGINE v2.0
                </div>

                {/* Processing Indicator Glow */}
                <motion.div 
                  className="absolute inset-0 bg-[var(--color-accent)] pointer-events-none mix-blend-overlay"
                  style={{ opacity: engineGlow }}
                />

                {/* Laser scan line active during processing */}
                <motion.div 
                  className="absolute left-0 right-0 h-1 bg-[var(--color-accent)] shadow-[0_0_15px_5px_rgba(25,135,84,0.5)]"
                  style={{ 
                    opacity: engineGlow,
                    top: useTransform(smoothProgress, [0.4, 0.6], ["20%", "80%"])
                  }}
                />
             </div>
          </motion.div>

          {/* 4. Clean Dashboard Box (Output) */}
          <motion.div 
            className="absolute top-1/2 -translate-y-[calc(50%+64px)] z-10"
            style={{ x: box2X, opacity: box2Opacity, scale: box2Scale }}
          >
             <div className="bg-white border-4 border-[var(--color-accent)] p-6 rounded-xl shadow-lg w-64 flex flex-col items-center">
                <BarChart3 className="w-16 h-16 text-[var(--color-accent)] mb-4" />
                <div className="text-center">
                   <h3 className="font-sans font-bold text-[var(--color-accent)]">DASHBOARD</h3>
                   <p className="text-xs text-green-600 mt-1 font-mono">100% Validated</p>
                </div>
                {/* Fake clean chart bars */}
                <div className="mt-4 w-full flex items-end justify-center gap-2 h-16 border-b-2 border-gray-200">
                   <div className="w-6 bg-[var(--color-accent)] rounded-t h-[40%]"></div>
                   <div className="w-6 bg-[var(--color-accent)] rounded-t h-[60%] opacity-80"></div>
                   <div className="w-6 bg-[var(--color-accent)] rounded-t h-[90%] opacity-60"></div>
                   <div className="w-6 bg-[var(--color-accent)] rounded-t h-[100%] opacity-40"></div>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
