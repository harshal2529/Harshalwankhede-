"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import Magnetic from "@/components/Magnetic";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    gsap.from(".nav-item", {
      y: -20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      delay: 2.5 // delay until after loading screen
    });
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)] py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          
          {/* Logo / Avatar */}
          <div className="nav-item flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className={`relative overflow-hidden rounded-full border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all duration-300 ${isScrolled ? 'w-12 h-12' : 'w-20 h-20'} group-hover:border-red-400 group-hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] flex-shrink-0`}>
              <img 
                src="/assets/profile-red.png" 
                alt="Harshal Wankhede" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-cyber text-white leading-none tracking-widest group-hover:text-red-500 transition-all duration-300 ${isScrolled ? 'text-lg' : 'text-2xl'}`}>HARSHAL</span>
              <span className={`font-share text-red-500 tracking-[0.2em] uppercase transition-all duration-300 ${isScrolled ? 'text-[10px]' : 'text-xs mt-1'}`}>Root Access</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <Magnetic key={idx}>
                <a 
                  href={link.href}
                  className="nav-item font-share text-sm text-gray-300 uppercase tracking-widest hover:text-cyber-cyan transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyber-cyan group-hover:w-full transition-all duration-300"></span>
                </a>
              </Magnetic>
            ))}
          </nav>

          {/* Mobile Menu Button (simplified) */}
          <div className="md:hidden nav-item">
            <button className="text-cyber-cyan border border-cyber-cyan/30 bg-cyber-cyan/10 p-2 rounded hover:bg-cyber-cyan hover:text-black transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
