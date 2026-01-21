
import React from 'react';
import { motion } from 'framer-motion';
import { JOURNAL_ENTRIES } from '../constants';

const JournalPreview: React.FC = () => {
  return (
    <section id="insights" className="py-48 px-8 md:px-16 bg-[#F9F9F7]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-24">
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 block mb-4">Writings</span>
          <h2 className="font-serif text-4xl md:text-5xl italic">Insights & Articles</h2>
        </div>

        <div className="space-y-1">
          {JOURNAL_ENTRIES.map((entry) => (
            <motion.a 
              key={entry.id}
              href={entry.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="group border-t border-zinc-200 py-16 grid md:grid-cols-12 gap-8 items-center hover:bg-zinc-50 transition-colors px-4 block no-underline text-inherit"
            >
              <div className="md:col-span-2 text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                {entry.date}
              </div>
              <div className="md:col-span-6">
                <h3 className="font-serif text-2xl md:text-3xl group-hover:pl-4 transition-all duration-500 ease-out leading-tight">
                  {entry.title}
                </h3>
              </div>
              <div className="md:col-span-3 text-sm text-zinc-500 font-light leading-relaxed">
                {entry.excerpt}
              </div>
              <div className="md:col-span-1 text-right">
                <span className="text-xl opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-2 inline-block">→</span>
              </div>
            </motion.a>
          ))}
          <div className="border-t border-zinc-200"></div>
        </div>
      </div>
    </section>
  );
};

export default JournalPreview;
