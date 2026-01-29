
import React from 'react';

const cards = [
  {
    title: 'The Atmosphere',
    description: 'Bespoke design meets Italian sophistication in the most exclusive European settings.',
    image: 'https://picsum.photos/seed/vibes/600/800'
  },
  {
    title: 'The Drinks',
    description: 'Perfectly balanced MARTINI Spritz recipes, crafted with precision and passion.',
    image: 'https://picsum.photos/seed/spritz/600/800'
  },
  {
    title: 'The Music',
    description: 'Curated soundscapes from the Martini Social Club to elevate your golden hour.',
    image: 'https://picsum.photos/seed/music/600/800'
  }
];

const ExperienceSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#c5a059] uppercase tracking-[0.3em] text-sm font-bold">Discover</span>
          <h2 className="text-4xl md:text-6xl font-serif mt-2">What is Terrazza Martini?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer">
              <img 
                src={card.image} 
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <h3 className="text-2xl font-serif mb-2">{card.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
