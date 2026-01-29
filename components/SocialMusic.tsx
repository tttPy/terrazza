
import React from 'react';

// Country data for Instagram images
const instagramImages = [
  { id: 1, country: 'France', flag: '🇫🇷', seed: 'paris' },
  { id: 2, country: 'Germany', flag: '🇩🇪', seed: 'berlin' },
  { id: 3, country: 'Spain', flag: '🇪🇸', seed: 'barcelona' },
  { id: 4, country: 'Poland', flag: '🇵🇱', seed: 'warsaw' },
  { id: 5, country: 'France', flag: '🇫🇷', seed: 'lyon' },
  { id: 6, country: 'Germany', flag: '🇩🇪', seed: 'munich' },
];

const SocialMusic: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Music - Spotify Embed with Martini styling */}
          <div className="lg:col-span-1">
            <span className="text-[#c5a059] uppercase tracking-[0.3em] text-sm font-bold mb-4 block">Soundscape</span>
            <h3 className="text-3xl font-serif mb-6 text-white">Martini Social Club</h3>
            
            {/* Martini-styled container for Spotify */}
            <div className="relative rounded-2xl overflow-hidden">
              {/* Red accent top bar */}
              <div className="h-1 bg-gradient-to-r from-[#d4222a] via-[#c5a059] to-[#d4222a]"></div>
              
              {/* Spotify embed with red border glow */}
              <div className="bg-neutral-900 p-1 border border-[#d4222a]/30 shadow-[0_0_30px_rgba(212,34,42,0.2)]">
                <iframe 
                  title="Martini Social Club Playlist"
                  style={{ borderRadius: '8px' }}
                  src="https://open.spotify.com/embed/playlist/4DcYUVHNedKVi2YJjX7cbM?utm_source=generator&theme=0"
                  width="100%" 
                  height="352" 
                  frameBorder="0" 
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy"
                />
              </div>
              
              {/* Red accent bottom bar */}
              <div className="h-1 bg-gradient-to-r from-[#d4222a] via-[#c5a059] to-[#d4222a]"></div>
            </div>
            
            <p className="mt-4 text-[10px] text-white/30 uppercase tracking-widest text-center">
              <i className="fas fa-cocktail text-[#d4222a] mr-2"></i>
              Curated by Terrazza Martini
            </p>
          </div>

          {/* Social Feed */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-[#d4222a] uppercase tracking-[0.3em] text-sm font-bold block mb-4">Community</span>
                <h3 className="text-3xl font-serif text-white">#TerrazzaMartini</h3>
              </div>
              <button className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                Follow @Martini
              </button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {instagramImages.map((item) => (
                <div key={item.id} className="aspect-square rounded-xl overflow-hidden group relative cursor-pointer shadow-lg">
                  <img 
                    src={`https://picsum.photos/seed/${item.seed}/400/400`} 
                    alt={`Social UGC from ${item.country}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Country Label - Always visible */}
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                      <span className="text-sm">{item.flag}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white">{item.country}</span>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-end p-4">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex items-center gap-1 text-white/80">
                        <i className="fas fa-heart text-[#d4222a]"></i>
                        <span className="text-xs">{Math.floor(Math.random() * 500) + 100}</span>
                      </div>
                      <div className="flex items-center gap-1 text-white/80">
                        <i className="fas fa-comment"></i>
                        <span className="text-xs">{Math.floor(Math.random() * 50) + 10}</span>
                      </div>
                    </div>
                    <i className="fab fa-instagram text-2xl text-white"></i>
                  </div>
                </div>
              ))}
            </div>
            
            {/* View More CTA */}
            <div className="mt-8 text-center">
              <a 
                href="https://instagram.com/martini" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
              >
                <i className="fab fa-instagram"></i>
                View More on Instagram
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialMusic;
