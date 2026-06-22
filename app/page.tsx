"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import CyberGrid from "@/components/CyberGrid";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Experience from "@/sections/Experience";
import Certifications from "@/sections/Certifications";
import Projects from "@/sections/Projects";
import Achievements from "@/sections/Achievements";
import Artifacts from "@/sections/Artifacts";
import Resume from "@/sections/Resume";
import Contact from "@/sections/Contact";
import Navbar from "@/components/Navbar";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      {!isLoading && (
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
            {/* Ambient Background layers */}
            <CyberGrid />
            <div className="noise-overlay" />
            <div className="scanlines" />
            
            {/* Main Application Sections */}
            <main className="flex-1 w-full relative z-10">
              <Hero />
              <About />
              <Skills />
              <Certifications />
              <Experience />
              <Projects />
              <Achievements />
              <Artifacts />
              <Resume />
              <Contact />
            </main>

            {/* Page Footer */}
            <footer className="py-8 bg-[#020308] border-t border-white/5 text-center font-share text-xs text-gray-500 z-10 relative">
              <p>&copy; {new Date().getFullYear()} HARSHAL MOHAN WANKHEDE. ALL RIGHTS SECURED.</p>
              <p className="mt-1 text-[10px] text-cyber-green/50 tracking-widest uppercase">
                ENCRYPTED CONNECTION APPROVED
              </p>
            </footer>
          </div>
        </SmoothScroll>
      )}
    </>
  );
}
