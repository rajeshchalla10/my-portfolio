
import React from 'react';
import { motion } from 'framer-motion';

const NarrativeSection: React.FC = () => {
  return (
    <section className="py-32 md:py-56 px-8 md:px-16 bg-[#F9F9F7] max-w-7xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-start-4 md:col-span-8"
        >
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] text-zinc-800">
            &ldquo;Design is not just what it looks like and feels like. Design is how it works with the human spirit.&rdquo;
          </h2>
          <div className="mt-12 w-24 h-[1px] bg-zinc-300"></div>
          <p className="mt-12 text-sm uppercase tracking-[0.2em] text-zinc-400 max-w-sm">
            Good design is actually a lot harder to notice than poor design, in part because good designs fit our needs so well that the design is invisible.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NarrativeSection;
