import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Smooth mouse move parallax for different layers
  const springConfig = { damping: 40, stiffness: 150 };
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

  // Transform layers based on mouse
  const layer1X = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const layer1Y = useTransform(mouseY, [-0.5, 0.5], [-20, 20]);
  const layer2X = useTransform(mouseX, [-0.5, 0.5], [-50, 50]);
  const layer2Y = useTransform(mouseY, [-0.5, 0.5], [-50, 50]);
  const layer3X = useTransform(mouseX, [-0.5, 0.5], [-80, 80]);
  const layer3Y = useTransform(mouseY, [-0.5, 0.5], [-80, 80]);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#030303]"
    >
      {/* Layer 0: Deep Background (The Foundation) */}
      <motion.div 
        style={{ scale, y }}
        className="absolute inset-0 z-0 opacity-60 grayscale contrast-125 saturate-50"
      >
        <img 
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000" 
          alt="Atmospheric architecture"
          className="w-full h-full object-cover"
        />
        {/* Dynamic Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#030303_85%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/40 via-transparent to-[#030303]"></div>
      </motion.div>

      {/* Layer 1: Scanner Beam & Light Play */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute inset-y-0 w-[40vw] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12 blur-3xl"
        />
        {/* Generative Floating Orb */}
        <motion.div 
          animate={{ 
            x: [0, 50, -30, 0], 
            y: [0, -40, 60, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-white/5 blur-[120px]"
        />
      </div>

      {/* Layer 2: Technical Floating UI Nodes */}
      <motion.div style={{ x: layer2X, y: layer2Y }} className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
         {/* Floating Node A */}
         <div className="absolute top-[20%] left-[15%] flex items-start gap-4">
            <div className="w-1 h-1 bg-white/20"></div>
            <div className="flex flex-col gap-1">
              <span className="text-[6px] tracking-[0.4em] text-white/10 uppercase">Asset.ID</span>
              <span className="text-[8px] tracking-[0.2em] text-white/30 font-mono">0X-ARCH-8272</span>
            </div>
         </div>
         
         {/* Floating Node B */}
         <div className="absolute bottom-[25%] right-[18%] text-right">
            <div className="w-24 h-[1px] bg-gradient-to-l from-white/10 to-transparent mb-2"></div>
            <span className="text-[6px] tracking-[0.5em] text-white/20 uppercase block">Spatial Integrity Check</span>
            <span className="text-[9px] tracking-widest text-emerald-500/40 font-mono">PASSED_V1.0</span>
         </div>
      </motion.div>

      {/* Layer 3: Main Text Content */}
      <motion.div 
        style={{ opacity, x: layer1X, y: layer1Y }}
        className="relative z-30 text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-6 px-4 py-2 border border-white/[0.05] bg-white/[0.02] backdrop-blur-xl rounded-full">
            <span className="text-[8px] uppercase tracking-[0.8em] text-zinc-500 font-bold ml-2">
              RAJESH CHALLA
            </span>
            <div className="w-[1px] h-3 bg-zinc-800"></div>
            <span className="text-[8px] text-zinc-600 tracking-[0.3em] font-mono">__</span>
          </div>
        </motion.div>

        <h1 className="font-serif text-[18vw] md:text-[15vw] lg:text-[13vw] text-white font-black leading-[0.75] tracking-tighter select-none">
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: "110%", rotate: 2 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="inline-block"
            >
              CRAFTING
            </motion.span>
          </div>
          <div className="overflow-hidden mt-2">
            <motion.span
              initial={{ y: "110%", rotate: -2 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block italic font-light text-zinc-400/90 relative"
            >
              FUTURE
              {/* Decorative Underline */}
              <motion.div 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent origin-center"
              />
            </motion.span>
          </div>
        </h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, delay: 1.8 }}
          className="mt-16 flex flex-col items-center gap-10"
        >
          <div className="max-w-md space-y-4">
            <p className="text-zinc-500 text-[10px] uppercase tracking-[0.5em] leading-relaxed font-medium">
              A dialogue between technical precision <br/> and ethereal aesthetics.
            </p>
            <div className="h-[1px] w-12 bg-zinc-900 mx-auto"></div>
          </div>
          
          <div className="flex gap-16 items-center">
            <div className="group cursor-help">
               <span className="text-[7px] text-zinc-700 block mb-1 group-hover:text-zinc-500 transition-colors uppercase tracking-[0.2em]">Geo-Location</span>
               <span className="text-[10px] text-zinc-600 tracking-[0.3em] font-mono group-hover:text-white transition-colors">17.7219 N / 83.3058 E</span>
            </div>
            <div className="w-[1px] h-6 bg-zinc-900"></div>
            <div className="group cursor-help">
               <span className="text-[7px] text-zinc-700 block mb-1 group-hover:text-zinc-500 transition-colors uppercase tracking-[0.2em]">Operational Status</span>
               <span className="text-[10px] text-emerald-500/70 tracking-[0.3em] font-mono flex items-center gap-3">
                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                 SYS_ACTIVE
               </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 4: Foreground Depth Elements */}
      <motion.div 
        style={{ x: layer3X, y: layer3Y }}
        className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center"
      >
        <div className="absolute top-[10%] right-[10%] w-64 h-64 border border-white/[0.02] rounded-full"></div>
        <div className="absolute bottom-[10%] left-[5%] w-px h-[30vh] bg-gradient-to-t from-white/10 to-transparent"></div>
      </motion.div>

      {/* Navigation Indicators */}
      <div className="absolute top-1/2 -translate-y-1/2 left-10 z-50 hidden lg:flex flex-col gap-20">
         <div className="[writing-mode:vertical-rl] text-[8px] tracking-[1em] text-zinc-800 uppercase font-bold rotate-180">
            VISUAL ARCHITECT
         </div>
         <div className="w-[1px] h-32 bg-gradient-to-b from-zinc-800 via-zinc-900 to-transparent mx-auto"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 2 }}
        className="absolute bottom-12 right-12 z-50"
      >
        <div className="flex flex-col items-end gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[8px] uppercase tracking-[0.4em] text-zinc-700 mb-1">Scroll to</span>
            <span className="text-[10px] uppercase tracking-[0.6em] text-zinc-500 font-bold">Initialize</span>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,1)" }}
            className="w-14 h-14 rounded-full border border-zinc-900 flex items-center justify-center group cursor-pointer transition-all duration-700 bg-white/[0.01] backdrop-blur-sm"
          >
             <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-zinc-600 group-hover:text-white transition-colors"
             >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                   <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
             </motion.div>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Texture Layer */}
      <div className="absolute inset-0 pointer-events-none z-[100] opacity-[0.04] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </section>
  );
};

export default Hero;