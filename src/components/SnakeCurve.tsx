'use client';

import React, { useRef, useState, useEffect, useId } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface SnakeCurveProps {
  direction?: 'left' | 'right';
  swings?: number;
}

export function SnakeCurve({ direction = 'right', swings = 2 }: SnakeCurveProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathId = useId().replace(/:/g, '');
  
  const [dimensions, setDimensions] = useState({ w: 1000, h: 1000 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!containerRef.current) return;

    // Use a robust observer that captures full layout boundaries including padding
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          w: containerRef.current.offsetWidth,
          h: containerRef.current.offsetHeight
        });
      }
    };

    updateDimensions();
    
    // Observer for resize events
    const observer = new ResizeObserver(updateDimensions);
    observer.observe(containerRef.current);
    
    // Also listen to window resize as fallback
    window.addEventListener('resize', updateDimensions);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  const { scrollY, scrollYProgress } = useScroll({
    target: containerRef,
    // Add small overlap to ensure smooth handoff between sections
    offset: ["start end", "end start"]
  });

  const { w, h } = dimensions;
  const midX = w / 2;
  const swingAmp = Math.min(w * 0.15, 250); // Tight S-curve to stay in center gap

  // Dynamic Path Generation based on number of swings!
  let pathD = `M ${midX} 0 `;
  
  if (swings === 1) {
    const e = direction === 'right' ? midX + swingAmp : midX - swingAmp;
    pathD += `C ${midX} ${h * 0.2}, ${e} ${h * 0.3}, ${e} ${h * 0.5} C ${e} ${h * 0.7}, ${midX} ${h * 0.8}, ${midX} ${h}`;
  } else if (swings === 2) {
    const e1 = direction === 'right' ? midX + swingAmp : midX - swingAmp;
    const e2 = direction === 'right' ? midX - swingAmp : midX + swingAmp;
    pathD += `C ${midX} ${h * 0.15}, ${e1} ${h * 0.2}, ${e1} ${h * 0.35} C ${e1} ${h * 0.5}, ${e2} ${h * 0.5}, ${e2} ${h * 0.65} C ${e2} ${h * 0.8}, ${midX} ${h * 0.85}, ${midX} ${h}`;
  } else if (swings === 3) {
    const e1 = direction === 'right' ? midX + swingAmp : midX - swingAmp;
    const e2 = direction === 'right' ? midX - swingAmp : midX + swingAmp;
    pathD += `C ${midX} ${h * 0.1}, ${e1} ${h * 0.15}, ${e1} ${h * 0.25} C ${e1} ${h * 0.4}, ${e2} ${h * 0.4}, ${e2} ${h * 0.5} C ${e2} ${h * 0.6}, ${e1} ${h * 0.6}, ${e1} ${h * 0.75} C ${e1} ${h * 0.85}, ${midX} ${h * 0.9}, ${midX} ${h}`;
  }

  // Extend pathDrawProgress mapping slightly beyond 0-1 to fix gray line gaps
  const pathDrawProgress = useTransform(scrollYProgress, [0.05, 0.95], [0, 1]);
  const textOffset = useTransform(scrollY, (y) => `${(y * 0.1) % 100}%`);
  
  const dataString = "0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 0 1 0 1 0 1 1 0 0 1 0 1 1 0 1 0 0 1 1 ";

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden hidden lg:flex justify-center">
      {mounted && (
        <svg 
          className="w-full h-full max-w-[1600px]" 
          viewBox={`0 0 ${w} ${h}`}
        >
          <defs>
            <path id={`snake-${pathId}`} d={pathD} />
          </defs>

          <path 
            d={pathD}
            fill="none"
            stroke="#D3CFC3"
            strokeWidth="16"
            strokeOpacity="0.3"
          />

          <motion.path 
            d={pathD}
            fill="none"
            stroke="#107C41"
            strokeWidth="16"
            style={{ pathLength: pathDrawProgress }}
            className="drop-shadow-[0_0_15px_rgba(16,124,65,0.8)] opacity-90"
          />

          <text 
            fontSize="18" 
            fill="#ffffff" 
            fontWeight="bold" 
            letterSpacing="12" 
            className="drop-shadow-[0_0_8px_rgba(255,255,255,1)]"
          >
            <motion.textPath href={`#snake-${pathId}`} style={{ startOffset: textOffset } as any}>
              {dataString + dataString + dataString}
            </motion.textPath>
          </text>
        </svg>
      )}
    </div>
  );
}
