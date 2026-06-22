"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, ExternalLink, Activity, ShieldCheck, Database } from "lucide-react";
import TiltCard from "@/components/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "SOC Environment Analysis via Wazuh",
    year: "2025",
    description: "Architected and deployed a comprehensive Security Operations Center (SOC) environment. Configured Ubuntu servers with an integrated Web Application Firewall (WAF) to prevent SQL injection and XSS attacks. Deployed Wazuh for centralized log monitoring, threat detection, and implemented real-time alerting for suspicious activities.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
    tags: ["Wazuh SIEM", "Ubuntu Server", "WAF", "Intrusion Detection", "Log Analysis"],
    github: "#",
    demo: "#",
    features: [
      { icon: <ShieldCheck size={16} />, text: "WAF Integration" },
      { icon: <Activity size={16} />, text: "Real-time Alerts" },
      { icon: <Database size={16} />, text: "Log Monitoring" }
    ]
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-32 relative z-10 bg-cyber-bg">
      <div className="container mx-auto px-6">
        
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Security <span className="text-cyber-cyan text-glow-cyan">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-cyan mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.8)]"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card relative group">
              {/* Animated Border Glow behind card */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyber-cyan to-cyber-purple rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              
              <TiltCard className="relative glass-panel rounded-2xl overflow-hidden border border-white/10 group-hover:border-cyber-cyan/50 transition-colors duration-500">
                <div className="grid md:grid-cols-2 gap-0">
                  
                  {/* Project Image */}
                  <div className="relative h-64 md:h-full overflow-hidden">
                    <div className="absolute inset-0 bg-cyber-cyan/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                    />
                    
                    {/* Cyber Overlay Details */}
                    <div className="absolute top-4 left-4 z-20 flex gap-2">
                      <span className="px-2 py-1 text-[10px] font-share bg-black/70 border border-cyber-cyan/50 text-cyber-cyan backdrop-blur-md rounded">
                        STATUS: DEPLOYED
                      </span>
                    </div>
                  </div>
                  
                  {/* Project Details */}
                  <div className="p-8 md:p-10 flex flex-col justify-center relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Activity size={100} />
                    </div>
                    
                    <div className="flex items-center justify-between mb-4 relative z-10">
                      <h3 className="text-2xl md:text-3xl font-cyber text-white group-hover:text-cyber-cyan transition-colors">{project.title}</h3>
                    </div>
                    
                    <div className="font-share text-cyber-cyan mb-6 text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse"></span>
                      Developed in {project.year}
                    </div>
                    
                    <p className="text-gray-300 font-sans text-sm md:text-base mb-8 leading-relaxed relative z-10">
                      {project.description}
                    </p>
                    
                    {/* Feature Highlights */}
                    <div className="grid grid-cols-3 gap-2 mb-8 relative z-10">
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex flex-col items-center text-center gap-2 p-2 rounded-lg bg-white/5 border border-white/5">
                          <span className="text-cyber-cyan">{feat.icon}</span>
                          <span className="text-[10px] font-share text-gray-400">{feat.text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 text-xs font-share text-gray-200 bg-cyber-cyan/10 border border-cyber-cyan/20 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-4 relative z-10 mt-auto pt-4 border-t border-white/10">
                      <a href={project.github} className="flex items-center gap-2 text-sm font-share text-gray-400 hover:text-white transition-colors">
                        <Github size={18} />
                        <span>Source Code</span>
                      </a>
                      <a href={project.demo} className="flex items-center gap-2 text-sm font-share text-cyber-cyan hover:text-white transition-colors ml-4">
                        <ExternalLink size={18} />
                        <span>Live Report</span>
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}