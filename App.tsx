import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import NarrativeSection from './components/NarrativeSection';
import PortfolioGrid from './components/PortfolioGrid';
import JournalPreview from './components/JournalPreview';
import Footer from './components/Footer';
import TransitionQuote from './components/TransitionQuote';
import ProcessSection from './components/ProcessSection';
import SkillsSection from './components/SkillsSection';
import Preloader from './components/Preloader';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Prevent scrolling while loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      
      {!isLoading && (
        <div className="relative opacity-1 animation-fade-in">
          <Header />
          
          <main>
            <Hero />
            
            <div className="relative z-10">
              <NarrativeSection />
              
              <PortfolioGrid />

              <ProcessSection />

              <TransitionQuote 
                quote="Intelligence is the ultimate form of user experience." 
                author="Don Norman" 
              />

              <SkillsSection />
              
              {/* About Section */}
              <section id="about" className="py-48 px-8 md:px-16 bg-[#F9F9F7] overflow-hidden">
                <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center">
                  <div className="md:col-span-5 relative">
                    <div className="aspect-[4/5] bg-zinc-200 overflow-hidden shadow-2xl">
                      <img 
                        src="images/rajesh.jpeg" 
                        alt="Rajesh Challa" 
                        className="w-full h-full object-cover  grayscale-[0.1] contrast-[1.1] hover:scale-105 transition-transform duration-[3s]"
                      />
                    </div>
                    <div className="absolute -bottom-8 -right-8 bg-white p-12 hidden lg:block border border-zinc-100 shadow-xl">
                      <p className="font-serif text-3xl italic">UX/UI & AI Engineer</p>
                    </div>
                  </div>
                  <div className="md:col-start-7 md:col-span-6">
                    <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 block mb-8 font-bold">The Identity</span>
                    <h3 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Rajesh Challa</h3>
                    <p className="text-zinc-700 leading-relaxed font-light text-lg mb-8">
                      I am Rajesh Challa, A UX/UI Designer turned AI Engineer, passionate about Deep Learning and Generative AI to create solutions that enhance user experiences.
                    </p>
                    <p className="text-zinc-700 leading-relaxed font-light text-lg mb-12">
                      My transition from design to engineering allows me to bridge the gap between complex algorithms and human-centered interfaces, ensuring that intelligence is delivered with elegance.
                    </p>
                    <div className="flex space-x-12">
                       <a href="#contact" className="inline-block text-[10px] uppercase tracking-[0.4em] border-b border-black pb-2 hover:border-zinc-300 transition-all font-bold">
                        Initialize Contact
                      </a>
                      <a href="/resume.pdf" target="_blank" className="inline-block text-[10px] uppercase tracking-[0.4em] text-zinc-400 hover:text-black transition-all font-bold">
                        Fetch CV.PDF
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              <JournalPreview />
            </div>
          </main>

          <Footer />
        </div>
      )}
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animation-fade-in {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;