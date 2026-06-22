"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Bug, Target, Shield, Zap } from "lucide-react";
import TiltCard from "@/components/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: <Bug size={32} className="text-cyber-green" />,
    value: 50,
    suffix: "+",
    label: "Vulnerabilities Identified",
    color: "green"
  },
  {
    icon: <Target size={32} className="text-cyber-cyan" />,
    value: 20,
    suffix: "+",
    label: "CTF Challenges Solved",
    color: "cyan"
  },
  {
    icon: <Shield size={32} className="text-cyber-purple" />,
    value: 100,
    suffix: "%",
    label: "Security Dedication",
    color: "purple"
  },
  {
    icon: <Zap size={32} className="text-blue-400" />,
    value: 5,
    suffix: "+",
    label: "Security Certifications",
    color: "blue"
  }
];

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards
      gsap.from(".achievement-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        scale: 0.8,
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
      });

      // Animate counters
      const counters = document.querySelectorAll('.achievement-counter');
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0', 10);
        gsap.to(counter, {
          scrollTrigger: {
            trigger: counter,
            start: "top 85%",
          },
          innerHTML: target,
          duration: 2.5,
          snap: { innerHTML: 1 },
          ease: "power2.out",
          onUpdate: function() {
            counter.innerHTML = Math.ceil(this.targets()[0].innerHTML).toString() + (counter.getAttribute('data-suffix') || '');
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="achievements" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        
        <div className="mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Security <span className="text-cyber-green text-glow-green">Metrics</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-green mx-auto rounded-full shadow-[0_0_10px_rgba(0,255,136,0.8)]"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {achievements.map((item, idx) => (
            <div key={idx} className="achievement-card">
              <TiltCard className="h-full">
                <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-white/30 h-full flex flex-col items-center justify-center text-center gap-4 group transition-colors duration-300">
                  <div className={`p-4 rounded-full bg-black/50 border border-cyber-${item.color}/30 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_currentColor] text-cyber-${item.color} transition-shadow duration-500`}>
                    {item.icon}
                  </div>
                  
                  <div>
                    <div className={`text-4xl md:text-5xl font-cyber font-bold text-white group-hover:text-cyber-${item.color} transition-colors duration-300 mb-2`}>
                      <span className="achievement-counter" data-target={item.value} data-suffix={item.suffix}>0</span>
                    </div>
                    <div className="text-xs md:text-sm font-share text-gray-400 uppercase tracking-wider">
                      {item.label}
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
