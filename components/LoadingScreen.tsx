"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
  "SYSTEM CONFIG: Initializing secure boot...",
  "DECRYPTING: Credentials package [HARSHAL Mohan WANKHEDE]...",
  "CONNECTING: Securing SSH tunnel at Port 8029...",
  "ESTABLISHING: VPN connection to localhost...",
  "LOAD DATA: RHEL system status: ACTIVE",
  "LOAD DATA: CCNA network configuration: VERIFIED",
  "LOAD DATA: CEH security policies: ENFORCED",
  "INTRUSION DETECTION: Wazuh SIEM agent online...",
  "INTEGRATION: OWASP Top 10 vulnerabilities scanned...",
  "STATUS: All defense layers operational.",
  "DECRYPTION COMPLETE. ACCESS GRANTED."
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // 1. Staggered log printing
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < BOOT_LOGS.length) {
        setLogs((prev) => [...prev, BOOT_LOGS[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 250);

    // 2. Continuous progress bar loading
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 600); // Wait for fade-out animation
          }, 400);
          return 100;
        }
        // Increment faster near beginning, slow down near end
        const increment = prev < 50 ? Math.random() * 8 + 4 : Math.random() * 3 + 1;
        return Math.min(100, Math.round(prev + increment));
      });
    }, 100);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 bg-cyber-bg z-99999 flex flex-col justify-between p-6 md:p-12 font-share text-xs md:text-sm select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%", transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          {/* Top header decoration */}
          <div className="flex justify-between items-center text-cyber-cyan border-b border-cyber-cyan/20 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-cyber-green rounded-full animate-ping" />
              <span className="font-cyber font-semibold tracking-wider">HACKER_SYSTEM_OS v2.9</span>
            </div>
            <div>[ STATUS: INITIALIZATION_PHASE ]</div>
          </div>

          {/* Core Boot Logs */}
          <div className="flex-1 my-6 overflow-y-auto max-h-[60vh] space-y-2 flex flex-col justify-end text-left pr-4">
            {logs.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={idx === BOOT_LOGS.length - 1 ? "text-cyber-green font-bold text-sm md:text-base text-glow-green" : "text-cyber-cyan/85"}
              >
                <span className="text-cyber-green mr-2">&gt;</span>
                {log}
              </motion.div>
            ))}
          </div>

          {/* Bottom progress bar & decrypt layout */}
          <div className="space-y-4 border-t border-cyber-cyan/20 pt-4">
            <div className="flex justify-between text-cyber-green font-cyber text-sm tracking-widest">
              <div>INITIALIZING LAYERS</div>
              <div className="text-glow-green">{progress}%</div>
            </div>
            
            {/* Outer bar */}
            <div className="w-full h-3 bg-cyber-dark border border-cyber-green/30 rounded-none overflow-hidden relative p-0.5">
              {/* Glowing inner bar */}
              <motion.div 
                className="h-full bg-gradient-to-r from-cyber-green to-cyber-cyan relative"
                style={{ width: `${progress}%` }}
                layoutId="loaderBar"
              >
                <div className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[2px] animate-pulse" />
              </motion.div>
            </div>
            
            <div className="text-center text-cyber-purple/60 text-[10px] tracking-widest">
              WARNING: UNAUTHORIZED ACCESS DETECTED - SECURITY FIREWALL TEMPORARILY BYPASSED
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
