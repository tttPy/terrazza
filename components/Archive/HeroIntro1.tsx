
import React, { useState, useEffect } from 'react';

interface HeroIntroProps {
  onEnter: () => void;
}

const HeroIntro: React.FC<HeroIntroProps> = ({ onEnter }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  /**
   * Transitions directly to the experience.
   * Key selection is now optional and only triggered if a Pro feature is accessed.
   */
  const handleEnter = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      onEnter();
    }, 1500);
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] transition-all duration-[1500ms] ease-in-out bg-[#0a0a0a] ${isTransitioning ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        {/* Cinematic Unbranded Background: Mediterranean coastal terrace */}
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-transform duration-[40s] ease-linear scale-110 ${mounted ? 'translate-z-0 scale-100' : ''}`}
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1920)',
            transform: mounted ? 'scale(1)' : 'scale(1.2)'
          }}
        />
        
        {/* Soft atmospheric overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-orange-900/10 mix-blend-soft-light" />
        
        {/* Simulated Golden Hour Glow & Dust */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[80%] h-full bg-[radial-gradient(circle_at_100%_0%,_rgba(255,200,100,0.15),_transparent_70%)]" />
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none"></div>
        </div>

        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div className={`space-y-4 transition-all duration-[2000ms] delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-4xl md:text-7xl font-serif text-white tracking-[0.05em] drop-shadow-2xl">
              An Italian Aperitivo,
            </h1>
            <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] w-8 md:w-16 bg-white/30"></div>
              <h2 className="text-xl md:text-3xl font-serif text-white/80 italic tracking-[0.1em] drop-shadow-xl">
                Across Europe
              </h2>
              <div className="h-[1px] w-8 md:w-16 bg-white/30"></div>
            </div>
          </div>
          
          <div className={`flex flex-col sm:flex-row gap-6 mt-16 transition-all duration-[2000ms] delay-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button 
              onClick={handleEnter}
              className="group relative px-16 py-5 bg-white/95 text-black text-[10px] font-bold tracking-[0.4em] uppercase rounded-full overflow-hidden transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-2xl"
            >
              <span className="relative z-10">Enter Experience</span>
              <div className="absolute inset-0 bg-neutral-200 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
            </button>
          </div>
          
          <div className={`mt-12 transition-all duration-[2000ms] delay-[1500ms] ${mounted ? 'opacity-100' : 'opacity-0'}`}>
            <p className="text-[9px] text-white/30 tracking-[0.3em] uppercase font-medium">
              Explore the Art of Martini
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroIntro;
