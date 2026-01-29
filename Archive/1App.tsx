
import React, { useState, useEffect, useRef } from 'react';
import HeroIntro from './components/HeroIntro.tsx';
import ExperienceSection from './components/ExperienceSection.tsx';
import InteractiveMap from './components/InteractiveMap.tsx';
import AperitivoAtHome from './components/AperitivoAtHome.tsx';
import SocialMusic from './components/SocialMusic.tsx';
import PolandPage from './components/PolandPage.tsx';

// The root component that orchestrates the Martini Terrazza Experience
const App: React.FC = () => {
  const [showHero, setShowHero] = useState(true);
  const [activeMarket, setActiveMarket] = useState('Global');
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<'global' | 'poland'>('global');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const markets = ['Global', 'Italy', 'Poland', 'Germany', 'Spain', 'Belgium', 'France'];

  // Handle hash-based routing on mount and hash changes
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      console.log('Hash changed:', hash);
      if (hash === '#/poland' || hash === '#poland') {
        setCurrentPage('poland');
        setShowHero(false);
        setActiveMarket('Poland');
      } else if (hash === '' || hash === '#' || hash === '#/') {
        setCurrentPage('global');
        setActiveMarket('Global');
      }
    };

    const handleNavigateToPoland = () => {
      setCurrentPage('poland');
      setShowHero(false);
      setActiveMarket('Poland');
    };

    const handleNavigateToGlobal = () => {
      setCurrentPage('global');
      setActiveMarket('Global');
    };

    // Check on mount
    checkHash();
    
    // Listen for hash changes
    window.addEventListener('hashchange', checkHash);
    // Listen for custom navigation events
    window.addEventListener('navigateToPoland', handleNavigateToPoland);
    window.addEventListener('navigateToGlobal', handleNavigateToGlobal);
    
    return () => {
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('navigateToPoland', handleNavigateToPoland);
      window.removeEventListener('navigateToGlobal', handleNavigateToGlobal);
    };
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [currentPage]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleEnterExperience = () => {
    setShowHero(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarketSelect = (market: string) => {
    setActiveMarket(market);
    setIsDropdownOpen(false);
    
    // Navigate to country page if Poland is selected
    if (market === 'Poland') {
      setCurrentPage('poland');
      setShowHero(false);
      window.location.hash = '#/poland';
    } else {
      setCurrentPage('global');
      window.location.hash = '';
    }
  };

  const navigateToPoland = () => {
    setCurrentPage('poland');
    setShowHero(false);
    setActiveMarket('Poland');
    window.location.hash = '#/poland';
  };

  const navigateToGlobal = () => {
    window.location.hash = '';
    setCurrentPage('global');
    setActiveMarket('Global');
  };

  // Render Poland page
  if (currentPage === 'poland') {
    return (
      <div className="relative min-h-screen bg-[#000]">
        {/* Navigation Bar */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            <button 
              onClick={navigateToGlobal}
              className="text-2xl font-serif tracking-[0.3em] font-black group cursor-pointer text-white"
            >
              MARTINI<span className="text-[#d4222a] group-hover:animate-ping inline-block">.</span>
            </button>
            
            <div className="hidden md:flex items-center gap-10">
              {/* Custom Dropdown for Markets */}
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors"
                >
                  <span>Poland</span>
                  <i className={`fas fa-chevron-down text-[8px] transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}></i>
                </button>
                
                {isDropdownOpen && (
                  <div className="absolute top-full left-0 mt-4 min-w-[180px] bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-dropdown">
                    <div className="py-2">
                      {markets.map((market) => (
                        <button
                          key={market}
                          onClick={() => handleMarketSelect(market)}
                          className={`w-full px-5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.15em] transition-all hover:bg-white/10 flex items-center justify-between group ${
                            market === 'Poland' ? 'text-[#d4222a] bg-white/5' : 'text-white/70 hover:text-white'
                          }`}
                        >
                          <span>{market}</span>
                          {market === 'Poland' && (
                            <i className="fas fa-check text-[8px] text-[#d4222a]"></i>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <a href="#poland-map" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#d4222a] transition-colors text-white/80">Find Your Spritz</a>
              <a 
                href="https://www.tripleseat.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-2.5 bg-[#d4222a] rounded-full text-[9px] font-bold uppercase tracking-[0.2em] hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,34,42,0.4)] transition-all active:scale-95 text-white"
              >
                Book Tickets
              </a>
            </div>

            <button className="md:hidden text-2xl text-white active:scale-90 transition-transform">
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </nav>

        <PolandPage />

        <style>{`
          @keyframes dropdown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-dropdown { animation: dropdown 0.3s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        `}</style>
      </div>
    );
  }

  // Render Global page
  return (
    <div className="relative min-h-screen bg-[#000]">
      {showHero && <HeroIntro onEnter={handleEnterExperience} />}

      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-serif tracking-[0.3em] font-black group cursor-pointer text-white">
            MARTINI<span className="text-[#d4222a] group-hover:animate-ping inline-block">.</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            {/* Custom Dropdown for Markets */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors"
              >
                <span>{activeMarket}</span>
                <i className={`fas fa-chevron-down text-[8px] transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}></i>
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-4 min-w-[180px] bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-dropdown">
                  <div className="py-2">
                    {markets.map((market) => (
                      <button
                        key={market}
                        onClick={() => handleMarketSelect(market)}
                        className={`w-full px-5 py-3 text-left text-[10px] font-bold uppercase tracking-[0.15em] transition-all hover:bg-white/10 flex items-center justify-between group ${
                          activeMarket === market ? 'text-[#d4222a] bg-white/5' : 'text-white/70 hover:text-white'
                        }`}
                      >
                        <span>{market}</span>
                        {activeMarket === market && (
                          <i className="fas fa-check text-[8px] text-[#d4222a]"></i>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <a href="#map-section" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-[#d4222a] transition-colors text-white/80">Find Your Spritz</a>
            <button className="px-8 py-2.5 bg-[#d4222a] rounded-full text-[9px] font-bold uppercase tracking-[0.2em] hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,34,42,0.4)] transition-all active:scale-95 text-white">
              Live The Aperitivo
            </button>
          </div>

          <button className="md:hidden text-2xl text-white active:scale-90 transition-transform">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* Main Content Sections */}
      <main className={`transition-opacity duration-1000 ${showHero ? 'opacity-0' : 'opacity-100'}`}>
        <div className="relative h-screen bg-cover bg-center flex items-center justify-center overflow-hidden" 
             style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1920)' }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/30 to-[#0a0a0a]" />
          
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            <div className="overflow-hidden">
                <span className="text-[#c5a059] uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block animate-reveal-up">Milano 1863</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-serif mb-10 max-w-5xl leading-tight text-white drop-shadow-2xl animate-reveal-up-delay">
              Terrazza Martini <span className="text-[#d4222a]">2026</span>
            </h1>
            <div className="w-[1px] h-24 bg-gradient-to-b from-[#d4222a] to-transparent animate-bounce mt-8 opacity-60"></div>
          </div>
        </div>

        <ExperienceSection />
        
        <InteractiveMap />
        
        <AperitivoAtHome />
        
        <SocialMusic />
      </main>

      {/* Global Footer */}
      <footer className="bg-black py-24 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-serif mb-2 tracking-[0.4em] uppercase text-white">MARTINI</h2>
            <div className="h-[2px] w-12 bg-[#d4222a] mx-auto"></div>
          </div>
          
          <div className="flex justify-center gap-8 mb-16">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#d4222a] hover:border-[#d4222a] transition-all text-white">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#d4222a] hover:border-[#d4222a] transition-all text-white">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#d4222a] hover:border-[#d4222a] transition-all text-white">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
          
          <p className="text-white/20 text-[9px] uppercase tracking-[0.2em] font-bold">
            © 2026 MARTINI & ROSSI. ALL RIGHTS RESERVED. ENJOY MARTINI RESPONSIBLY.
          </p>
        </div>
      </footer>

      <style>{`
        @keyframes reveal-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes dropdown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal-up { animation: reveal-up 1.2s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .animate-reveal-up-delay { animation: reveal-up 1.2s cubic-bezier(0.23, 1, 0.32, 1) 0.3s forwards; opacity: 0; }
        .animate-dropdown { animation: dropdown 0.3s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
      `}</style>
    </div>
  );
};

export default App;
