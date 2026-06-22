"use client";

import React, { useEffect, useRef } from "react";

interface MatrixRainProps {
  color?: string;
  speed?: number;
}

export default function MatrixRain({ color = "#00ff88", speed = 1.3 }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Matrix characters: mix of binary, hex, and cyber symbols
    const chars = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()_+{}:<>?[]/\\".split("");
    const fontSize = 14;
    const columns = Math.floor(width / fontSize) + 1;
    const drops: number[] = Array(columns).fill(1).map(() => Math.floor(Math.random() * -100));

    // Mouse spotlight interaction
    let mouseX = -9999;
    let mouseY = -9999;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);

    const draw = () => {
      // Draw semi-transparent black background to create tail fade effect
      ctx.fillStyle = "rgba(5, 8, 22, 0.08)";
      ctx.fillRect(0, 0, width, height);

      // Draw character drops
      ctx.font = `${fontSize}px var(--font-share), monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Interactive spotlight check
        const distToMouse = Math.sqrt((x - mouseX) ** 2 + (y - mouseY) ** 2);
        const inSpotlight = distToMouse < 120;

        if (inSpotlight) {
          // Glow and change color in cursor spotlight
          ctx.fillStyle = "#00e5ff"; // cyan glow around cursor
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#00e5ff";
        } else {
          ctx.fillStyle = color;
          ctx.shadowBlur = 0;
        }

        ctx.fillText(char, x, y);

        // Reset drop to top randomly once it passes boundary
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Increment drop positions with configurable speed
        drops[i] += speed * (Math.random() * 0.5 + 0.75);
      }
      ctx.shadowBlur = 0; // reset shadow after loop
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [color, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
