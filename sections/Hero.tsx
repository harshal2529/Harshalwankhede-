"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Terminal, Download, Briefcase, ChevronRight } from "lucide-react";
import Magnetic from "@/components/Magnetic";
import ThreeGlobe from "@/components/ThreeGlobe";
import MatrixRain from "@/components/MatrixRain";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Entrance animation
      tl.from(".profile-img", {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.5)",
        delay: 0.2,
      })
      .from(".glitch-text", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
      }, "-=0.8")
      .from(".hero-subtitle", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.5")
      .from(".terminal-box", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "-=0.4")
      .from(".hero-btn", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
      }, "-=0.4");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10"
    >
      <MatrixRain />
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column - Text Content */}
        <div ref={textRef} className="flex flex-col items-start max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-cyber-green/30 bg-cyber-green/5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse"></span>
            <span className="text-xs font-share tracking-wider text-cyber-green uppercase">System Access Granted</span>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-4">
            <div className="profile-img relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-cyber-green shadow-[0_0_20px_rgba(0,255,136,0.4)] flex-shrink-0">
              <Image src="/assets/profile-red.png" alt="Harshal Wankhede" fill className="object-cover" />
            </div>
            <h1 className="text-5xl md:text-7xl font-cyber font-bold uppercase tracking-tighter">
              <span className="block glitch-text text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">Harshal</span>
              <span className="block glitch-text text-cyber-green text-glow-green mt-2">Wankhede</span>
            </h1>
          </div>
          
          <div className="hero-subtitle mb-8 mt-4 font-share text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
            <span className="text-cyber-cyan text-glow-cyan">&gt; </span>
            Cybersecurity Analyst <br/>
            <span className="text-cyber-cyan text-glow-cyan">&gt; </span>
            Certified Ethical Hacker <br/>
            <span className="text-cyber-cyan text-glow-cyan">&gt; </span>
            SIEM & SOC Operations Specialist
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Magnetic>
              <a href="#resume" className="hero-btn group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-cyber-green/10 border border-cyber-green text-cyber-green font-share uppercase tracking-widest hover:bg-cyber-green hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(0,255,136,0.2)] hover:shadow-[0_0_30px_rgba(0,255,136,0.6)]">
                <Download size={18} className="group-hover:animate-bounce" />
                <span>Resume</span>
              </a>
            </Magnetic>
            
            <Magnetic>
              <a href="#projects" className="hero-btn group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-white font-share uppercase tracking-widest hover:border-cyber-cyan hover:text-cyber-cyan transition-all duration-300">
                <Briefcase size={18} />
                <span>View Projects</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right Column - Terminal & 3D */}
        <div className="relative w-full aspect-square md:aspect-video lg:aspect-square flex items-center justify-center">
          {/* Glowing background blob */}
          <div className="absolute inset-0 bg-cyber-green/20 blur-[100px] rounded-full pointer-events-none opacity-50"></div>
          
          <div ref={terminalRef} className="terminal-box relative w-full max-w-md mx-auto glass-panel border border-cyber-green/30 rounded-lg overflow-hidden shadow-[0_0_40px_rgba(0,255,136,0.15)]">
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-2 bg-black/40 border-b border-cyber-green/20">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto flex items-center gap-2 text-xs font-share text-gray-400">
                <Terminal size={12} />
                <span>root@hw-secure-server:~</span>
              </div>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 font-share text-sm text-cyber-green leading-relaxed h-[300px] flex flex-col justify-end overflow-hidden relative">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'20\\' height=\\'20\\' viewBox=\\'0 0 20 20\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'%2300ff88\\' fill-opacity=\\'0.4\\' fill-rule=\\'evenodd\\'%3E%3Ccircle cx=\\'3\\' cy=\\'3\\' r=\\'1\\'/%3E%3C/g%3E%3C/svg%3E')" }}></div>
              
              <div className="space-y-2 relative z-10">
                <p><span className="text-white">hwankhede@local:~$</span> nmap -sV target.network</p>
                <p className="text-gray-400">Starting Nmap 7.94 ( https://nmap.org )</p>
                <p className="text-gray-400">Scanning 1 host...</p>
                <p className="text-cyber-cyan">PORT    STATE SERVICE</p>
                <p className="text-cyber-cyan">22/tcp  open  ssh</p>
                <p className="text-cyber-cyan">80/tcp  open  http</p>
                <p className="text-cyber-cyan">443/tcp open  https</p>
                <p><span className="text-white">hwankhede@local:~$</span> ./analyze_threats.sh</p>
                <p className="text-yellow-400">Analyzing Wazuh SIEM logs...</p>
                <p className="text-cyber-green animate-pulse">No critical threats detected. System secure.</p>
                <div className="flex items-center">
                  <span className="text-white">hwankhede@local:~$</span>
                  <span className="w-2 h-4 bg-cyber-green ml-2 animate-pulse"></span>
                </div>
              </div>
            </div>
          </div>
          
          {/* We can place the 3D Globe behind or next to the terminal depending on layout */}
          <div className="absolute inset-0 -z-10 opacity-30 mix-blend-screen scale-150 pointer-events-none">
             <ThreeGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}