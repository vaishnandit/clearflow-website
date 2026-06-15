'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';

const CHARS = '!<>-_\\\\/[]{}—=+*^?#________';

export function ScrambleText({ text, className }: { text: string; className?: string }) {
  // Start with scrambled text of same length using non-breaking spaces so it doesn't collapse
  const [displayText, setDisplayText] = useState(() => text.replace(/./g, '\u00A0'));
  const ref = useRef(null);
  // Trigger when it comes into view
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let iteration = 0;
    let animationFrame: number;

    const scramble = () => {
      setDisplayText((current) => 
        text
          .split("")
          .map((char, index) => {
            if (char === ' ') return '\u00A0'; // Preserve spacing for layout
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        cancelAnimationFrame(animationFrame);
        setDisplayText(text); // Ensure final exact match
        return;
      }

      iteration += 1 / 2; // Controls speed of settling (higher is faster)
      animationFrame = requestAnimationFrame(scramble);
    };

    animationFrame = requestAnimationFrame(scramble);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, text]);

  return (
    <span ref={ref} className={className} style={{ display: 'inline-block' }}>
      {displayText}
    </span>
  );
}
