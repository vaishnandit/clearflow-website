"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { ScrambleText } from "./ScrambleText";
import { SnakeCurve } from "./SnakeCurve";
import Image from "next/image";
import dataMessImg from "../../public/images/data_mess_clay_1781500110406.png";
import engineImg from "../../public/images/engine_clay_v2_1781500391263.png";
import dashboardImg from "../../public/images/dashboard_clay_v2_1781500412127.png";

function MobileScroll3DImage({ src, alt }: { src: any, alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "center center"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <div ref={ref} className="w-full flex justify-center items-center lg:hidden" style={{ perspective: "1000px" }}>
      <motion.div 
        style={{ rotateX, rotateY, scale, opacity }}
        className="w-full max-w-[400px] drop-shadow-2xl mix-blend-darken"
      >
        <Image 
          src={src} 
          alt={alt} 
          className="w-full h-auto"
          style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)' }}
        />
      </motion.div>
    </div>
  );
}

export default function PipelineScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-[var(--color-cream)]">
      
      {/* Center Pipeline Line (Zigzag SVG) */}
      <SnakeCurve direction="right" swings={3} />

      <div className="max-w-[1600px] mx-auto px-[5%] py-16 lg:py-24 flex flex-col gap-16 lg:gap-32 relative z-10">

        {/* Section 1: The Problem */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-between relative z-10 gap-12">
          <div className="w-full lg:w-5/12 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D83B01]/20 bg-[#D83B01]/5 text-[#D83B01] text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#D83B01]"></span> The Problem
            </div>
            <h2 className="text-[3.5rem] font-serif mb-4 text-[#161616] leading-tight mt-6">
              <ScrambleText text="Messy Data" /> <br />
              <ScrambleText text="in Excel" />
            </h2>
            <p className="text-xl text-[#6b6b6b] leading-relaxed">
              Multiple CSV exports, formula errors, and hours of manual work. Your team is trapped in a cycle of repetitive data entry, increasing the risk of human error every single day.
            </p>
          </div>
          <div className="w-full lg:w-6/12 flex justify-center items-center relative">
            <MobileScroll3DImage src={dataMessImg} alt="Messy Data in Excel" />
            <div className="hidden lg:flex w-full justify-center items-center">
              <div className="w-full max-w-[600px] mix-blend-darken" style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)' }}>
                <Image src={dataMessImg} alt="Messy Data in Excel" className="w-full h-auto drop-shadow-2xl hover:-translate-y-4 transition-transform duration-700 ease-out" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: The Engine */}
        <div className="w-full flex flex-col lg:flex-row-reverse items-center justify-between relative z-10 gap-12">
          <div className="w-full lg:w-5/12 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#161616]/20 bg-[#161616]/5 text-[#161616] text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#161616]"></span> The Solution
            </div>
            <h2 className="text-[3.5rem] font-serif mb-4 text-[#161616] leading-tight mt-6">
              <ScrambleText text="Engineered" /> <br />
              <ScrambleText text="Workflows" />
            </h2>
            <p className="text-xl text-[#6b6b6b] leading-relaxed">
              We don't sell you another SaaS product. We build powerful automation scripts (VBA/Python) that silently run in the background of your existing Excel and Google Sheets files to fix broken processes permanently.
            </p>
          </div>
          <div className="w-full lg:w-6/12 flex justify-center items-center relative">
            <MobileScroll3DImage src={engineImg} alt="Engineered Processing Workflows" />
            <div className="hidden lg:flex w-full justify-center items-center">
              <div className="w-full max-w-[600px] mix-blend-darken" style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)' }}>
                <Image src={engineImg} alt="Engineered Processing Workflows" className="w-full h-auto drop-shadow-2xl hover:-translate-y-4 transition-transform duration-700 ease-out" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: The Output */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-between relative z-10 gap-12">
          <div className="w-full lg:w-5/12 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#107C41]/20 bg-[#107C41]/5 text-[#107C41] text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#107C41]"></span> The Result
            </div>
            <h2 className="text-[3.5rem] font-serif mb-4 text-[#161616] leading-tight mt-6">
              <ScrambleText text="Perfect" /> <br />
              <ScrambleText text="Reconciliations" />
            </h2>
            <p className="text-xl text-[#6b6b6b] leading-relaxed">
              Clean data, accurate reporting, and 95% less manual effort. Your team gets their Fridays back, and you get complete confidence in your numbers.
            </p>
          </div>
          <div className="w-full lg:w-6/12 flex justify-center items-center relative">
            <MobileScroll3DImage src={dashboardImg} alt="Perfect Reconciliations Dashboard" />
            <div className="hidden lg:flex w-full justify-center items-center">
              <div className="w-full max-w-[600px] mix-blend-darken" style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 45%, transparent 70%)' }}>
                <Image src={dashboardImg} alt="Perfect Reconciliations Dashboard" className="w-full h-auto drop-shadow-2xl hover:-translate-y-4 transition-transform duration-700 ease-out" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
