"use client";

import React, { useEffect, useRef } from "react";

interface FlickeringGridProps {
  color?: string;
  gridSize?: number;
  flickerChance?: number;
  className?: string;
}

export default function FlickeringGrid({
  color = "rgba(16, 124, 65, 0.2)", // Excel Green with low opacity
  gridSize = 30,
  flickerChance = 0.1,
  className = "",
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      // Use parent container dimensions
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", resize);
    resize();

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const cols = Math.floor(canvas.width / gridSize);
      const rows = Math.floor(canvas.height / gridSize);

      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          // Draw grid lines
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(i * gridSize, j * gridSize, gridSize, gridSize);

          // Randomly fill some cells to create the "flicker" data effect
          if (Math.random() < flickerChance) {
            ctx.fillStyle = color;
            ctx.fillRect(i * gridSize, j * gridSize, gridSize, gridSize);
          }
        }
      }
    };

    let lastTime = 0;
    const animate = (time: number) => {
      // Throttle the flicker rate to make it feel deliberate, not glitchy (e.g., 5 frames per sec)
      if (time - lastTime > 200) {
        drawGrid();
        lastTime = time;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color, gridSize, flickerChance]);

  return (
    <div className={`absolute inset-0 pointer-events-none z-0 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full opacity-30" />
      {/* Radial gradient mask to fade out the grid at the edges */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, var(--color-background) 70%)'
        }}
      />
    </div>
  );
}
