import React, { useState, useEffect } from 'react';
import { motion,AnimatePresence, useScroll } from 'framer-motion';

const Header: React.FC = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

    // Lock scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navItems = ['Works', 'Process', 'Skills', 'About', 'Insights', 'Contact'];


  
  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-6 px-8 md:px-16 flex justify-between items-center ${
          isScrolled || isMenuOpen ? 'bg-white/80 backdrop-blur-md border-b border-black/5 py-4' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-8">
          <a href="#" className="font-serif text-xl md:text-2xl tracking-tight font-medium relative z-10">
            Rajesh Challa
          </a>
        </div>

  
  <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] uppercase tracking-[0.2em] font-medium text-black/60 hover:text-black transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative z-[110] flex flex-col items-end space-y-1.5 p-2"
        >
          <motion.span 
            animate={isMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1px] bg-black transition-transform origin-center"
          ></motion.span>
          <motion.span 
            animate={isMenuOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
            className="w-4 h-[1px] bg-black"
          ></motion.span>
          <motion.span 
            animate={isMenuOpen ? { rotate: -45, y: -7, width: '24px' } : { rotate: 0, y: 0, width: '16px' }}
            className="h-[1px] bg-black transition-transform origin-center"
          ></motion.span>
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-[#0A0A0A] flex flex-col justify-center px-12"
          >
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:100px_100px]"></div>
            
            <div className="flex flex-col space-y-8">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.1 + (idx * 0.1), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-baseline gap-6"
                >
                  <span className="font-mono text-[10px] text-zinc-700">0{idx + 1}</span>
                  <span className="font-serif text-5xl text-zinc-100 group-hover:italic group-hover:pl-4 transition-all duration-500">
                    {item}
                  </span>
                </motion.a>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-12 left-12 right-12 flex flex-col gap-8"
            >
              <div className="h-[1px] bg-zinc-900 w-full"></div>
              
              <div className="flex justify-between items-end">
                
                
                <div className="text-right">
                  <span className="text-[8px] uppercase tracking-[0.5em] text-zinc-600 block mb-2">Portfolio_Core</span>
                  <span className="font-mono text-[10px] text-zinc-400 italic">v2.0.26</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
