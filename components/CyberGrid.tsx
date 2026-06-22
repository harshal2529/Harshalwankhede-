"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function CyberGrid() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 200, mass: 1 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const stringX = useTransform(smoothMouseX, (v) => `${v}px`);
  const stringY = useTransform(smoothMouseY, (v) => `${v}px`);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10 bg-[#050816]">
      {/* 1. Moving Grid lines */}
      <div 
        className="absolute inset-0 w-full h-full cyber-grid animate-grid-move opacity-30" 
        style={{ transform: "perspective(500px) rotateX(15deg) scale(1.1)", transformOrigin: "top" }}
      />
      
      {/* 2. Radial mouse spotlight glow overlay */}
      <motion.div
        className="absolute inset-0 w-full h-full opacity-40 bg-[radial-gradient(circle_350px_at_var(--x)_var(--y),rgba(0,229,255,0.08),transparent_80%)]"
        style={{
          // @ts-expect-error Custom CSS variables in style objects
          "--x": stringX,
          "--y": stringY,
        }}
      />

      {/* 3. Floating Neon Blur Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] rounded-full bg-cyber-green/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-cyber-purple/5 blur-[150px] animate-pulse-slow [animation-delay:2s]" />
      <div className="absolute top-10 right-10 w-[25vw] h-[25vw] rounded-full bg-cyber-cyan/5 blur-[100px] animate-pulse-slow [animation-delay:1s]" />

      {/* Radial overlay to dim the grid near borders */}
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-bg via-transparent to-cyber-bg opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-bg via-transparent to-cyber-bg opacity-90" />
    </div>
  );
}
