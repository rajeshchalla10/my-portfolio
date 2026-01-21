import React from 'react';
import { motion, Variants } from 'framer-motion';
import { SKILLS } from '../constants';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 15,
    filter: "blur(4px)"
  },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      // Fixed: Explicitly cast the cubic-bezier array to satisfy Framer Motion's Easing type
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-40 px-8 md:px-16 bg-white border-y border-zinc-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 block mb-4">Competencies</span>
            <h2 className="font-serif text-5xl md:text-6xl">Toolkit & Expertise</h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-16 md:gap-24">
          {Object.entries(SKILLS).map(([category, list], idx) => (
            <div key={category} className="flex flex-col">
              <motion.h3 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="text-[11px] uppercase tracking-[0.4em] text-zinc-300 mb-10 border-b border-zinc-100 pb-4 flex justify-between items-center"
              >
                <span>{category}</span>
                <span className="text-[8px] font-mono text-zinc-200">0{idx + 1}</span>
              </motion.h3>
              
              <motion.ul 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="space-y-6"
              >
                {list.map((skill) => (
                  <motion.li 
                    key={skill}
                    variants={itemVariants}
                    className="font-serif text-2xl text-zinc-800 hover:pl-3 transition-all cursor-default relative group flex items-center gap-4"
                  >
                    <span className="w-0 h-[1px] bg-black group-hover:w-4 transition-all duration-500 origin-left"></span>
                    <span className="group-hover:italic group-hover:text-black transition-all">
                      {skill}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;