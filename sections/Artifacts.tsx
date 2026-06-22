"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, Download, ExternalLink, ShieldCheck } from "lucide-react";
import TiltCard from "@/components/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const artifacts = [
  {
    title: "CEH v12 Certification",
    category: "Certificate",
    issuer: "NASSCOM",
    file: "/assets/ceh-nasscom.pdf",
    color: "green",
    description: "Certified Ethical Hacker official certification from NASSCOM."
  },
  {
    title: "CCNA Certification",
    category: "Certificate",
    issuer: "NASSCOM",
    file: "/assets/ccna-nasscom.pdf",
    color: "cyan",
    description: "Cisco Certified Network Associate official certification from NASSCOM."
  },
  {
    title: "RHEL Certification",
    category: "Certificate",
    issuer: "NASSCOM",
    file: "/assets/rhel-nasscom.pdf",
    color: "purple",
    description: "Red Hat Enterprise Linux official certification from NASSCOM."
  },
  {
    title: "CCNA Training Completion",
    category: "Training",
    issuer: "SevenMentor",
    file: "/assets/ccna-sevenmentor.pdf",
    color: "cyan",
    description: "Training completion certificate for CCNA from SevenMentor."
  },
  {
    title: "Linux Training Completion",
    category: "Training",
    issuer: "SevenMentor",
    file: "/assets/linux-sevenmentor.pdf",
    color: "purple",
    description: "Training completion certificate for Linux administration from SevenMentor."
  }
];

export default function Artifacts() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".artifact-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="artifacts" className="py-32 relative z-10 bg-black/40">
      <div className="container mx-auto px-6">
        
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Security <span className="text-cyber-green text-glow-green">Artifacts</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-green mx-auto rounded-full shadow-[0_0_10px_rgba(0,255,136,0.8)]"></div>
          <p className="mt-6 text-gray-400 font-share max-w-2xl mx-auto">
            Verified digital certificates, training records, and security reports.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {artifacts.map((artifact, idx) => (
            <div key={idx} className="artifact-card group">
              <TiltCard className={`glass-panel p-6 rounded-2xl border border-white/10 hover:border-cyber-${artifact.color}/50 h-full flex flex-col transition-colors duration-300`}>
                
                {/* Abstract Document Preview */}
                <div className={`relative h-48 rounded-xl overflow-hidden mb-6 bg-cyber-bg border border-cyber-${artifact.color}/20 group-hover:border-cyber-${artifact.color}/50 transition-colors`}>
                  <div className="absolute inset-0 cyber-grid opacity-20"></div>
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-cyber-${artifact.color}/10 blur-xl`}></div>
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`p-4 rounded-full border border-cyber-${artifact.color}/30 bg-black/50 shadow-[0_0_15px_currentColor] text-cyber-${artifact.color}`}>
                      <ShieldCheck size={32} />
                    </div>
                  </div>
                  
                  {/* Category Tag */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 backdrop-blur-md rounded border border-white/10 text-[10px] font-share text-white uppercase tracking-wider">
                    {artifact.category}
                  </div>
                </div>
                
                {/* Details */}
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText size={14} className={`text-cyber-${artifact.color}`} />
                    <span className="text-xs font-share text-gray-400 uppercase">{artifact.issuer}</span>
                  </div>
                  <h3 className={`text-xl font-cyber text-white mb-3 group-hover:text-cyber-${artifact.color} transition-colors`}>
                    {artifact.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-sans leading-relaxed mb-6">
                    {artifact.description}
                  </p>
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
                  <a 
                    href={artifact.file} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 text-white text-sm font-share uppercase hover:bg-cyber-${artifact.color}/10 hover:border-cyber-${artifact.color}/50 hover:text-cyber-${artifact.color} transition-all`}
                  >
                    <ExternalLink size={16} />
                    <span>View</span>
                  </a>
                  <a 
                    href={artifact.file} 
                    download
                    className={`flex items-center justify-center p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-all bg-white/5`}
                    title="Download File"
                  >
                    <Download size={18} />
                  </a>
                </div>

              </TiltCard>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}