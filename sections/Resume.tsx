"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, Download, Eye } from "lucide-react";
import Magnetic from "@/components/Magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function Resume() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".resume-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="resume" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        
        <div className="resume-content max-w-4xl mx-auto glass-panel p-8 md:p-16 rounded-3xl border border-cyber-green/30 relative overflow-hidden group">
          
          {/* Animated Border gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyber-green/20 via-transparent to-cyber-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            
            <div className="text-center md:text-left flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-cyber-green/30 bg-cyber-green/10">
                <FileText size={14} className="text-cyber-green" />
                <span className="text-xs font-share tracking-wider text-cyber-green uppercase">Document.PDF</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-cyber font-bold text-white mb-6">
                Curriculum <span className="text-cyber-green text-glow-green">Vitae</span>
              </h2>
              
              <p className="text-gray-400 font-sans text-lg mb-8 max-w-lg">
                Download my comprehensive resume outlining my core competencies in cybersecurity, threat analysis, networking, and ethical hacking.
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Magnetic>
                  <a 
                    href="/assets/resume.pdf" 
                    download
                    className="flex items-center gap-2 px-8 py-4 bg-cyber-green text-black font-share uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(0,255,136,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)] rounded-lg font-bold"
                  >
                    <Download size={18} />
                    <span>Download CV</span>
                  </a>
                </Magnetic>
                
                <Magnetic>
                  <a 
                    href="/assets/resume.pdf" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-8 py-4 bg-transparent border border-white/20 text-white font-share uppercase tracking-widest hover:border-cyber-green hover:text-cyber-green transition-colors duration-300 rounded-lg"
                  >
                    <Eye size={18} />
                    <span>Preview</span>
                  </a>
                </Magnetic>
              </div>
            </div>
            
            <div className="relative w-full md:w-1/3 aspect-[3/4] rounded-xl overflow-hidden border border-white/10 shadow-2xl group-hover:border-cyber-green/50 transition-colors duration-500">
              <div className="absolute inset-0 bg-cyber-green/10 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
              {/* Abstract Resume Preview */}
              <div className="w-full h-full bg-cyber-dark p-6 flex flex-col gap-4 opacity-80">
                <div className="w-3/4 h-6 bg-white/20 rounded"></div>
                <div className="w-1/2 h-4 bg-cyber-green/30 rounded mb-4"></div>
                
                <div className="w-full h-px bg-white/10 my-2"></div>
                
                <div className="w-1/3 h-4 bg-white/10 rounded mb-2"></div>
                <div className="w-full h-2 bg-white/5 rounded"></div>
                <div className="w-5/6 h-2 bg-white/5 rounded"></div>
                <div className="w-full h-2 bg-white/5 rounded"></div>
                
                <div className="w-full h-px bg-white/10 my-2"></div>
                
                <div className="w-1/3 h-4 bg-white/10 rounded mb-2"></div>
                <div className="w-full h-2 bg-white/5 rounded"></div>
                <div className="w-4/5 h-2 bg-white/5 rounded"></div>
                <div className="w-full h-2 bg-white/5 rounded"></div>
              </div>
            </div>
            
          </div>
        </div>
        
      </div>
    </section>
  );
}