
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface TransitionQuoteProps {
  quote: string;
  author?: string;
}

const TransitionQuote: React.FC<TransitionQuoteProps> = ({ quote, author }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <div className="py-40 px-8 md:px-16 flex items-center justify-center bg-zinc-900 overflow-hidden relative">
      <motion.div 
        style={{ y }}
        className="max-w-4xl text-center z-10"
      >
        <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl text-zinc-100 leading-tight italic">
          "{quote}"
        </h3>
        {author && (
          <p className="mt-8 text-[10px] uppercase tracking-[0.4em] text-zinc-500">
            — {author}
          </p>
        )}
      </motion.div>
      <div className="absolute inset-0 opacity-10 flex items-center justify-center select-none pointer-events-none">
         <span className="font-serif text-[30vw] text-white">"</span>
      </div>
    </div>
  );
};

export default TransitionQuote;
