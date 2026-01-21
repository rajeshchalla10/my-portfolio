
import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../constants';

const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-40 px-8 md:px-16 bg-[#F9F9F7]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-32">
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 block mb-4">Methodology</span>
          <h2 className="font-serif text-5xl md:text-7xl">The Process</h2>
        </div>

        <div className="grid grid-cols-1 gap-y-24">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col md:flex-row items-baseline gap-8 md:gap-24 ${idx % 2 !== 0 ? 'md:flex-row-reverse text-right' : ''}`}
            >
              <div className="font-serif text-8xl md:text-[10rem] text-zinc-200 leading-none">
                0{idx + 1}
              </div>
              <div className="max-w-md">
                <h3 className="font-serif text-3xl md:text-5xl mb-6">{step.title}</h3>
                <p className="text-zinc-500 font-light text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
