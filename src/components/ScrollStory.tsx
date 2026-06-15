"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface DataNode {
  id: number;
  initialX: number;
  initialY: number;
  initialRot: number;
  finalX: number;
  finalY: number;
  text: string;
  isError: boolean;
}

const generateNodes = (count: number): DataNode[] => {
  const nodes: DataNode[] = [];
  const errors = ["#REF!", "#N/A", "ERR", "NULL", "DIV/0"];
  const clean = ["Data.csv", "Cleaned", "Synced", "Validated", "100%"];
  
  for (let i = 0; i < count; i++) {
    const isError = Math.random() > 0.3; // 70% chance to be an error initially
    
    // Spread them randomly across the upper screen
    const initialX = (Math.random() - 0.5) * 1200; 
    const initialY = (Math.random() - 0.5) * 800 - 200;
    const initialRot = (Math.random() - 0.5) * 360;

    // Arrange them in a neat grid at the end
    const cols = 5;
    const spacingX = 120;
    const spacingY = 60;
    const row = Math.floor(i / cols);
    const col = i % cols;
    const finalX = (col - Math.floor(cols/2)) * spacingX;
    const finalY = row * spacingY + 200; // Shift down slightly

    nodes.push({
      id: i,
      initialX,
      initialY,
      initialRot,
      finalX,
      finalY,
      text: isError ? errors[Math.floor(Math.random() * errors.length)] : clean[Math.floor(Math.random() * clean.length)],
      isError,
    });
  }
  return nodes;
};

// A single floating data node that reacts to scroll
const FloatingNode = ({ node, progress }: { node: DataNode; progress: MotionValue<number> }) => {
  // 0 to 0.4: Float around in a mess
  // 0.4 to 0.6: Get sucked into the center funnel (x=0, y=0)
  // 0.6 to 1.0: Emerge into the final clean grid
  
  const x = useTransform(
    progress,
    [0, 0.4, 0.6, 1],
    [node.initialX, node.initialX * 0.2, 0, node.finalX]
  );

  const y = useTransform(
    progress,
    [0, 0.4, 0.6, 1],
    [node.initialY, node.initialY * 0.2, 0, node.finalY]
  );

  const rotate = useTransform(
    progress,
    [0, 0.4, 0.6, 1],
    [node.initialRot, node.initialRot * 0.5, 360, 0]
  );

  const scale = useTransform(
    progress,
    [0, 0.4, 0.5, 0.6, 1],
    [1, 0.8, 0.2, 0.8, 1] // Shrink when entering funnel, grow back
  );

  // Transition from error styling to clean styling around the 0.5 mark
  const opacity = useTransform(progress, [0, 0.8, 1], [0.3, 0.8, 1]);
  
  // Transition background colors based on scroll
  const bgError = "rgba(254, 226, 226, 0.9)"; // Red-50
  const bgClean = "rgba(16, 124, 65, 0.1)"; // Excel Green light
  const borderError = "rgba(239, 68, 68, 0.3)";
  const borderClean = "rgba(16, 124, 65, 0.3)";
  const textErrorColor = "rgba(220, 38, 38, 1)";
  const textCleanColor = "rgba(16, 124, 65, 1)";

  const background = useTransform(progress, [0, 0.5, 1], [node.isError ? bgError : bgClean, bgClean, bgClean]);
  const borderColor = useTransform(progress, [0, 0.5, 1], [node.isError ? borderError : borderClean, borderClean, borderClean]);
  const color = useTransform(progress, [0, 0.5, 1], [node.isError ? textErrorColor : textCleanColor, textCleanColor, textCleanColor]);

  const [text, setText] = useState(node.text);

  // Swap text from Error -> Clean exactly at the funnel point
  useEffect(() => {
    return progress.onChange((latest) => {
      if (latest > 0.5 && node.isError) {
        setText("Cleaned");
      } else if (latest <= 0.5 && node.isError) {
        setText(node.text);
      }
    });
  }, [progress, node.isError, node.text]);

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity, background, borderColor, color }}
      className="absolute top-1/2 left-1/2 -ml-12 -mt-6 w-24 h-12 flex items-center justify-center font-mono text-xs font-bold border rounded-sm shadow-sm z-[-1]"
    >
      {text}
    </motion.div>
  );
};

export default function ScrollStory() {
  const { scrollYProgress } = useScroll(); // tracks window scroll natively

  const [nodes, setNodes] = useState<DataNode[]>([]);

  useEffect(() => {
    setNodes(generateNodes(25)); // Generate 25 data blocks
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="w-full h-full flex items-center justify-center relative">
        
        {/* The Funnel Element */}
        <motion.div 
           className="absolute top-1/2 left-1/2 -ml-16 -mt-16 w-32 h-32 border-2 border-[var(--color-accent)] rounded-full border-dashed opacity-20"
           animate={{ rotate: 360 }}
           transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating Data Nodes */}
        {nodes.map((node) => (
          <FloatingNode key={node.id} node={node} progress={scrollYProgress} />
        ))}
        
      </div>
    </div>
  );
}
