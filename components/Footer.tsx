
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/rajesh-challa-728a64133/' },
    { name: 'GitHub', url: 'https://github.com/rajeshchalla10' },
    { name: 'Behance', url: 'https://www.behance.net/rajeshchalla' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#111111] text-[#F7F7F9] pt-40 pb-12 px-8 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Top Section: Massive CTA */}
        <div className="mb-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 block mb-12">Project Inquiry</span>
            <h2 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter mb-16">
              Let's craft the <br /> 
              <span className="italic">next frontier.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <a 
                href="mailto:rajeshchalla104@gmail.com" 
                className="group relative inline-block text-2xl md:text-4xl font-serif py-2"
              >
                rajeshchalla104@gmail.com
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
              </a>
              <p className="text-zinc-500 tracking-widest text-[10px] uppercase mt-6">
                Based in the intersection of Design & Code
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex md:justify-end space-x-12"
            >
              {socialLinks.map((social, idx) => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 hover:text-white transition-colors relative group"
                >
                  {social.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Back to Top */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[9px] uppercase tracking-[0.5em] text-zinc-600">
            ©2026 RAJESH CHALLA
          </div>

          <div className="flex items-center space-x-8">
             <button 
                onClick={scrollToTop}
                className="group flex items-center space-x-4 text-[9px] uppercase tracking-[0.3em] text-zinc-500 hover:text-white transition-colors"
             >
                <span>Back to Top</span>
                <div className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-white transition-colors">
                  <span className="transform -rotate-90 text-sm">→</span>
                </div>
             </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 pointer-events-none translate-y-1/2">
  <span className="font-serif text-[20vw] leading-none select-none text-black opacity-15">
    RC
  </span>
</div>
    </footer>
  );
};

export default Footer;
