"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Linkedin, Github, Twitter, Send, TerminalSquare } from "lucide-react";
import Magnetic from "@/components/Magnetic";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-element", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <section ref={sectionRef} id="contact" className="py-32 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6">
        
        <div className="mb-20 text-center contact-element">
          <h2 className="text-3xl md:text-5xl font-cyber font-bold uppercase tracking-widest text-white mb-4">
            Secure <span className="text-cyber-cyan text-glow-cyan">Channel</span>
          </h2>
          <div className="w-24 h-1 bg-cyber-cyan mx-auto rounded-full shadow-[0_0_10px_rgba(0,229,255,0.8)]"></div>
          <p className="mt-6 text-gray-400 font-share max-w-2xl mx-auto">
            Establish an encrypted connection. Open to opportunities, collaborations, and security inquiries.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Contact Info & Socials */}
          <div className="contact-element flex flex-col gap-8">
            <div className="glass-panel p-8 rounded-2xl border border-cyber-cyan/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/10 blur-3xl rounded-full pointer-events-none group-hover:bg-cyber-cyan/20 transition-colors"></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-3 bg-cyber-cyan/10 rounded-xl text-cyber-cyan border border-cyber-cyan/30">
                  <TerminalSquare size={24} />
                </div>
                <h3 className="text-2xl font-cyber text-white">Transmission Node</h3>
              </div>
              
              <div className="space-y-6 relative z-10 font-share text-lg">
                <a href="mailto:harshalwankhede029@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-cyber-cyan transition-colors group/link">
                  <Mail size={20} className="group-hover/link:animate-pulse" />
                  <span>harshalwankhede029@gmail.com</span>
                </a>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Magnetic>
                <a href="https://www.linkedin.com/in/iharshalwankhede" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-14 h-14 rounded-full glass-panel border border-white/10 text-white hover:text-[#0a66c2] hover:border-[#0a66c2] transition-colors duration-300">
                  <Linkedin size={24} />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#" className="flex items-center justify-center w-14 h-14 rounded-full glass-panel border border-white/10 text-white hover:text-cyber-green hover:border-cyber-green transition-colors duration-300">
                  <Github size={24} />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#" className="flex items-center justify-center w-14 h-14 rounded-full glass-panel border border-white/10 text-white hover:text-cyber-cyan hover:border-cyber-cyan transition-colors duration-300">
                  <Twitter size={24} />
                </a>
              </Magnetic>
            </div>
          </div>
          
          {/* Right Column - Form */}
          <div className="contact-element">
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl border border-white/10 flex flex-col gap-6 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-cyan/5 to-transparent rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-share text-cyber-cyan uppercase tracking-wider">Entity ID (Name)</label>
                <input 
                  type="text" 
                  id="name" 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white font-sans focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all"
                  placeholder="Enter your name"
                />
              </div>
              
              <div className="relative z-10 flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-share text-cyber-cyan uppercase tracking-wider">Return Address (Email)</label>
                <input 
                  type="email" 
                  id="email" 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white font-sans focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all"
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="relative z-10 flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-share text-cyber-cyan uppercase tracking-wider">Encrypted Payload (Message)</label>
                <textarea 
                  id="message" 
                  required
                  rows={5}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white font-sans focus:outline-none focus:border-cyber-cyan focus:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all resize-none"
                  placeholder="Enter your message"
                ></textarea>
              </div>
              
              <Magnetic>
                <button 
                  type="submit" 
                  disabled={formState !== 'idle'}
                  className="relative z-10 w-full group/btn flex items-center justify-center gap-2 px-8 py-4 bg-cyber-cyan/10 border border-cyber-cyan text-cyber-cyan font-share uppercase tracking-widest hover:bg-cyber-cyan hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,229,255,0.2)] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg"
                >
                  {formState === 'idle' && (
                    <>
                      <span>Transmit Data</span>
                      <Send size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {formState === 'submitting' && (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-cyber-cyan border-t-transparent rounded-full animate-spin"></div>
                      Encrypting...
                    </span>
                  )}
                  {formState === 'success' && (
                    <span className="text-cyber-green">Transmission Successful</span>
                  )}
                </button>
              </Magnetic>
              
            </form>
          </div>
          
        </div>
        
      </div>
    </section>
  );
}