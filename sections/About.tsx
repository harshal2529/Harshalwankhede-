"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Server, Lock, Award, GraduationCap, Briefcase } from "lucide-react";
import TiltCard from "@/components/TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-element", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Animated counters
      const counters = document.querySelectorAll('.counter-value');
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0', 10);
        gsap.to(counter, {
          scrollTrigger: {
            trigger: counter,
            start: "top 85%",
          },
          innerHTML: target,
          duration: 2,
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
    <section ref={sectionRef} id="about" className="py-32 relative z-10">
      <div className="container mx-auto px-6">
        
        <div className="about-element mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            System <span className="text-cyber-green text-glow-green">Profile</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-green mx-auto rounded-full shadow-[0_0_10px_rgba(0,255,136,0.8)]"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column - Intro Card */}
          <div className="about-element lg:col-span-5 h-full">
            <TiltCard className="h-full">
              <div className="glass-panel p-8 rounded-2xl h-full flex flex-col border-glow-cyan relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/10 blur-3xl rounded-full pointer-events-none group-hover:bg-cyber-cyan/20 transition-colors"></div>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 rounded-full border-2 border-cyber-cyan p-1 shadow-[0_0_15px_rgba(0,229,255,0.3)]">
                    <div className="w-full h-full rounded-full bg-cyber-dark flex items-center justify-center overflow-hidden">
                      <img src="/assets/profile-red.png" alt="Harshal Wankhede" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-cyber text-white">HARSHAL WANKHEDE</h3>
                    <p className="font-share text-cyber-cyan">Cyber Security Analyst</p>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2 py-0.5 text-[10px] bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan rounded font-share">CEH v12</span>
                      <span className="px-2 py-0.5 text-[10px] bg-cyber-green/10 border border-cyber-green/30 text-cyber-green rounded font-share">CCNA</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4 font-sans text-sm text-gray-300 leading-relaxed flex-grow">
                  <p>
                    I am a fresher in Cybersecurity with a strong foundational knowledge of networking and system security. My learning journey has equipped me with practical skills in identifying vulnerabilities, analyzing logs, and implementing defensive measures.
                  </p>
                  <p>
                    I am well-versed in the OWASP Top 10, Linux administration, and network protocols. With certifications like CEH v12, CCNA, and RHEL, I am eager to start my career and contribute to protecting systems against advanced security threats.
                  </p>
                </div>
                
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                  <div className="text-center">
                    <div className="text-2xl font-cyber text-cyber-green font-bold"><span className="counter-value" data-target="3" data-suffix="+">0</span></div>
                    <div className="text-[10px] font-share text-gray-400 uppercase tracking-wider mt-1">Certifications</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-cyber text-cyber-cyan font-bold"><span className="counter-value" data-target="15" data-suffix="+">0</span></div>
                    <div className="text-[10px] font-share text-gray-400 uppercase tracking-wider mt-1">Security Tools</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-cyber text-cyber-purple font-bold"><span className="counter-value" data-target="100" data-suffix="%">0</span></div>
                    <div className="text-[10px] font-share text-gray-400 uppercase tracking-wider mt-1">Dedication</div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            <div className="about-element glass-panel p-6 rounded-2xl border-glow-green group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyber-green/10 rounded-lg text-cyber-green mt-1 shadow-[0_0_10px_rgba(0,255,136,0.2)]">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-cyber text-white mb-1 group-hover:text-cyber-green transition-colors">Education</h4>
                  <p className="font-share text-cyber-green text-sm mb-2">Bachelor of Engineering (E&TC)</p>
                  <p className="text-sm text-gray-400">SKNCOE, SPPU, Pune | 2020 – 2024</p>
                  <p className="text-sm text-gray-500 mt-2">Completed degree with a focus on electronics and telecommunication, building a strong hardware and networking foundation for cybersecurity.</p>
                </div>
              </div>
            </div>

            <div className="about-element glass-panel p-6 rounded-2xl border-glow-cyan group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyber-cyan/10 rounded-lg text-cyber-cyan mt-1 shadow-[0_0_10px_rgba(0,229,255,0.2)]">
                  <Award size={24} />
                </div>
                <div className="w-full">
                  <h4 className="text-lg font-cyber text-white mb-3 group-hover:text-cyber-cyan transition-colors">Professional Certifications</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div>
                        <p className="font-share text-cyber-cyan text-sm">CEH v12 (Certified Ethical Hacker)</p>
                        <p className="text-xs text-gray-500">SevenMentor & NASSCOM</p>
                      </div>
                      <Shield size={16} className="text-cyber-cyan/50" />
                    </div>
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div>
                        <p className="font-share text-cyber-cyan text-sm">CCNA (Cisco Certified Network Associate)</p>
                        <p className="text-xs text-gray-500">SevenMentor & NASSCOM</p>
                      </div>
                      <Server size={16} className="text-cyber-cyan/50" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-share text-cyber-cyan text-sm">RHEL (Red Hat Enterprise Linux)</p>
                        <p className="text-xs text-gray-500">SevenMentor & NASSCOM</p>
                      </div>
                      <Lock size={16} className="text-cyber-cyan/50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-element glass-panel p-6 rounded-2xl border-glow-purple group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyber-purple/10 rounded-lg text-cyber-purple mt-1 shadow-[0_0_10px_rgba(189,0,255,0.2)]">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-cyber text-white mb-1 group-hover:text-cyber-purple transition-colors">Core Strengths</h4>
                  <ul className="text-sm text-gray-400 space-y-2 mt-3 list-none">
                    <li className="flex items-start gap-2">
                      <span className="text-cyber-purple mt-0.5">▸</span>
                      Analytical and investigative mindset for both offensive and defensive security operations.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyber-purple mt-0.5">▸</span>
                      Strong communication and teamwork abilities in collaborative security environments.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyber-purple mt-0.5">▸</span>
                      Hands-on experience with SIEM platforms (Wazuh) and vulnerability assessment tools.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}