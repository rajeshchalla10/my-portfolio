import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { PROJECTS } from '../constants';

const ProjectCard = ({ project, index, total }: { project: any, index: number, total: number }) => {
  return (
    <div className="relative h-screen w-[90vw] md:w-[75vw] lg:w-[65vw] flex-shrink-0 flex flex-col justify-center px-6 md:px-20 border-r border-white/5 group overflow-hidden">
      {/* Dynamic Background Index - Large & Ethereal */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none transition-all duration-1000 group-hover:opacity-[0.07] group-hover:scale-110">
        <span className="font-serif text-[50vw] leading-none italic font-black text-white">
          {index + 1}
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Cinematic Frame */}
        <div className="lg:col-span-7 relative">
          <motion.div 
            className="aspect-[16/10] overflow-hidden bg-zinc-900 relative rounded-sm shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5"
            whileHover="hover"
          >
            <motion.img 
              src={project.imageUrl} 
              alt={project.title}
              variants={{
                hover: { scale: 1.1, filter: "grayscale(0%) brightness(100%)" }
              }}
              initial={{ filter: "grayscale(100%) brightness(60%)" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover"
            />
            
            {/* Scanner / Glitch Overlay Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-1000"></div>
            
            {/* Technical Corner Decals */}
            <div className="absolute top-6 left-6 w-12 h-12 border-t border-l border-white/20 opacity-40"></div>
            <div className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-white/20 opacity-40"></div>
            
            {/* View Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
               <div className="bg-white text-black px-8 py-4 rounded-full text-[10px] uppercase tracking-[0.4em] font-bold mix-blend-screen hover:scale-110 transition-transform cursor-pointer">
                  Explore_Module
               </div>
            </div>
          </motion.div>
          
          {/* Metadata Bar below Image */}
          <div className="flex justify-between mt-6 px-1">
             <div className="flex gap-8">
                <div className="flex flex-col">
                   <span className="text-[7px] text-zinc-600 uppercase tracking-widest mb-1">Aperture</span>
                   <span className="text-[9px] text-zinc-400 font-mono tracking-tighter">F/1.8_ARCH</span>
                </div>
                <div className="flex flex-col">
                   <span className="text-[7px] text-zinc-600 uppercase tracking-widest mb-1">ISO</span>
                   <span className="text-[9px] text-zinc-400 font-mono tracking-tighter">100_PRECISION</span>
                </div>
             </div>
             <div className="text-right">
                <span className="text-[10px] text-zinc-600 tracking-widest uppercase font-mono">0{index + 1} / 0{total}</span>
             </div>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-[10px] tracking-[0.6em] text-zinc-500 font-bold uppercase block mb-4">
              {project.category}
            </span>
            <h3 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-none tracking-tighter mb-8 group-hover:italic transition-all duration-700">
              {project.title}
            </h3>
            
            <div className="flex gap-4 mb-10">
               <div className="px-4 py-1.5 border border-zinc-800 rounded-full text-[8px] uppercase tracking-widest text-zinc-500 font-mono">
                  {project.role}
               </div>
               <div className="px-4 py-1.5 border border-emerald-500/20 bg-emerald-500/5 rounded-full text-[8px] uppercase tracking-widest text-emerald-500/60 font-mono flex items-center gap-2">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                  STABLE_BUILD
               </div>
            </div>

            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed uppercase tracking-widest max-w-sm mb-12">
              {project.description}
            </p>

            <motion.a
              href={project.link || "#"}
              className="group/btn relative inline-flex items-center gap-8 overflow-hidden"
            >
              <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center group-hover/btn:border-white transition-all duration-700 relative overflow-hidden bg-transparent">
                 <motion.div 
                   className="absolute inset-0 bg-white scale-0 group-hover/btn:scale-100 transition-transform duration-700 rounded-full"
                 />
                 <span className="text-zinc-400 group-hover/btn:text-black transition-colors relative z-10 text-2xl">
                    →
                 </span>
              </div>
              <div className="flex flex-col">
                 <span className="text-[10px] tracking-[0.5em] text-zinc-600 group-hover/btn:text-white transition-colors uppercase font-bold">Initiate Protocol</span>
                 <span className="text-[8px] tracking-[0.2em] text-zinc-800 font-mono uppercase">Case_Study_v2.0</span>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const PortfolioGrid: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Smooth horizontal scroll transform
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", `-${(PROJECTS.length - 1) * 85}%`]);
  const x = useSpring(xTransform, { stiffness: 45, damping: 20 });

  return (
    <section id="works" ref={targetRef} className="relative h-[600vh] bg-[#020202]">
      {/* Sticky Background Decor */}
      <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden">
        
        {/* Subtle Static Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:100px_100px]"></div>

        {/* Section Header - Fixed Position */}
        <div className="absolute top-20 left-8 md:left-20 z-20 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-[1px] bg-zinc-800"></div>
              <span className="text-[9px] uppercase tracking-[1em] text-zinc-500 font-bold">Selected Works</span>
            </div>
            <h2 className="font-serif text-[12vw] md:text-[10vw] text-white tracking-tighter leading-none">
              VISUAL <br/><span className="italic font-light opacity-30">ARCHIVES</span>
            </h2>
          </motion.div>
        </div>

        {/* Horizontal Content Track */}
        <motion.div 
          style={{ x }} 
          className="flex items-center h-full pl-[25vw] md:pl-[35vw]"
        >
          {PROJECTS.map((project, idx) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={idx} 
              total={PROJECTS.length} 
            />
          ))}
          
          {/* Closing Frame */}
          <div className="h-screen w-[60vw] flex-shrink-0 flex flex-col items-center justify-center pr-20">
             <div className="max-w-xs text-center">
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="space-y-12"
                >
                   <div className="w-px h-24 bg-gradient-to-b from-zinc-800 to-transparent mx-auto"></div>
                   <p className="text-[10px] uppercase tracking-[0.8em] text-zinc-700 font-bold">Catalogue End</p>
                   <a 
                     href="https://github.com/rajeshchalla10" 
                     target="_blank" 
                     className="block font-serif text-5xl text-zinc-400 hover:text-white transition-all duration-1000 hover:italic"
                   >
                     View<br/>Full_System
                   </a>
                   <div className="pt-12">
                      <span className="text-[8px] text-zinc-800 font-mono tracking-widest">© 2026 ARCHIVE_PROTOCOL</span>
                   </div>
                </motion.div>
             </div>
          </div>
        </motion.div>

        {/* Bottom Metadata & Scrubber */}
        <div className="absolute bottom-12 left-8 md:left-20 right-8 md:right-20 z-20 flex flex-col gap-6">
           <div className="flex justify-between items-end">
              <div className="flex items-baseline gap-4">
                 <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Progress Tracking</span>
                 <div className="w-12 h-[1px] bg-zinc-900"></div>
                {/* <span className="text-zinc-700 font-mono text-[10px] uppercase">Stream_Active</span>  */}
              </div>
              <div className="text-right">
                 <span className="text-[8px] text-zinc-800 font-bold tracking-[1em] uppercase">Horizontal Navigation</span>
              </div>
           </div>
           
           <div className="relative w-full h-[1px] bg-zinc-900 overflow-hidden">
              <motion.div 
                style={{ scaleX: scrollYProgress }}
                className="absolute top-0 left-0 h-full w-full bg-white/20 origin-left"
              />
           </div>
        </div>

      </div>
      
      {/* Cinematic Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[40] opacity-[0.05] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </section>
  );
};

export default PortfolioGrid;