
import React, { useState } from 'react';

const cards = [
  {
    id: 'atmosphere',
    title: 'The Atmosphere',
    subtitle: 'Where Italian Elegance Meets European Glamour',
    shortDesc: 'Bespoke design meets Italian sophistication in the most exclusive European settings.',
    longDesc: 'Step into a world where every detail has been carefully curated to transport you to the heart of Italian aperitivo culture. From our flagship Terrazza in Milan overlooking the Duomo, to intimate pop-ups in Warsaw and Berlin, each space embodies the perfect blend of contemporary design and timeless elegance. The golden hour light, the carefully selected furnishings, the panoramic views—every element combines to create moments worth savouring.',
    image: './components/image1.png',
    cta: [
      { label: 'Explore Locations', action: 'locations', icon: 'fa-map-marker-alt' },
      { label: 'Virtual Tour', action: 'tour', icon: 'fa-vr-cardboard' }
    ],
    stats: [
      { value: '6', label: 'European Cities' },
      { value: '1958', label: 'Est. Milan' },
      { value: '∞', label: 'Moments Created' }
    ]
  },
  {
    id: 'drinks',
    title: 'The Drinks',
    subtitle: 'Crafted to Perfection Since 1863',
    shortDesc: 'Perfectly balanced MARTINI Spritz recipes, crafted with precision and passion.',
    longDesc: 'Every MARTINI cocktail tells a story of heritage, craftsmanship, and the pursuit of the perfect serve. Our master blenders have spent over 160 years perfecting the art of vermouth, using a secret blend of botanicals sourced from the finest regions. Whether you prefer the bitter-sweet complexity of a Fiero & Tonic or the refreshing elegance of a Bianco Spritz, each sip is an invitation to slow down and embrace la dolce vita.',
    image: './components/image2.png',
    cta: [
      { label: 'View Recipes', action: 'recipes', icon: 'fa-cocktail' },
      { label: 'Find Your Serve', action: 'quiz', icon: 'fa-magic' }
    ],
    stats: [
      { value: '160+', label: 'Years of Craft' },
      { value: '40+', label: 'Botanicals' },
      { value: '3', label: 'Perfect Serves' }
    ]
  },
  {
    id: 'music',
    title: 'The Music',
    subtitle: 'The Sound of Golden Hour',
    shortDesc: 'Curated soundscapes from the Martini Social Club to elevate your golden hour.',
    longDesc: 'Music is the invisible thread that ties together every Terrazza experience. Our Martini Social Club playlists are carefully curated to capture the essence of the aperitivo moment—that magical transition from day to evening when the light turns golden and possibilities feel endless. From laid-back Italian house to sophisticated jazz-infused electronica, let our soundscapes transport you to a rooftop terrace overlooking the Mediterranean.',
    image: './components/image3.png',
    cta: [
      { label: 'Listen on Spotify', action: 'spotify', icon: 'fa-spotify', fab: true },
      { label: 'Explore Playlists', action: 'playlists', icon: 'fa-headphones' }
    ],
    stats: [
      { value: '50+', label: 'Curated Hours' },
      { value: '12', label: 'Mood Playlists' },
      { value: '1M+', label: 'Listeners' }
    ]
  }
];

