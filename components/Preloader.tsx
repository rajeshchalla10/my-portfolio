import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';

interface PreloaderProps {
  onLoadingComplete: () => void;
}

const ROLES = [
  "DESIGNER",
  "ENGINEER"
];

// Refined Letter Reveal: Ultra-smooth opacity and minimal motion for high-end feel
const NameReveal = ({ text }: { text: string }) => {
  const letters = text.split("");
  return (
    <motion.div 
      initial={{ letterSpacing: "0.1em" }}
      animate={{ letterSpacing: "-0.02em" }}
      transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
      className="flex overflow-visible justify-center"
    >
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ 
            y: 10,
            filter: "blur(8px)",
            opacity: 0,
            scale: 0.98,
          }}
          animate={{ 
            y: 0, 
            filter: "blur(0px)", 
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 2.2, // Slightly faster than before for better rhythm
            delay: 0.1 + (i * 0.08),
            ease: [0.22, 1, 0.36, 1]
          }}
          className="inline-block relative"
        >
          {char === " " ? "\u00A0" : char}
          
          <motion.span
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: "100%", opacity: [0, 0.1, 0] }}
            transition={{ 
              duration: 2.5, 
              delay: 1.5 + (i * 0.05), 
              repeat: Infinity, 
              repeatDelay: 4 
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none select-none blur-md"
          />
        </motion.span>
      ))}
    </motion.div>
  );
};

const EtherealDust = () => {
  return (
    <div className="absolute inset-0 overflow-visible pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            x: (Math.random() - 0.5) * 400, 
            y: (Math.random() - 0.5) * 400,
            scale: Math.random() * 0.3
          }}
          animate={{ 
            opacity: [0, 0.15, 0],
            x: (Math.random() - 0.5) * 100,
            y: (Math.random() - 0.5) * 100,
          }}
          transition={{ 
            duration: 6 + Math.random() * 4, 
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute left-1/2 top-1/2 w-[1px] h-[1px] bg-white/40 rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
};

const Preloader: React.FC<PreloaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFinalName, setIsFinalName] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const springConfig = { damping: 50, stiffness: 90 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-3, 3]);
  const layer1X = useTransform(mouseX, [-0.5, 0.5], [-40, 40]);
  const layer1Y = useTransform(mouseY, [-0.5, 0.5], [-40, 40]);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Tightened progress steps for more active feel
        const diff = Math.random() * 10 + 2;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    const roleInterval = setInterval(() => {
      setRoleIndex((prev) => {
        if (prev < ROLES.length - 1) return prev + 1;
        return prev;
      });
    }, 900); // Slightly adjusted for a 2-item cycle

    return () => {
      clearInterval(progressInterval);
      clearInterval(roleInterval);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Smoother transition to final state
      const timer = setTimeout(() => setIsFinalName(true), 300);
      const exitTimer = setTimeout(onLoadingComplete, 4500); 
      return () => {
        clearTimeout(timer);
        clearTimeout(exitTimer);
      };
    }
  }, [progress, onLoadingComplete]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ 
        clipPath: 'inset(100% 0% 0% 0%)', 
        transition: { duration: 1.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[1000] bg-[#020202] flex flex-col justify-between p-8 md:p-16 text-[#F9F9F7] overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <motion.div 
          style={{ x: layer1X, y: layer1Y }}
          animate={{ 
            opacity: isFinalName ? [0.03, 0.06, 0.03] : [0.01, 0.03, 0.01],
            scale: isFinalName ? [1.02, 1.05, 1.02] : [1, 1.01, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.04)_0%,transparent_70%)] blur-[100px]"
        />
        <div className="absolute inset-0 opacity-[0.01] pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:120px_120px]"></div>
      </div>

      <div className="absolute inset-0 opacity-[0.06] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      <div className="flex justify-between items-start z-10">
        <div className="flex flex-col gap-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[8px] uppercase tracking-[0.5em] text-zinc-600 font-medium"
          >
            RAJESH CHALLA
          </motion.div>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="h-[1px] bg-zinc-900 origin-left"
          />
        </div>
        <div className="flex flex-col items-end gap-2 text-right">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[8px] uppercase tracking-[0.5em] text-zinc-600 font-medium"
          >
            EDITION 2026
          </motion.div>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="h-[1px] bg-zinc-900 origin-right"
          />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative" style={{ perspective: '2000px' }}>
        <AnimatePresence>
          {isFinalName && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3 }}
                className="absolute w-[80vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.02)_0%,transparent_80%)] blur-[150px] pointer-events-none z-0"
              />
              <EtherealDust />
            </>
          )}
        </AnimatePresence>

        <motion.div 
          style={{ rotateX, rotateY }}
          className="relative flex flex-col items-center z-10"
        >
          <div className="overflow-visible h-[20vw] md:h-[16vw] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!isFinalName ? (
                <motion.h2
                  key={roleIndex}
                  initial={{ y: 15, opacity: 0, filter: "blur(10px)" }}
                  animate={{ y: 0, opacity: 0.5, filter: "blur(0px)" }}
                  exit={{ y: -15, opacity: 0, filter: "blur(10px)" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-[11vw] md:text-[12vw] leading-none tracking-tight select-none text-zinc-200 font-light"
                >
                  {ROLES[roleIndex]}
                </motion.h2>
              ) : (
                <motion.div
                  key="final-name"
                  className="relative flex items-center justify-center"
                >
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: [0, 0.05, 0], scale: [0.95, 1.05, 1.08] }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    className="absolute inset-0 bg-white blur-[100px] pointer-events-none rounded-full"
                  />
                  
                  <motion.h1
                    className="font-serif text-[18vw] md:text-[22vw] leading-none italic font-light select-none text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                  >
                    <NameReveal text="RAJESH" />
                  </motion.h1>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <motion.div 
            animate={{ opacity: isFinalName ? 0.01 : 0 }}
            className="absolute -bottom-48 scale-y-[-1] blur-[120px] pointer-events-none hidden md:block transition-all duration-[4000ms]"
          >
             <h1 className="font-serif text-[22vw] leading-none italic font-light text-zinc-900">
                RAJESH
             </h1>
          </motion.div>
        </motion.div>
      </div>

      <div className="flex justify-between items-end z-10">
        <div className="hidden lg:flex flex-col gap-5">
          <div className="flex items-center gap-5">
            <div className="w-10 h-10 rounded-full border border-zinc-950 flex items-center justify-center overflow-hidden bg-white/[0.005] backdrop-blur-3xl group">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                 className="text-zinc-800 text-base opacity-30"
               >
                 ⌬
               </motion.div>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-[8px] uppercase tracking-[0.3em] text-zinc-700 font-semibold">
                CRAFTING INTELLIGENCE
              </p>
              <div className="w-10 h-[1px] bg-zinc-950" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex items-baseline gap-5">
            <span className="text-[14vw] md:text-[7vw] font-serif font-thin leading-none tabular-nums text-white/40">
              {Math.floor(progress).toString().padStart(3, '0')}
            </span>
            <span className="text-zinc-900 font-serif text-[3vw] md:text-[1.5vw] opacity-10">%</span>
          </div>
          
          <div className="w-40 md:w-[28rem] h-[1px] bg-zinc-950/40 relative overflow-hidden rounded-full">
             <motion.div 
               className="absolute top-0 left-0 h-full bg-white/30"
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ duration: 0.1 }}
             />
          </div>
          <motion.div 
            animate={{ opacity: [0.05, 0.2, 0.05] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="text-[6px] uppercase tracking-[0.6em] text-zinc-800 mt-1 font-bold"
          >
            SYNCING ARCHIVE
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;