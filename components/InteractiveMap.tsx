
import React, { useState, useEffect } from 'react';
import { VENUES, MARTINI_RED, MARTINI_GOLD } from '../constants.tsx';
import { Venue, LocationType, GroundingChunk } from '../types.ts';
import { findNearbyVenues, generateVenueVisual } from '../services/geminiService.ts';

const InteractiveMap: React.FC = () => {
  // Default to Gdynia Festival (VENUES[3], id: '4')
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(VENUES[3]);
  const [nearbyRecommendations, setNearbyRecommendations] = useState<string>('');
  const [groundingLinks, setGroundingLinks] = useState<GroundingChunk[]>([]);
  const [loadingNearby, setLoadingNearby] = useState(false);

  // AI Visualizer State
  const [aiVisual, setAiVisual] = useState<string | null>(null);
  const [isGeneratingVisual, setIsGeneratingVisual] = useState(false);

  // Share States
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    setAiVisual(null);
  }, [selectedVenue]);

  // Convert lat/lng to percentage position on the map image
  // Calibrated for the specific map.jpg image with object-cover
  // The map shows Europe with approximate visible bounds
  const coordToPosition = (lat: number, lng: number) => {
    // These values are calibrated for the specific map image
    // Visible bounds approximately:
    // Lat: ~36 (bottom/Spain) to ~65 (top/Scandinavia)  
    // Lng: ~-12 (left/Portugal) to ~32 (right/Eastern Europe)
    
    const minLat = 36;
    const maxLat = 65;
    const minLng = -12;
    const maxLng = 32;
    
    // Calculate percentage positions
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;
    
    return { x, y };
  };

  // Manual position overrides for precise placement on this specific map
  const getVenuePosition = (venue: Venue) => {
    // Hardcoded positions calibrated for map.jpg with object-cover
    const positions: { [key: string]: { x: number; y: number } } = {
      '1': { x: 52, y: 80 },   // Milan, Italy - Po Valley
      '2': { x: 54, y: 88 },   // Pessione, Italy - near Turin
      '3': { x: 80, y: 52 },   // Warsaw, Poland - central Poland
      '4': { x: 73, y: 45 },   // Gdynia, Poland - Baltic coast
      '5': { x: 54, y: 58 },   // Berlin, Germany
      '6': { x: 26, y: 98 },   // Barcelona, Spain - NE coast
    };
    
    return positions[venue.id] || coordToPosition(venue.coordinates.lat, venue.coordinates.lng);
  };

  const handleMarkerClick = (venue: Venue) => {
    setSelectedVenue(venue);
  };

  const generateDigitalTwin = async () => {
    if (!selectedVenue) return;
    setIsGeneratingVisual(true);
    try {
      const visual = await generateVenueVisual(selectedVenue.name, selectedVenue.city);
      setAiVisual(visual);
    } catch (error) {
      console.error("Failed to generate digital twin", error);
    } finally {
      setIsGeneratingVisual(false);
    }
  };

  const handleVisitCountry = () => {
    if (selectedVenue) {
      if (selectedVenue.country === 'Poland') {
        // Navigate to Poland page using custom event and hash
        window.location.hash = '#/poland';
        // Dispatch custom event for App to listen to
        window.dispatchEvent(new CustomEvent('navigateToPoland'));
      } else {
        alert(`Coming soon: Visit the ${selectedVenue.country} page for local events and experiences!`);
      }
    }
  };

  const handleShare = async () => {
    if (!selectedVenue) return;

    const shareData = {
      title: `Join me at ${selectedVenue.name}`,
      text: `Experience the Digital Aperitivo at Terrazza Martini in ${selectedVenue.city}.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        setIsShareOpen(true);
      }
    } else {
      setIsShareOpen(true);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const getNearbyBars = async () => {
    setLoadingNearby(true);
    setNearbyRecommendations('');
    setGroundingLinks([]);
    try {
      const { text, links } = await findNearbyVenues(
        selectedVenue?.coordinates.lat || 45.4642, 
        selectedVenue?.coordinates.lng || 9.1900
      );
      setNearbyRecommendations(text);
      setGroundingLinks(links);
    } catch (e) {
      console.error(e);
      setNearbyRecommendations("Unable to fetch recommendations at this time.");
    } finally {
      setLoadingNearby(false);
    }
  };

  // Get marker style based on location type
  const getMarkerStyle = (type: LocationType, isSelected: boolean) => {
    const baseSize = isSelected ? 'w-5 h-5' : 'w-4 h-4';
    
    switch (type) {
      case LocationType.PERMANENT:
        return {
          className: `${baseSize} rounded-full bg-[#d4222a] border-2 border-[#c5a059] ${isSelected ? 'scale-125' : ''} transition-all duration-300`,
          glow: 'shadow-[0_0_15px_rgba(212,34,42,0.6)]',
          pulse: false
        };
      case LocationType.BRAND_EXPERIENCE:
        return {
          className: `${baseSize} rounded-full bg-white border-2 border-[#d4222a] ${isSelected ? 'scale-125' : ''} transition-all duration-300`,
          glow: 'shadow-[0_0_10px_rgba(255,255,255,0.4)]',
          pulse: false
        };
      case LocationType.FESTIVAL:
        return {
          className: `${baseSize} rounded-full bg-[#d4222a] ${isSelected ? 'scale-125' : ''} transition-all duration-300`,
          glow: 'shadow-[0_0_20px_rgba(212,34,42,0.8)]',
          pulse: true
        };
      case LocationType.POP_UP:
        return {
          className: `${isSelected ? 'w-4 h-4' : 'w-3 h-3'} rounded-full bg-[#d4222a] ${isSelected ? 'scale-125' : ''} transition-all duration-300`,
          glow: 'shadow-[0_0_10px_rgba(212,34,42,0.5)]',
          pulse: false
        };
      default:
        return {
          className: `${baseSize} rounded-full bg-red-500`,
          glow: '',
          pulse: false
        };
    }
  };

  return (
    <section id="map-section" className="min-h-screen flex flex-col md:flex-row bg-[#111] relative">
      {/* Share Modal */}
      {isShareOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in" onClick={() => setIsShareOpen(false)} />
          <div className="relative w-full max-w-sm bg-neutral-900 border border-white/10 rounded-3xl p-8 shadow-2xl animate-scale-up">
            <h3 className="text-2xl font-serif text-center mb-8 text-white">Spread the Spirit</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Join me at ${selectedVenue?.name} for the Digital Aperitivo experience!`)}&url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group">
                <i className="fab fa-x-twitter text-2xl text-white group-hover:scale-110 transition-transform"></i>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Twitter</span>
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group">
                <i className="fab fa-facebook text-2xl text-[#1877F2] group-hover:scale-110 transition-transform"></i>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Facebook</span>
              </a>
              <a href={`https://wa.me/?text=${encodeURIComponent(`Join me at ${selectedVenue?.name} for the Digital Aperitivo experience! ${window.location.href}`)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group">
                <i className="fab fa-whatsapp text-2xl text-[#25D366] group-hover:scale-110 transition-transform"></i>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">WhatsApp</span>
              </a>
              <button onClick={copyToClipboard} className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all group">
                <i className={`fas ${copySuccess ? 'fa-check text-green-500' : 'fa-link text-white'} text-2xl group-hover:scale-110 transition-transform`}></i>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{copySuccess ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
            <button onClick={() => setIsShareOpen(false)} className="w-full py-4 border border-white/10 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-white/5 transition-all">Cancel</button>
          </div>
        </div>
      )}

      {/* Map Content - Using uploaded map image */}
      <div className="relative flex-1 bg-[#111] overflow-hidden min-h-[50vh] md:min-h-screen">
        {/* Map Image Container - fills entire area */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {/* The Map Image - covers full container */}
            <img 
              src="./components/map.jpg" 
              alt="Europe Map" 
              className="w-full h-full object-cover"
            />
            
            {/* Hotspots Layer */}
            <div className="absolute inset-0">
              {VENUES.map((venue) => {
                const { x, y } = getVenuePosition(venue);
                const isSelected = selectedVenue?.id === venue.id;
                const markerStyle = getMarkerStyle(venue.type, isSelected);
                
                return (
                  <div 
                    key={venue.id} 
                    onClick={() => handleMarkerClick(venue)} 
                    className="absolute cursor-pointer group z-10 transform -translate-x-1/2 -translate-y-1/2"
                    style={{ 
                      left: `${x}%`, 
                      top: `${y}%`
                    }}
                  >
                    {/* Outer pulse ring for selected - not for Festival type which has its own pulse */}
                    {isSelected && venue.type !== LocationType.FESTIVAL && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full border-2 border-[#c5a059] animate-ping opacity-30"></div>
                      </div>
                    )}
                    
                    {/* Pulse animation for Festival type - bigger when selected */}
                    {venue.type === LocationType.FESTIVAL && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className={`${isSelected ? 'w-10 h-10' : 'w-6 h-6'} rounded-full bg-[#d4222a] animate-pulse ${isSelected ? 'opacity-60' : 'opacity-40'}`}></div>
                      </div>
                    )}
                    
                    {/* Main marker */}
                    <div className={`${markerStyle.className} ${markerStyle.glow} relative z-10 hover:scale-125`}>
                      {/* Inner dot for permanent locations */}
                      {venue.type === LocationType.PERMANENT && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                        </div>
                      )}
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 whitespace-nowrap bg-black/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs text-white z-50 pointer-events-none transition-opacity border border-white/10">
                      {venue.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md p-4 rounded-xl border border-white/10 z-20">
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold mb-3">Location Types</p>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-[#d4222a] border-2 border-[#c5a059] shadow-[0_0_10px_rgba(212,34,42,0.5)]"></div>
              <span className="text-[10px] text-white/60">Permanent</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-white border-2 border-[#d4222a]"></div>
              <span className="text-[10px] text-white/60">Brand Experience</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-[#d4222a] animate-pulse shadow-[0_0_15px_rgba(212,34,42,0.8)]"></div>
              <span className="text-[10px] text-white/60">Festival</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#d4222a]"></div>
              <span className="text-[10px] text-white/60">Pop-up</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Content */}
      <div className="w-full md:w-[400px] bg-black border-l border-white/10 overflow-y-auto flex flex-col">
        {selectedVenue ? (
          <div className="p-8">
            <div className="relative h-64 rounded-xl overflow-hidden mb-6 group bg-neutral-800">
              <img src={aiVisual || selectedVenue.image} alt={selectedVenue.name} className={`w-full h-full object-cover transition-all duration-700 ${isGeneratingVisual ? 'opacity-40 blur-sm scale-110' : 'opacity-100 scale-100'}`} />
              
              <div className="absolute top-4 left-4">
                <span className="bg-[#d4222a] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white">
                  {selectedVenue.type.replace('_', ' ')}
                </span>
              </div>

              {/* AI Overlay Trigger */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                <button 
                  onClick={generateDigitalTwin}
                  disabled={isGeneratingVisual}
                  className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white/40 transition-all flex items-center gap-2"
                >
                  <i className={`fas ${isGeneratingVisual ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
                  {aiVisual ? 'Regenerate Digital Twin' : 'Generate Digital Twin'}
                </button>
                <p className="mt-3 text-[8px] text-white/60 uppercase tracking-widest">Powered by Gemini 2.5 Flash</p>
              </div>

              {isGeneratingVisual && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-10 h-10 border-2 border-[#c5a059] border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-[10px] text-[#c5a059] font-bold uppercase tracking-[0.3em]">Creating 2026 Vision</span>
                </div>
              )}
            </div>
            
            <h3 className="text-3xl font-serif mb-2 text-white">{selectedVenue.name}</h3>
            <p className="text-[#c5a059] text-sm mb-4 uppercase tracking-widest font-bold">{selectedVenue.city}, {selectedVenue.country}</p>
            <p className="text-white/60 text-sm leading-relaxed mb-8">{selectedVenue.description}</p>
            
            <div className="flex flex-col gap-3">
              <button onClick={handleVisitCountry} className="w-full py-4 bg-[#d4222a] text-white text-xs font-bold uppercase tracking-[0.2em] rounded-lg hover:brightness-110 transition-all active:scale-95 flex items-center justify-center gap-2">
                <i className="fas fa-globe-europe"></i>
                Visit {selectedVenue.country}
              </button>
              <div className="flex gap-2">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${selectedVenue.coordinates.lat},${selectedVenue.coordinates.lng}`} target="_blank" rel="noopener noreferrer" className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center">
                  <i className="fas fa-map-marker-alt mr-2"></i> Directions
                </a>
                <button onClick={handleShare} className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-all active:scale-95"><i className="fas fa-share-alt mr-2"></i> Share</button>
              </div>
            </div>

            <hr className="my-8 border-white/5" />

            <div className="mt-8">
              <h4 className="text-lg font-serif mb-4 text-white">Aperitivo Path Suggestions</h4>
              <button onClick={getNearbyBars} disabled={loadingNearby} className="text-xs text-[#c5a059] border-b border-[#c5a059] pb-1 hover:text-[#e5c079] transition-colors disabled:opacity-50">
                {loadingNearby ? 'Scanning Maps...' : 'Find sophisticated bars nearby'}
              </button>
              
              {nearbyRecommendations && (
                <div className="mt-4 p-4 bg-white/5 rounded-lg text-xs text-white/80 leading-relaxed italic border border-[#c5a059]/30 animate-fade-in flex flex-col gap-4">
                  <div><i className="fas fa-magic text-[#c5a059] mr-2"></i>{nearbyRecommendations}</div>
                  {groundingLinks.length > 0 && (
                    <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
                      <p className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold">Explore on Maps:</p>
                      {groundingLinks.map((chunk, idx) => chunk.maps && (
                        <a key={idx} href={chunk.maps.uri} target="_blank" rel="noopener noreferrer" className="text-[#c5a059] hover:underline flex items-center gap-2"><i className="fas fa-external-link-alt text-[8px]"></i>{chunk.maps.title}</a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12">
            <i className="fas fa-map-marked-alt text-4xl text-white/10 mb-6"></i>
            <p className="text-white/40">Select a location on the map to explore the experience.</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scale-up { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
        .animate-scale-up { animation: scale-up 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
      `}</style>
    </section>
  );
};

export default InteractiveMap;
