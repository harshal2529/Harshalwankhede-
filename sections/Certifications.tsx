"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Server, Lock, ExternalLink, Download } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const certs = [
  {
    title: "Certified Ethical Hacker (CEH v12)",
    issuer: "NASSCOM & SevenMentor",
    date: "June 2025 - Oct 2025",
    icon: <Shield size={24} className="text-cyber-green" />,
    color: "green",
    file: "/assets/ceh-nasscom.pdf",
    description: "Advanced penetration testing and ethical hacking methodologies."
  },
  {
    title: "Cisco Certified Network Associate (CCNA)",
    issuer: "NASSCOM & SevenMentor",
    date: "Jan 2025 - May 2025",
    icon: <Server size={24} className="text-cyber-cyan" />,
    color: "cyan",
    file: "/assets/ccna-nasscom.pdf",
    description: "Network fundamentals, IP connectivity, and security fundamentals."
  },
  {
    title: "Red Hat Enterprise Linux (RHEL)",
    issuer: "NASSCOM & SevenMentor",
    date: "Jan 2025 - Apr 2025",
    icon: <Lock size={24} className="text-cyber-purple" />,
    color: "purple",
    file: "/assets/rhel-nasscom.pdf",
    description: "System administration, security, and Linux server deployment."
  }
];

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the center line
      gsap.from(lineRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1,
        },
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none"
      });

      // Animate timeline cards
      const cards = gsap.utils.toArray<HTMLElement>('.timeline-card');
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
    <section ref={sectionRef} id="certifications" className="py-32 relative z-10 overflow-hidden bg-black/20">
      <div className="container mx-auto px-6">
        
        <div className="mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Security <span className="text-cyber-purple text-glow-purple">Credentials</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-purple mx-auto rounded-full shadow-[0_0_10px_rgba(189,0,255,0.8)]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Glowing Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 hidden md:block">
            <div ref={lineRef} className="absolute inset-0 bg-gradient-to-b from-cyber-green via-cyber-cyan to-cyber-purple shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
          </div>

          <div className="space-y-12 md:space-y-24">
            {certs.map((cert, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col md:flex-row items-center ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} timeline-card`}>
                  
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full bg-cyber-bg border-2 border-white/20 flex items-center justify-center z-10 hidden md:flex shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                    <div className={`w-3 h-3 rounded-full bg-cyber-${cert.color} shadow-[0_0_10px_currentColor]`}></div>
                  </div>

                  {/* Card Content */}
                  <div className={`w-full md:w-1/2 ${isLeft ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'} mt-8 md:mt-0`}>
                    <div className={`glass-panel p-6 rounded-2xl border hover:border-cyber-${cert.color} transition-colors duration-300 group`}>
                      <div className={`flex items-center gap-4 mb-4 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <div className={`p-3 rounded-xl bg-black/50 border border-cyber-${cert.color}/30 shadow-[0_0_15px_currentColor] text-cyber-${cert.color}`}>
                          {cert.icon}
                        </div>
                        <div>
                          <h3 className={`text-xl font-cyber text-white group-hover:text-cyber-${cert.color} transition-colors`}>{cert.title}</h3>
                          <p className="font-share text-gray-400 text-sm">{cert.issuer}</p>
                        </div>
                      </div>
                      
                      <div className={`flex flex-col gap-3 ${isLeft ? 'md:items-end' : 'items-start'}`}>
                        <span className={`inline-block px-3 py-1 text-xs font-share rounded-full bg-cyber-${cert.color}/10 border border-cyber-${cert.color}/30 text-cyber-${cert.color}`}>
                          {cert.date}
                        </span>
                        <p className="text-gray-300 text-sm font-sans">{cert.description}</p>
                        
                        <a 
                          href={cert.file} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className={`mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-share uppercase tracking-wider rounded border border-white/10 hover:border-cyber-${cert.color} hover:bg-cyber-${cert.color}/10 text-white transition-all`}
                        >
                          <Download size={14} />
                          <span>View Certificate</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
    </section>
  );
}