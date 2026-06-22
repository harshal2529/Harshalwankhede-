"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal, Code, Database, Globe, Network, Cpu, ShieldAlert, Fingerprint } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Offensive Security",
    icon: <ShieldAlert size={20} className="text-cyber-green" />,
    color: "green",
    skills: ["Ethical Hacking", "Penetration Testing", "Vulnerability Assessment", "Malware Analysis", "OWASP Top 10"]
  },
  {
    title: "Security Tools",
    icon: <Terminal size={20} className="text-cyber-cyan" />,
    color: "cyan",
    skills: ["SIEM (Wazuh)", "Nmap", "Nessus", "Burp Suite", "OWASP ZAP", "Metasploit", "Wireshark", "Maltego"]
  },
  {
    title: "Networking",
    icon: <Network size={20} className="text-cyber-purple" />,
    color: "purple",
    skills: ["OSI Model", "TCP/IP", "DNS & DHCP", "VPN", "IDS/IPS", "Fortinet", "Palo Alto"]
  },
  {
    title: "Programming & Platforms",
    icon: <Code size={20} className="text-blue-400" />,
    color: "blue",
    skills: ["Python", "Bash", "JavaScript", "C#", "Windows OS", "Linux (RHEL)", "Ubuntu"]
  }
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.5)",
      });

      gsap.from(".skill-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getColorClass = (color: string) => {
    switch(color) {
      case 'green': return 'border-glow-green text-cyber-green bg-cyber-green/10';
      case 'cyan': return 'border-glow-cyan text-cyber-cyan bg-cyber-cyan/10';
      case 'purple': return 'border-glow-purple text-cyber-purple bg-cyber-purple/10';
      case 'blue': return 'hover:border-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] text-blue-400 bg-blue-500/10';
      default: return 'border-glow-green text-cyber-green bg-cyber-green/10';
    }
  };

  const getBorderClass = (color: string) => {
    switch(color) {
      case 'green': return 'border-cyber-green/30';
      case 'cyan': return 'border-cyber-cyan/30';
      case 'purple': return 'border-cyber-purple/30';
      case 'blue': return 'border-blue-500/30';
      default: return 'border-cyber-green/30';
    }
  };

  return (
    <section ref={sectionRef} id="skills" className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Technical <span className="text-cyber-cyan text-glow-cyan">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-cyan mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.8)]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx} 
              className={`skill-card glass-panel p-6 md:p-8 rounded-2xl border ${getBorderClass(category.color)} group hover:bg-black/40 transition-all duration-500 relative overflow-hidden`}
            >
              {/* Animated background gradient on hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br from-transparent to-${category.color}-500 pointer-events-none`}></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`p-3 rounded-xl bg-black/50 border ${getBorderClass(category.color)}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-cyber text-white tracking-wide">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill, sIdx) => (
                  <div 
                    key={sIdx}
                    className={`skill-item px-4 py-2 text-sm font-share border ${getBorderClass(category.color)} rounded-md ${getColorClass(category.color)} bg-black/50 backdrop-blur-sm shadow-sm cursor-default hover:scale-105 transition-transform duration-300`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
              
              {/* Cyber decoration lines */}
              <div className={`absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 ${getBorderClass(category.color)} opacity-50 rounded-br-2xl pointer-events-none`}></div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}