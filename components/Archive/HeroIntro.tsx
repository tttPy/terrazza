
import React, { useState, useEffect } from 'react';

interface HeroIntroProps {
  onEnter: () => void;
}

// ============================================
// PRESENTATION MODAL COMPONENT
// ============================================

interface PresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnter: () => void;
}

const PresentationModal: React.FC<PresentationModalProps> = ({ isOpen, onClose, onEnter }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  const nextSlide = () => setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1));
  const prevSlide = () => setCurrentSlide(prev => Math.max(prev - 1, 0));

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentSlide]);

  if (!isOpen) return null;

  const locales = ['Italy', 'Poland', 'Germany', 'Spain', 'Belgium', 'France'];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-xl">
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white transition-colors z-50"
      >
        <i className="fas fa-times text-2xl"></i>
      </button>

      {/* Flexible Container - max height with scroll if needed */}
      <div className="w-full max-w-6xl mx-6 max-h-[90vh] bg-gradient-to-br from-[#0d0d0d] via-[#111] to-[#0a0a0a] rounded-2xl border border-white/10 shadow-2xl overflow-hidden relative">
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#d4222a]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#c5a059]/5 rounded-full blur-[100px]" />
        
        {/* Slide Content */}
        <div className="relative h-full flex flex-col p-6 md:p-10 min-h-[600px]">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="text-xl font-serif tracking-[0.2em] font-bold text-white">
                MARTINI<span className="text-[#d4222a]">.</span>
              </span>
              <span className="text-[10px] text-white/30 uppercase tracking-widest">Terrazza 2026</span>
            </div>
            <div className="flex items-center gap-2">
              {[...Array(totalSlides)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-8 h-1 rounded-full transition-all ${
                    i === currentSlide ? 'bg-[#d4222a]' : 'bg-white/20 hover:bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Slide Content Area */}
          <div className="flex-1 overflow-hidden">
            
            {/* SLIDE 1: Caveats */}
            {currentSlide === 0 && (
              <div className="h-full flex flex-col animate-fadeIn">
                <div className="mb-4">
                  <span className="text-[#d4222a] text-xs uppercase tracking-[0.3em] font-bold">Slide 1 of 3</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">First: Some Caveats</h2>
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-[#c5a059]/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#d4222a]/20 flex items-center justify-center text-[#d4222a] font-bold text-sm shrink-0">1</span>
                      <p className="text-white/70 text-sm leading-relaxed">
                        What you are about to see is a <span className="text-[#c5a059] font-semibold">Proof of Concept</span> — we don't yet have a design or BVI. These elements give you a flavour of what can be done.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-[#c5a059]/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#d4222a]/20 flex items-center justify-center text-[#d4222a] font-bold text-sm shrink-0">2</span>
                      <p className="text-white/70 text-sm leading-relaxed">
                        In practice — all imagery and other assets you will see today are <span className="text-[#c5a059] font-semibold">placeholders</span>. You may find that some of the brand elements will horrify you. For this, I apologise in advance. All assets, copy, design etc to be provided by MARTINI.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-[#c5a059]/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#d4222a]/20 flex items-center justify-center text-[#d4222a] font-bold text-sm shrink-0">3</span>
                      <p className="text-white/70 text-sm leading-relaxed">
                        We've created a <span className="text-[#c5a059] font-semibold">Global Page</span> and a single locale. Poland was chosen simply because we wanted to see how various languages might fit.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-[#c5a059]/30 transition-colors">
                    <div className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#d4222a]/20 flex items-center justify-center text-[#d4222a] font-bold text-sm shrink-0">4</span>
                      <p className="text-white/70 text-sm leading-relaxed">
                        All components in practice will work well across <span className="text-[#c5a059] font-semibold">mobile</span> — we've specifically avoided any carousel-style features and thought of blocks that work well across mobile and desktop. For time reasons this version was created for desktop.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 2: Aims */}
            {currentSlide === 1 && (
              <div className="h-full flex flex-col animate-fadeIn">
                <div className="mb-4">
                  <span className="text-[#d4222a] text-xs uppercase tracking-[0.3em] font-bold">Slide 2 of 3</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">Second: The Aims</h2>
                </div>
                
                <p className="text-white/50 text-sm mb-4">
                  There are a few overall project aims we have been preparing for with this proof of concept:
                </p>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {/* Top Left: Drive RSVPs */}
                  <div className="bg-gradient-to-br from-[#c5a059]/10 to-transparent rounded-xl p-4 border border-[#c5a059]/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#c5a059]/20 flex items-center justify-center shrink-0">
                        <i className="fas fa-calendar-check text-[#c5a059]"></i>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-sm mb-1">Drive RSVPs & Purchases</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                          At a local level: to drive event RSVPs/Purchase and help users understand what's there and how to get there
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Top Right: Partnerships */}
                  <div className="bg-gradient-to-br from-[#c5a059]/10 to-transparent rounded-xl p-4 border border-[#c5a059]/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#c5a059]/20 flex items-center justify-center shrink-0">
                        <i className="fas fa-handshake text-[#c5a059]"></i>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-sm mb-1">Highlight Partnerships</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                          At a local (and maybe global) level: highlight MARTINI partnerships
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Left: Brand Feeling */}
                  <div className="bg-gradient-to-br from-[#d4222a]/10 to-transparent rounded-xl p-4 border border-[#d4222a]/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#d4222a]/20 flex items-center justify-center shrink-0">
                        <i className="fas fa-heart text-[#d4222a]"></i>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-sm mb-1">Brand Feeling</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                          At an overall brand level: leave users with a distinct brand feeling that will blend with their overall event/experience expectations
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Right: Seamless Flow */}
                  <div className="bg-gradient-to-br from-[#d4222a]/10 to-transparent rounded-xl p-4 border border-[#d4222a]/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#d4222a]/20 flex items-center justify-center shrink-0">
                        <i className="fas fa-globe text-[#d4222a]"></i>
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-sm mb-1">Seamless Flow</h3>
                        <p className="text-white/60 text-sm leading-relaxed">
                          To have a seamless flow for global and local users
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SLIDE 3: Structure */}
            {currentSlide === 2 && (
              <div className="h-full flex flex-col animate-fadeIn">
                <div className="mb-2">
                  <span className="text-[#d4222a] text-xs uppercase tracking-[0.3em] font-bold">Slide 3 of 3</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-white mt-2">And Finally: The Structure</h2>
                </div>
                
                <p className="text-white/50 text-sm mb-2">
                  We will structure this across our web portfolio so the journey feels seamless regardless of points of entry.
                </p>
                
                {/* Interactive Flow Diagram */}
                <div className="flex-1 flex items-center justify-center relative">
                  {/* Dotted line from Social Content back to entry points */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="rgba(212,34,42,0.5)" />
                      </marker>
                    </defs>
                    {/* Curved dotted line from bottom right back up to top */}
                    <path 
                      d="M 85% 75% Q 95% 50% 85% 18%" 
                      fill="none" 
                      stroke="rgba(212,34,42,0.4)" 
                      strokeWidth="2" 
                      strokeDasharray="6,4"
                      markerEnd="url(#arrowhead)"
                    />
                  </svg>
                  
                  <div className="w-full max-w-5xl relative" style={{ zIndex: 1 }}>
                    
                    {/* Top Row: Entry Points */}
                    <div className="flex justify-center gap-8 mb-5">
                      <div className="text-center">
                        <div className="text-[9px] text-white/40 uppercase tracking-widest mb-2">Global Entry Points</div>
                        <div className="flex gap-2 flex-wrap justify-center">
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fas fa-globe mr-1.5 text-[#c5a059]"></i> Martini.com
                          </div>
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fas fa-envelope mr-1.5 text-[#c5a059]"></i> Email
                          </div>
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fas fa-bullhorn mr-1.5 text-[#c5a059]"></i> Digital Media
                          </div>
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fab fa-instagram mr-1.5 text-[#c5a059]"></i> Social
                          </div>
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fas fa-search mr-1.5 text-[#c5a059]"></i> Organic
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-[9px] text-white/40 uppercase tracking-widest mb-2">Local Entry Points</div>
                        <div className="flex gap-2 flex-wrap justify-center">
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fas fa-globe mr-1.5 text-[#d4222a]"></i> Local Sites
                          </div>
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fab fa-instagram mr-1.5 text-[#d4222a]"></i> Social
                          </div>
                          <div className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 text-[10px] text-white/70">
                            <i className="fas fa-bullhorn mr-1.5 text-[#d4222a]"></i> Local Media
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Arrows Down */}
                    <div className="flex justify-center gap-52 mb-4">
                      <i className="fas fa-arrow-down text-[#c5a059]/60"></i>
                      <i className="fas fa-arrow-down text-[#d4222a]/60"></i>
                    </div>
                    
                    {/* Middle Row: Main Hubs */}
                    <div className="flex justify-center gap-10 mb-4">
                      {/* Global Terrazza */}
                      <div className="relative">
                        <div className="px-6 py-4 bg-gradient-to-br from-[#c5a059]/20 to-[#c5a059]/5 rounded-xl border-2 border-[#c5a059]/50 text-center">
                          <div className="text-[10px] text-[#c5a059] uppercase tracking-widest font-bold mb-1">Global</div>
                          <div className="text-white font-serif text-lg">Terrazza MARTINI</div>
                        </div>
                        
                        {/* Arrow to Locales */}
                        <div className="absolute -right-5 top-1/2 -translate-y-1/2">
                          <i className="fas fa-arrow-right text-white/40"></i>
                        </div>
                      </div>
                      
                      {/* Locales */}
                      <div className="px-6 py-4 bg-gradient-to-br from-[#d4222a]/20 to-[#d4222a]/5 rounded-xl border-2 border-[#d4222a]/50">
                        <div className="text-[10px] text-[#d4222a] uppercase tracking-widest font-bold mb-2 text-center">Local Terrazza Sites</div>
                        <div className="flex flex-wrap gap-2 justify-center max-w-[280px]">
                          {locales.map((locale) => (
                            <span key={locale} className="px-2.5 py-1 bg-[#d4222a]/20 rounded text-[10px] text-white/80">
                              {locale}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Arrow Down from Locales */}
                    <div className="flex justify-center ml-44 mb-4">
                      <i className="fas fa-arrow-down text-[#d4222a]/60"></i>
                    </div>
                    
                    {/* Bottom Row: Outputs */}
                    <div className="flex justify-center gap-4">
                      <div className="px-4 py-3 bg-[#d4222a]/10 rounded-xl border border-[#d4222a]/30 text-center">
                        <i className="fas fa-ticket-alt text-[#d4222a] text-lg mb-2 block"></i>
                        <div className="text-[10px] text-white/70">Booking Partners</div>
                      </div>
                      <div className="px-4 py-3 bg-[#d4222a]/10 rounded-xl border border-[#d4222a]/30 text-center">
                        <i className="fas fa-store text-[#d4222a] text-lg mb-2 block"></i>
                        <div className="text-[10px] text-white/70">Partner Bars</div>
                      </div>
                      <div className="px-4 py-3 bg-[#d4222a]/10 rounded-xl border border-[#d4222a]/30 text-center relative">
                        <i className="fas fa-share-alt text-[#d4222a] text-lg mb-2 block"></i>
                        <div className="text-[10px] text-white/70">Social Content</div>
                        {/* Small indicator for feedback loop */}
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#d4222a] rounded-full flex items-center justify-center">
                          <i className="fas fa-redo text-[6px] text-white"></i>
                        </div>
                      </div>
                      <div className="px-4 py-3 bg-[#d4222a]/10 rounded-xl border border-[#d4222a]/30 text-center">
                        <i className="fas fa-map-marked-alt text-[#d4222a] text-lg mb-2 block"></i>
                        <div className="text-[10px] text-white/70">Google Maps</div>
                      </div>
                      <div className="px-4 py-3 bg-[#d4222a]/10 rounded-xl border border-[#d4222a]/30 text-center">
                        <i className="fab fa-spotify text-[#d4222a] text-lg mb-2 block"></i>
                        <div className="text-[10px] text-white/70">Spotify</div>
                      </div>
                    </div>
                    
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Navigation Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-4">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                currentSlide === 0 
                  ? 'text-white/20 cursor-not-allowed' 
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <i className="fas fa-arrow-left"></i>
              Previous
            </button>
            
            <div className="flex items-center gap-2">
              {[...Array(totalSlides)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentSlide ? 'bg-[#d4222a]' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
            
            {currentSlide < totalSlides - 1 ? (
              <button
                onClick={nextSlide}
                className="flex items-center gap-2 px-6 py-2 bg-[#d4222a] rounded-full text-xs font-bold uppercase tracking-widest text-white hover:brightness-110 transition-all"
              >
                Next
                <i className="fas fa-arrow-right"></i>
              </button>
            ) : (
              <button
                onClick={onEnter}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#d4222a] to-[#c5a059] rounded-full text-xs font-bold uppercase tracking-widest text-white hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,34,42,0.4)]"
              >
                Now Let's Get To The Site
                <i className="fas fa-arrow-right"></i>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Custom Animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

// ============================================
// HERO INTRO COMPONENT
// ============================================

const HeroIntro: React.FC<HeroIntroProps> = ({ onEnter }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showPresentation, setShowPresentation] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      onEnter();
    }, 1500);
  };

  return (
    <>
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
            
            <div className={`flex flex-col sm:flex-row gap-4 mt-16 transition-all duration-[2000ms] delay-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <button 
                onClick={handleEnter}
                className="group relative px-12 py-5 bg-white/95 text-black text-[10px] font-bold tracking-[0.4em] uppercase rounded-full overflow-hidden transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-2xl"
              >
                <span className="relative z-10">Enter Experience</span>
                <div className="absolute inset-0 bg-neutral-200 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
              </button>
              
              <button 
                onClick={() => setShowPresentation(true)}
                className="group relative px-12 py-5 bg-transparent border-2 border-white/40 text-white text-[10px] font-bold tracking-[0.4em] uppercase rounded-full overflow-hidden transition-all hover:border-white hover:bg-white/10 hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <i className="fas fa-layer-group"></i>
                  But First...
                </span>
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

      {/* Presentation Modal */}
      <PresentationModal 
        isOpen={showPresentation} 
        onClose={() => setShowPresentation(false)}
        onEnter={handleEnter}
      />
    </>
  );
};

export default HeroIntro;