const ExperienceSection: React.FC = () => {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const handleCardClick = (cardId: string) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  const handleCTA = (action: string) => {
    switch (action) {
      case 'locations':
        document.getElementById('map-section')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'recipes':
        // Scroll to recipes section
        document.querySelector('[class*="At Home"]')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'spotify':
        window.open('https://open.spotify.com/playlist/4DcYUVHNedKVi2YJjX7cbM', '_blank');
        break;
      case 'tour':
        alert('Virtual Tour coming soon!');
        break;
      case 'quiz':
        alert('Find Your Perfect Serve quiz coming soon!');
        break;
      case 'playlists':
        // Scroll to music section
        document.querySelector('[class*="Soundscape"]')?.scrollIntoView({ behavior: 'smooth' });
        break;
      default:
        break;
    }
  };

  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#c5a059] uppercase tracking-[0.3em] text-sm font-bold">Discover</span>
          <h2 className="text-4xl md:text-6xl font-serif mt-2 text-white">What is Terrazza Martini?</h2>
        </div>
        
        <div className="relative">
          {/* Cards Container */}
          <div className={`flex flex-col md:flex-row gap-6 transition-all duration-700 ease-out`}>
            {cards.map((card) => {
              const isExpanded = expandedCard === card.id;
              const isHidden = expandedCard && !isExpanded;
              
              if (isHidden) return null; // Don't render hidden cards
              
              return (
                <div
                  key={card.id}
                  onClick={() => !isExpanded && handleCardClick(card.id)}
                  className={`
                    group relative overflow-hidden rounded-2xl cursor-pointer
                    transition-all duration-700 ease-out
                    ${isExpanded ? 'w-full min-h-[500px] md:min-h-[550px]' : 'flex-1 aspect-[3/4]'}
                  `}
                >
                  {/* Background Image */}
                  <img 
                    src={card.image} 
                    alt={card.title}
                    className={`
                      absolute inset-0 w-full h-full object-cover transition-all duration-700
                      ${isExpanded ? 'scale-100' : 'group-hover:scale-110'}
                    `}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className={`
                    absolute inset-0 transition-all duration-500
                    ${isExpanded 
                      ? 'bg-gradient-to-r from-black via-black/90 to-transparent' 
                      : 'bg-gradient-to-t from-black via-black/30 to-transparent opacity-80'
                    }
                  `} />
                  
                  {/* Collapsed State Content */}
                  {!isExpanded && (
                    <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <h3 className="text-2xl font-serif mb-2 text-white">{card.title}</h3>
                      <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity max-w-xs">
                        {card.shortDesc}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-[#c5a059] text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Explore</span>
                        <i className="fas fa-arrow-right text-[10px]"></i>
                      </div>
                    </div>
                  )}
                  
                  {/* Expanded State Content */}
                  {isExpanded && (
                    <div className="absolute inset-0 flex flex-col md:flex-row">
                      {/* Content Side */}
                      <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
                        {/* Close Button */}
                        <button 
                          onClick={(e) => { e.stopPropagation(); setExpandedCard(null); }}
                          className="absolute top-4 left-4 md:top-8 md:left-8 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                        
                        {/* Title */}
                        <div className="mt-12 md:mt-0">
                          <span className="text-[#d4222a] uppercase tracking-[0.3em] text-xs font-bold">{card.id}</span>
                          <h3 className="text-3xl md:text-5xl font-serif mt-2 text-white">{card.title}</h3>
                          <p className="text-[#c5a059] text-lg font-serif mt-2 italic">{card.subtitle}</p>
                        </div>
                        
                        {/* Description */}
                        <p className="text-white/70 text-sm md:text-base leading-relaxed mt-6 max-w-lg">
                          {card.longDesc}
                        </p>
                        
                        {/* Stats */}
                        <div className="flex gap-8 mt-8">
                          {card.stats.map((stat, idx) => (
                            <div key={idx} className="text-center">
                              <div className="text-2xl md:text-3xl font-serif text-[#c5a059]">{stat.value}</div>
                              <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">{stat.label}</div>
                            </div>
                          ))}
                        </div>
                        
                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4 mt-8">
                          {card.cta.map((cta, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => { e.stopPropagation(); handleCTA(cta.action); }}
                              className={`
                                px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest
                                transition-all active:scale-95
                                ${idx === 0 
                                  ? 'bg-[#d4222a] text-white hover:bg-red-700' 
                                  : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                                }
                              `}
                            >
                              <i className={`${cta.fab ? 'fab' : 'fas'} ${cta.icon} mr-2`}></i>
                              {cta.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Image Side - visible on larger screens */}
                      <div className="hidden md:block w-1/2 relative">
                        {/* Decorative elements */}
                        <div className="absolute top-1/2 left-0 w-px h-32 bg-gradient-to-b from-transparent via-[#c5a059] to-transparent -translate-y-1/2"></div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Back hint when expanded */}
          {expandedCard && (
            <div className="text-center mt-8 animate-fade-in">
              <button 
                onClick={() => setExpandedCard(null)}
                className="text-white/40 hover:text-white text-xs uppercase tracking-widest transition-colors"
              >
                <i className="fas fa-th-large mr-2"></i>
                View All Cards
              </button>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;
