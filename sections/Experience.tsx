"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Target, Activity } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: "Cybersecurity Trainee",
    company: "SevenMentor Pvt. Ltd.",
    date: "Jan 2025 - Present",
    icon: <Target size={24} className="text-cyber-green" />,
    color: "green",
    description: "Engaged in hands-on training for CCNA, Linux, and Ethical Hacking. Conducted lab experiments on vulnerability scanning, penetration testing methodologies, and network configuration.",
    tags: ["Ethical Hacking", "Networking", "Linux Administration"]
  },
  {
    role: "Security Researcher (Independent)",
    company: "Self-Taught",
    date: "2024 - Present",
    icon: <Activity size={24} className="text-cyber-cyan" />,
    color: "cyan",
    description: "Actively researching OWASP Top 10 vulnerabilities, practicing on platforms like HackTheBox and TryHackMe, and building custom homelab environments for SOC analysis.",
    tags: ["OWASP", "SIEM", "Homelab"]
  }
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.exp-card');
      cards.forEach((card, i) => {
        const isLeft = i % 2 === 0;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
          x: isLeft ? -100 : 100,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Operational <span className="text-cyber-green text-glow-green">History</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-green mx-auto rounded-full shadow-[0_0_10px_rgba(0,255,136,0.8)]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto space-y-8">
          {/* Animated Dashed Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px border-l-2 border-dashed border-white/20 hidden md:block"></div>

          {experiences.map((exp, idx) => (
            <div key={idx} className="exp-card relative pl-0 md:pl-24">
              
              {/* Timeline Node */}
              <div className="absolute left-8 top-6 -translate-x-1/2 w-12 h-12 rounded-full bg-cyber-bg border-2 border-white/20 items-center justify-center z-10 hidden md:flex group-hover:border-cyber-green transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                {exp.icon}
              </div>

              {/* Card Content */}
              <div className={`glass-panel p-8 rounded-2xl border border-cyber-${exp.color}/30 hover:shadow-[0_0_30px_rgba(0,255,136,0.1)] transition-all duration-500 group relative overflow-hidden`}>
                <div className={`absolute top-0 right-0 w-32 h-32 bg-cyber-${exp.color}/10 blur-3xl rounded-full pointer-events-none group-hover:bg-cyber-${exp.color}/20 transition-colors`}></div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 relative z-10">
                  <div>
                    <h3 className={`text-2xl font-cyber text-white group-hover:text-cyber-${exp.color} transition-colors`}>{exp.role}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Briefcase size={14} className="text-gray-400" />
                      <span className="font-share text-gray-300 text-lg">{exp.company}</span>
                    </div>
                  </div>
                  <div className={`inline-flex items-center px-4 py-1.5 rounded-full border border-cyber-${exp.color}/30 bg-cyber-${exp.color}/10 text-cyber-${exp.color} font-share text-sm whitespace-nowrap`}>
                    {exp.date}
                  </div>
                </div>
                
                <p className="text-gray-400 text-base mb-6 font-sans leading-relaxed relative z-10">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2 relative z-10">
                  {exp.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 text-xs font-share text-gray-300 bg-white/5 border border-white/10 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}