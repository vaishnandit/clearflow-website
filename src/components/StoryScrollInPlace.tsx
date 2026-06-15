"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";

export default function StoryScrollInPlace() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track the scroll progress of this container, which is 300vh tall
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100, mass: 0.5 });

  // Messy Data Phase (0 to 0.3)
  const messyOpacity = useTransform(smoothProgress, [0, 0.25, 0.35], [1, 1, 0]);
  const messyY = useTransform(smoothProgress, [0.25, 0.35], [0, -50]);

  // Terminal Phase (0.35 to 0.65)
  const terminalOpacity = useTransform(smoothProgress, [0.25, 0.35, 0.65, 0.75], [0, 1, 1, 0]);
  const terminalY = useTransform(smoothProgress, [0.25, 0.35, 0.65, 0.75], [50, 0, 0, -50]);

  // Dashboard Phase (0.75 to 1.0)
  const dashOpacity = useTransform(smoothProgress, [0.65, 0.75, 1], [0, 1, 1]);
  const dashY = useTransform(smoothProgress, [0.65, 0.75], [50, 0]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full bg-[var(--color-surface-alt)] border-y border-[var(--color-border-color)]">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        <div className="absolute top-12 text-center z-20">
          <h2 className="text-3xl font-heading font-semibold text-[var(--color-foreground)]">See the transformation.</h2>
          <p className="text-[var(--color-muted)] font-sans mt-2">Scroll down to see how we clean your data.</p>
        </div>

        <div className="relative w-full max-w-4xl h-[60vh] flex items-center justify-center mt-12">
          
          {/* Phase 1: Messy Data */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ opacity: messyOpacity, y: messyY }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-border-color)] bg-white w-full max-w-3xl">
              <Image 
                src="/messy_data.png" 
                alt="Broken Excel CSV Data" 
                width={800} 
                height={500} 
                className="w-full h-auto object-cover opacity-90"
              />
              <div className="absolute top-4 left-4 bg-red-100 text-red-800 font-sans px-3 py-1 text-xs font-semibold rounded-full shadow-sm">
                47 Errors Detected
              </div>
            </div>
          </motion.div>

          {/* Phase 2: Processing Engine */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ opacity: terminalOpacity, y: terminalY }}
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-border-color)] bg-[#1e1e1e] w-full max-w-2xl font-mono text-sm p-6 text-green-400">
              <div className="flex gap-2 mb-6 border-b border-gray-700 pb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <div className="space-y-2">
                <p><span className="text-blue-400">import</span> pandas <span className="text-blue-400">as</span> pd</p>
                <p>df = pd.read_csv(<span className="text-yellow-300">"messy_data_export.csv"</span>)</p>
                <br />
                <p className="text-gray-400"># Cleaning data...</p>
                <p>df = df.dropna(subset=[<span className="text-yellow-300">'revenue'</span>])</p>
                <p>df[<span className="text-yellow-300">'date'</span>] = pd.to_datetime(df[<span className="text-yellow-300">'date'</span>])</p>
                <br />
                <p className="text-gray-400"># Exporting to Dashboard...</p>
                <p>df.to_sql(<span className="text-yellow-300">"executive_dashboard"</span>, engine)</p>
                <p className="mt-4 animate-pulse">_</p>
              </div>
            </div>
          </motion.div>

          {/* Phase 3: Clean Dashboard */}
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            style={{ opacity: dashOpacity, y: dashY }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-border-color)] bg-white w-full max-w-4xl">
              <Image 
                src="/clean_dashboard.png" 
                alt="Clean Executive Dashboard" 
                width={1000} 
                height={600} 
                className="w-full h-auto object-cover"
              />
              <div className="absolute top-4 right-4 bg-green-100 text-green-800 font-sans px-3 py-1 text-xs font-semibold rounded-full shadow-sm">
                100% Reconciled
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
