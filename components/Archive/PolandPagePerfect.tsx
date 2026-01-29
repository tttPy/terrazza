import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { setOpenAIKey, hasOpenAIKey, clearOpenAIKey, getOpenAIKey } from '../services/openaiService.ts';

// ============================================
// TRANSLATIONS
// ============================================

type Language = 'en' | 'pl';

const translations = {
  en: {
    // Hero
    festivalExperience: 'Festival Experience',
    heroTitle: "Open'er Festival",
    heroSubtitle: 'Gdynia',
    heroDescription: "Experience the ultimate aperitivo moment at Poland's premier music festival. Where Baltic breezes meet Italian elegance.",
    bookTickets: 'Book Tickets',
    findYourSpritz: 'Find Your Spritz',
    
    // Map
    shareThisSpot: 'Share This Spot',
    locationTypes: 'Location Types',
    martiniBar: 'MARTINI Bar',
    bar: 'Bar',
    rsvpNow: 'RSVP Now',
    directions: 'Directions',
    share: 'Share',
    selectBarOnMap: 'Select a bar on the map',
    cancel: 'Cancel',
    
    // Social
    soundscape: 'Soundscape',
    gdyniaBeats: 'Gdynia Beats',
    openerVibes: "Open'er Festival Vibes",
    community: 'Community',
    followMartiniPoland: 'Follow @MartiniPoland',
    viewMoreInstagram: 'View More on Instagram',
    
    // Instagram locations
    nightBar: 'Night Bar',
    terrazzaBeach: 'Terrazza Beach',
    rooftopSunset: 'Rooftop Sunset',
    vipLounge: 'VIP Lounge',
    festivalStage: 'Festival Stage',
    pierView: 'Pier View',
    
    // Cocktails
    polishEditions: 'Polish Editions',
    localSignatures: 'Local Signatures',
    cocktailsDescription: 'Exclusive recipes crafted for the Polish palate, blending Italian tradition with Baltic inspiration.',
    watchMethod: 'Watch Method',
    
    // Cocktail ingredients
    polishTonic: 'Polish Tonic',
    freshOrangeSlice: 'Fresh Orange Slice',
    juniperBerries: 'Juniper Berries',
    splashOfSoda: 'Splash of Soda',
    appleSliceMint: 'Apple Slice & Mint',
    
    // AI Lab
    aperitivoAiLab: 'Aperitivo AI Lab',
    dareToBeGdynia: 'Dare To Be Gdynia',
    aiLabDescription: "Answer a few questions about your personality and we'll create a unique MARTINI cocktail just for you.",
    enterApiKey: 'Enter OpenAI API Key',
    set: 'Set',
    getKeyAt: 'Get your key at',
    keySavedLocally: 'Key is saved locally',
    openaiReady: 'OpenAI Ready',
    change: 'change',
    clear: 'clear',
    
    // Quiz
    quizQuestion1: "What's your ideal evening vibe?",
    quizOption1a: 'High energy, dancing till dawn',
    quizOption1b: 'Chilled sunset conversations',
    quizOption1c: 'Elegant and refined',
    quizOption1d: 'Something unexpected',
    
    quizQuestion2: 'Which flavor profile calls to you?',
    quizOption2a: 'Bold & Bitter',
    quizOption2b: 'Sweet & Smooth',
    quizOption2c: 'Fresh & Citrusy',
    quizOption2d: 'Herbal & Complex',
    
    quizQuestion3: 'What spirit speaks to your soul?',
    quizOption3a: 'Bold & Fearless',
    quizOption3b: 'Timeless Classic',
    quizOption3c: 'Playful & Fun',
    quizOption3d: 'Dark & Mysterious',
    
    back: 'Back',
    dareToBe: 'Dare To Be',
    creatingCocktail: 'Creating Your Cocktail...',
    answerAllQuestions: 'Please answer all questions first!',
    
    // Result
    yourPersonalizedCocktail: 'Your Personalized Cocktail',
    madeWith: 'Made with',
    generatedWith: 'Generated with',
    ingredients: 'Ingredients',
    saveCocktailCard: 'Save Cocktail Card',
    tryAgain: 'Try Again',
    scanForRecipe: 'SCAN FOR',
    recipe: 'RECIPE',
    
    // Footer
    backToGlobal: 'Back to Global Experience',
    
    // Bar areas
    oldTown: 'Old Town',
    festivalGrounds: 'Festival Grounds',
    mainSquare: 'Main Square',
    pierDistrict: 'Pier District',
    piotrkowskaStreet: 'Piotrkowska Street',
    marketSquare: 'Market Square',
    staryBrowar: 'Stary Browar',
    longMarket: 'Long Market',
    nikiszowiec: 'Nikiszowiec',
    krupowkiStreet: 'Krupówki Street',
    castleDistrict: 'Castle District',
    
    // Bar descriptions
    barDesc1: "Modern urban vibes meets classic Italian refreshment in the heart of Warsaw's creative district.",
    barDesc2: "Catch the MARTINI Spritz beat at Poland's premier music festival with exclusive VIP terrace access.",
    barDesc3: 'Rooftop elegance overlooking the historic Rynek with panoramic views of Wawel Castle.',
    barDesc4: 'Seaside aperitivo moments on the famous Sopot Pier, where the Baltic meets Italian style.',
    barDesc5: "Industrial chic meets aperitivo culture in Poland's creative capital.",
    barDesc6: 'Baroque beauty meets contemporary cocktail craft in the Venice of the North.',
    barDesc7: 'Where historic brewing heritage meets modern aperitivo excellence.',
    barDesc8: 'Maritime elegance in a restored merchant house overlooking the Motława River.',
    barDesc9: "Post-industrial cool in the heart of Silesia's cultural renaissance.",
    barDesc10: 'Mountain air meets Italian flair at the gateway to the Tatras.',
    barDesc11: "Renaissance charm meets contemporary cocktails in eastern Poland's hidden gem.",
    barDesc12: 'Medieval atmosphere, modern mixology in the birthplace of Copernicus.',
  },
  pl: {
    // Hero
    festivalExperience: 'Doświadczenie Festiwalowe',
    heroTitle: "Open'er Festival",
    heroSubtitle: 'Gdynia',
    heroDescription: 'Przeżyj wyjątkowy moment aperitivo na najważniejszym polskim festiwalu muzycznym. Gdzie bałtycka bryza spotyka włoską elegancję.',
    bookTickets: 'Kup Bilety',
    findYourSpritz: 'Znajdź Swojego Spritza',
    
    // Map
    shareThisSpot: 'Udostępnij To Miejsce',
    locationTypes: 'Rodzaje Lokalizacji',
    martiniBar: 'Bar MARTINI',
    bar: 'Bar',
    rsvpNow: 'Zarezerwuj',
    directions: 'Wskazówki',
    share: 'Udostępnij',
    selectBarOnMap: 'Wybierz bar na mapie',
    cancel: 'Anuluj',
    
    // Social
    soundscape: 'Muzyka',
    gdyniaBeats: 'Rytmy Gdyni',
    openerVibes: "Klimat Open'er Festival",
    community: 'Społeczność',
    followMartiniPoland: 'Obserwuj @MartiniPoland',
    viewMoreInstagram: 'Zobacz Więcej na Instagramie',
    
    // Instagram locations
    nightBar: 'Nocny Bar',
    terrazzaBeach: 'Terrazza Plaża',
    rooftopSunset: 'Zachód na Dachu',
    vipLounge: 'Strefa VIP',
    festivalStage: 'Scena Festiwalowa',
    pierView: 'Widok z Molo',
    
    // Cocktails
    polishEditions: 'Polskie Edycje',
    localSignatures: 'Lokalne Specjały',
    cocktailsDescription: 'Wyjątkowe przepisy stworzone dla polskiego podniebienia, łączące włoską tradycję z bałtycką inspiracją.',
    watchMethod: 'Zobacz Przepis',
    
    // Cocktail ingredients
    polishTonic: 'Polski Tonik',
    freshOrangeSlice: 'Świeży Plasterek Pomarańczy',
    juniperBerries: 'Jagody Jałowca',
    splashOfSoda: 'Odrobina Wody Gazowanej',
    appleSliceMint: 'Plasterek Jabłka i Mięta',
    
    // AI Lab
    aperitivoAiLab: 'Laboratorium AI Aperitivo',
    dareToBeGdynia: 'Odważ Się Być Gdynią',
    aiLabDescription: 'Odpowiedz na kilka pytań o swojej osobowości, a stworzymy dla Ciebie wyjątkowy koktajl MARTINI.',
    enterApiKey: 'Wprowadź Klucz API OpenAI',
    set: 'Ustaw',
    getKeyAt: 'Pobierz klucz na',
    keySavedLocally: 'Klucz zapisany lokalnie',
    openaiReady: 'OpenAI Gotowe',
    change: 'zmień',
    clear: 'wyczyść',
    
    // Quiz
    quizQuestion1: 'Jaki jest Twój idealny wieczorny klimat?',
    quizOption1a: 'Wysoka energia, taniec do rana',
    quizOption1b: 'Spokojne rozmowy przy zachodzie słońca',
    quizOption1c: 'Elegancko i wyrafinowanie',
    quizOption1d: 'Coś nieoczekiwanego',
    
    quizQuestion2: 'Który profil smakowy do Ciebie przemawia?',
    quizOption2a: 'Wyrazisty i Gorzki',
    quizOption2b: 'Słodki i Łagodny',
    quizOption2c: 'Świeży i Cytrusowy',
    quizOption2d: 'Ziołowy i Złożony',
    
    quizQuestion3: 'Jaki duch przemawia do Twojej duszy?',
    quizOption3a: 'Odważny i Nieustraszony',
    quizOption3b: 'Ponadczasowa Klasyka',
    quizOption3c: 'Zabawny i Wesoły',
    quizOption3d: 'Mroczny i Tajemniczy',
    
    back: 'Wstecz',
    dareToBe: 'Odważ Się',
    creatingCocktail: 'Tworzymy Twój Koktajl...',
    answerAllQuestions: 'Proszę najpierw odpowiedzieć na wszystkie pytania!',
    
    // Result
    yourPersonalizedCocktail: 'Twój Spersonalizowany Koktajl',
    madeWith: 'Wykonany z',
    generatedWith: 'Wygenerowano przez',
    ingredients: 'Składniki',
    saveCocktailCard: 'Zapisz Kartę Koktajlu',
    tryAgain: 'Spróbuj Ponownie',
    scanForRecipe: 'ZESKANUJ',
    recipe: 'PRZEPIS',
    
    // Footer
    backToGlobal: 'Powrót do Globalnego Doświadczenia',
    
    // Bar areas
    oldTown: 'Stare Miasto',
    festivalGrounds: 'Teren Festiwalu',
    mainSquare: 'Rynek Główny',
    pierDistrict: 'Dzielnica Molo',
    piotrkowskaStreet: 'Ulica Piotrkowska',
    marketSquare: 'Rynek',
    staryBrowar: 'Stary Browar',
    longMarket: 'Długi Targ',
    nikiszowiec: 'Nikiszowiec',
    krupowkiStreet: 'Ulica Krupówki',
    castleDistrict: 'Dzielnica Zamkowa',
    
    // Bar descriptions
    barDesc1: 'Nowoczesny miejski klimat spotyka klasyczne włoskie orzeźwienie w sercu kreatywnej dzielnicy Warszawy.',
    barDesc2: 'Złap rytm MARTINI Spritz na najważniejszym polskim festiwalu muzycznym z ekskluzywnym dostępem do tarasu VIP.',
    barDesc3: 'Elegancja na dachu z widokiem na historyczny Rynek i panoramę Wawelu.',
    barDesc4: 'Nadmorskie chwile aperitivo na słynnym molo w Sopocie, gdzie Bałtyk spotyka włoski styl.',
    barDesc5: 'Industrialny szyk spotyka kulturę aperitivo w kreatywnej stolicy Polski.',
    barDesc6: 'Barokowe piękno spotyka współczesne rzemiosło koktajlowe w Wenecji Północy.',
    barDesc7: 'Gdzie historyczne dziedzictwo browarnicze spotyka nowoczesną doskonałość aperitivo.',
    barDesc8: 'Morska elegancja w odrestaurowanej kamienicy kupieckiej z widokiem na Motławę.',
    barDesc9: 'Postindustrialny luz w sercu śląskiego odrodzenia kulturalnego.',
    barDesc10: 'Górskie powietrze spotyka włoski szyk u wrót Tatr.',
    barDesc11: 'Renesansowy urok spotyka współczesne koktajle w ukrytym klejnocie wschodniej Polski.',
    barDesc12: 'Średniowieczna atmosfera, nowoczesna miksologia w rodzinnym mieście Kopernika.',
  }
};

// Language Context
const LanguageContext = createContext<{
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key
});

const useLanguage = () => useContext(LanguageContext);

// ============================================
// TYPES & DATA
// ============================================

interface BarLocation {
  id: string;
  name: string;
  areaKey: string;
  descKey: string;
  image: string;
  coordinates: { lat: number; lng: number };
  position: { x: number; y: number };
}

const BAR_LOCATIONS: BarLocation[] = [
  { id: '1', name: 'Terrazza Pop-up Warsaw', areaKey: 'oldTown', descKey: 'barDesc1', image: './components/bar_1.png', coordinates: { lat: 52.2297, lng: 21.0122 }, position: { x: 52, y: 48 } },
  { id: '2', name: "Open'er Festival Gdynia", areaKey: 'festivalGrounds', descKey: 'barDesc2', image: './components/bar_2.png', coordinates: { lat: 54.5189, lng: 18.5305 }, position: { x: 35, y: 18 } },
  { id: '3', name: 'Skybar Kraków', areaKey: 'mainSquare', descKey: 'barDesc3', image: './components/bar_3.png', coordinates: { lat: 50.0614, lng: 19.9366 }, position: { x: 48, y: 72 } },
  { id: '4', name: 'Baltic Breeze Sopot', areaKey: 'pierDistrict', descKey: 'barDesc4', image: './components/bar_4.png', coordinates: { lat: 54.4418, lng: 18.5601 }, position: { x: 33, y: 20 } },
  { id: '5', name: 'Neon Bar Łódź', areaKey: 'piotrkowskaStreet', descKey: 'barDesc5', image: './components/bar_5.png', coordinates: { lat: 51.7592, lng: 19.4560 }, position: { x: 45, y: 55 } },
  { id: '6', name: 'Wrocław Wine & Spritz', areaKey: 'marketSquare', descKey: 'barDesc6', image: './components/bar_6.png', coordinates: { lat: 51.1079, lng: 17.0385 }, position: { x: 32, y: 62 } },
  { id: '7', name: 'Poznań Sunset Lounge', areaKey: 'staryBrowar', descKey: 'barDesc7', image: './components/bar_7.png', coordinates: { lat: 52.4064, lng: 16.9252 }, position: { x: 28, y: 48 } },
  { id: '8', name: 'Gdańsk Harbor House', areaKey: 'longMarket', descKey: 'barDesc8', image: './components/bar_8.png', coordinates: { lat: 54.3520, lng: 18.6466 }, position: { x: 38, y: 22 } },
  { id: '9', name: 'Katowice Culture Club', areaKey: 'nikiszowiec', descKey: 'barDesc9', image: './components/bar_9.png', coordinates: { lat: 50.2649, lng: 19.0238 }, position: { x: 42, y: 75 } },
  { id: '10', name: 'Zakopane Alpine Terrace', areaKey: 'krupowkiStreet', descKey: 'barDesc10', image: './components/bar_10.png', coordinates: { lat: 49.2992, lng: 19.9496 }, position: { x: 48, y: 85 } },
  { id: '11', name: 'Lublin Old Town Bar', areaKey: 'castleDistrict', descKey: 'barDesc11', image: './components/bar_11.png', coordinates: { lat: 51.2465, lng: 22.5684 }, position: { x: 62, y: 58 } },
  { id: '12', name: 'Toruń Gothic Lounge', areaKey: 'oldTown', descKey: 'barDesc12', image: './components/bar_12.png', coordinates: { lat: 53.0138, lng: 18.5984 }, position: { x: 38, y: 38 } },
];

const MARTINI_PRODUCTS = {
  'fiero': { name: 'MARTINI Fiero', color: 'orange-red', flavor: 'bitter-sweet orange', glassColor: 'orange spritz' },
  'bianco': { name: 'MARTINI Bianco', color: 'pale gold', flavor: 'vanilla and citrus', glassColor: 'light golden' },
  'rosso': { name: 'MARTINI Rosso', color: 'deep red', flavor: 'herbal and bittersweet', glassColor: 'deep red' },
  'rosato': { name: 'MARTINI Rosato', color: 'pink', flavor: 'light and floral', glassColor: 'rosé pink' },
  'extra_dry': { name: 'MARTINI Extra Dry', color: 'clear', flavor: 'crisp citrus', glassColor: 'crystal clear' },
  'prosecco': { name: 'MARTINI Prosecco', color: 'pale straw', flavor: 'fresh and sparkling', glassColor: 'bubbly golden' }
};

// ============================================
// LANGUAGE SWITCHER COMPONENT
// ============================================

const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useLanguage();
  
  return (
    <>
      {/* Desktop - positioned to the left of nav items */}
      <div className="fixed top-6 right-52 z-[100] hidden md:flex items-center gap-1 bg-black/80 backdrop-blur-md rounded-full p-1 border border-white/10">
        <button
          onClick={() => setLang('en')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            lang === 'en' 
              ? 'bg-[#d4222a] text-white' 
              : 'text-white/60 hover:text-white'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLang('pl')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
            lang === 'pl' 
              ? 'bg-[#d4222a] text-white' 
              : 'text-white/60 hover:text-white'
          }`}
        >
          PL
        </button>
      </div>
      
      {/* Mobile - positioned below nav */}
      <div className="fixed top-20 right-4 z-[100] flex md:hidden items-center gap-1 bg-black/80 backdrop-blur-md rounded-full p-1 border border-white/10">
        <button
          onClick={() => setLang('en')}
          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
            lang === 'en' 
              ? 'bg-[#d4222a] text-white' 
              : 'text-white/60 hover:text-white'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLang('pl')}
          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
            lang === 'pl' 
              ? 'bg-[#d4222a] text-white' 
              : 'text-white/60 hover:text-white'
          }`}
        >
          PL
        </button>
      </div>
    </>
  );
};

// ============================================
// HERO SECTION
// ============================================

const PolandHero: React.FC = () => {
  const { t } = useLanguage();

  const scrollToMap = () => {
    document.getElementById('poland-map')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="./components/cover.jpg" 
          alt="Open'er Festival Gdynia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 bg-[#d4222a] text-white text-xs font-bold uppercase tracking-[0.3em] rounded-full mb-6">
            <i className="fas fa-music mr-2"></i>
            {t('festivalExperience')}
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight">
            {t('heroTitle')}
            <span className="block text-[#c5a059]">{t('heroSubtitle')}</span>
          </h1>
          
          <p className="text-xl text-white/70 mb-10 max-w-lg leading-relaxed">
            {t('heroDescription')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="https://www.tripleseat.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#d4222a] text-white text-sm font-bold uppercase tracking-[0.2em] rounded-full hover:bg-red-700 transition-all active:scale-95 inline-flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(212,34,42,0.4)]"
            >
              <i className="fas fa-ticket-alt"></i>
              {t('bookTickets')}
            </a>
            <button 
              onClick={scrollToMap}
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white text-sm font-bold uppercase tracking-[0.2em] rounded-full hover:bg-white/20 transition-all active:scale-95 inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-map-marker-alt"></i>
              {t('findYourSpritz')}
            </button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <i className="fas fa-chevron-down text-white/40 text-2xl"></i>
      </div>
    </section>
  );
};

// ============================================
// MAP SECTION
// ============================================

const PolandMap: React.FC = () => {
  const { t } = useLanguage();
  const [selectedBar, setSelectedBar] = useState<BarLocation | null>(BAR_LOCATIONS[1]);
  const [isShareOpen, setIsShareOpen] = useState(false);

  return (
    <section id="poland-map" className="min-h-screen flex flex-col md:flex-row bg-[#111] relative">
      {isShareOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsShareOpen(false)} />
          <div className="relative w-full max-w-sm bg-neutral-900 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-serif text-center mb-8 text-white">{t('shareThisSpot')}</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Join me at ${selectedBar?.name}!`)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
                <i className="fab fa-x-twitter text-2xl text-white"></i>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Twitter</span>
              </a>
              <a href={`https://wa.me/?text=${encodeURIComponent(`Join me at ${selectedBar?.name}!`)}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
                <i className="fab fa-whatsapp text-2xl text-[#25D366]"></i>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">WhatsApp</span>
              </a>
            </div>
            <button onClick={() => setIsShareOpen(false)} className="w-full py-4 border border-white/10 text-white text-xs font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-white/5 transition-all">{t('cancel')}</button>
          </div>
        </div>
      )}

      <div className="relative flex-1 bg-[#111] overflow-hidden min-h-[50vh] md:min-h-screen">
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            <img 
              src="./components/map_poland.jpg" 
              alt="Poland Map" 
              className="w-full h-full object-cover opacity-80"
            />
            
            <div className="absolute inset-0">
              {BAR_LOCATIONS.map((bar) => {
                const isSelected = selectedBar?.id === bar.id;
                
                return (
                  <div 
                    key={bar.id}
                    onClick={() => setSelectedBar(bar)}
                    className="absolute cursor-pointer group z-10 transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${bar.position.x}%`, top: `${bar.position.y}%` }}
                  >
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full border-2 border-[#c5a059] animate-ping opacity-30"></div>
                      </div>
                    )}
                    
                    <div className={`
                      relative z-10 flex items-center justify-center
                      ${isSelected ? 'w-8 h-8' : 'w-6 h-6'}
                      rounded-full bg-[#d4222a] border-2 border-white
                      shadow-[0_0_15px_rgba(212,34,42,0.6)]
                      transition-all duration-300 hover:scale-125
                    `}>
                      <i className={`fas fa-glass-martini-alt text-white ${isSelected ? 'text-sm' : 'text-xs'}`}></i>
                      <div className="absolute inset-0 rounded-full bg-[#d4222a] animate-pulse opacity-40"></div>
                    </div>
                    
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 whitespace-nowrap bg-black/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs text-white z-50 pointer-events-none transition-opacity border border-white/10">
                      {bar.name}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md p-4 rounded-xl border border-white/10 z-20">
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold mb-3">{t('locationTypes')}</p>
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-[#d4222a] border-2 border-white flex items-center justify-center shadow-[0_0_10px_rgba(212,34,42,0.5)]">
              <i className="fas fa-glass-martini-alt text-white text-[8px]"></i>
            </div>
            <span className="text-[10px] text-white/60">{t('martiniBar')}</span>
          </div>
        </div>
      </div>

      <div className="w-full md:w-[400px] bg-black border-l border-white/10 overflow-y-auto flex flex-col">
        {selectedBar ? (
          <div className="p-8">
            <div className="relative h-64 rounded-xl overflow-hidden mb-6 bg-neutral-800">
              <img src={selectedBar.image} alt={selectedBar.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4">
                <span className="bg-[#d4222a] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white">
                  <i className="fas fa-glass-martini-alt mr-1"></i> {t('bar')}
                </span>
              </div>
            </div>
            
            <h3 className="text-3xl font-serif mb-2 text-white">{selectedBar.name}</h3>
            <p className="text-[#c5a059] text-sm mb-4 uppercase tracking-widest font-bold">{t(selectedBar.areaKey)}</p>
            <p className="text-white/60 text-sm leading-relaxed mb-8">{t(selectedBar.descKey)}</p>
            
            <div className="flex flex-col gap-3">
              <a 
                href="https://www.tripleseat.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full py-4 bg-[#d4222a] text-white text-xs font-bold uppercase tracking-[0.2em] rounded-lg hover:brightness-110 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <i className="fas fa-calendar-check"></i>
                {t('rsvpNow')}
              </a>
              <div className="flex gap-2">
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${selectedBar.coordinates.lat},${selectedBar.coordinates.lng}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  <i className="fas fa-directions mr-2"></i> {t('directions')}
                </a>
                <button 
                  onClick={() => setIsShareOpen(true)} 
                  className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-white hover:bg-white/10 transition-all"
                >
                  <i className="fas fa-share-alt mr-2"></i> {t('share')}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12">
            <i className="fas fa-glass-martini-alt text-4xl text-white/10 mb-6"></i>
            <p className="text-white/40">{t('selectBarOnMap')}</p>
          </div>
        )}
      </div>
    </section>
  );
};

// ============================================
// SOCIAL SECTION
// ============================================

const PolandSocial: React.FC = () => {
  const { t } = useLanguage();
  
  const instagramLocations = [
    { id: 1, locationKey: 'nightBar', seed: 'nightbar' },
    { id: 2, locationKey: 'terrazzaBeach', seed: 'beach' },
    { id: 3, locationKey: 'rooftopSunset', seed: 'rooftop' },
    { id: 4, locationKey: 'vipLounge', seed: 'lounge' },
    { id: 5, locationKey: 'festivalStage', seed: 'festival' },
    { id: 6, locationKey: 'pierView', seed: 'pier' },
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-1">
            <span className="text-[#c5a059] uppercase tracking-[0.3em] text-sm font-bold mb-4 block">{t('soundscape')}</span>
            <h3 className="text-3xl font-serif mb-6 text-white">{t('gdyniaBeats')}</h3>
            
            <div className="relative rounded-2xl overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-[#d4222a] via-[#c5a059] to-[#d4222a]"></div>
              <div className="bg-neutral-900 p-1 border border-[#d4222a]/30 shadow-[0_0_30px_rgba(212,34,42,0.2)]">
                <iframe 
                  title="Gdynia Festival Playlist"
                  style={{ borderRadius: '8px' }}
                  src="https://open.spotify.com/embed/playlist/1SaFzRXgyXxP3fLweHu4mr?utm_source=generator&theme=0"
                  width="100%" 
                  height="352" 
                  frameBorder="0" 
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                  loading="lazy"
                />
              </div>
              <div className="h-1 bg-gradient-to-r from-[#d4222a] via-[#c5a059] to-[#d4222a]"></div>
            </div>
            
            <p className="mt-4 text-[10px] text-white/30 uppercase tracking-widest text-center">
              <i className="fas fa-music text-[#d4222a] mr-2"></i>
              {t('openerVibes')}
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-[#d4222a] uppercase tracking-[0.3em] text-sm font-bold block mb-4">{t('community')}</span>
                <h3 className="text-3xl font-serif text-white">#TerrazzaGdynia</h3>
              </div>
              <button className="text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors">
                {t('followMartiniPoland')}
              </button>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {instagramLocations.map((item) => (
                <div key={item.id} className="aspect-square rounded-xl overflow-hidden group relative cursor-pointer shadow-lg">
                  <img 
                    src={`https://picsum.photos/seed/${item.seed}gdynia/400/400`} 
                    alt={t(item.locationKey)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white">{t(item.locationKey)}</span>
                    </div>
                  </div>
                  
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
            
            <div className="mt-8 text-center">
              <a 
                href="https://instagram.com/martini" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
              >
                <i className="fab fa-instagram"></i>
                {t('viewMoreInstagram')}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// ============================================
// COCKTAILS SECTION
// ============================================

const PolandCocktails: React.FC = () => {
  const { t, lang } = useLanguage();
  const [showVideoModal, setShowVideoModal] = useState(false);

  const cocktails = [
    {
      name: 'MARTINI Gdynia Special',
      ingredientsEn: ['50ml MARTINI Fiero', '100ml Polish Tonic', 'Fresh Orange Slice', 'Juniper Berries'],
      ingredientsPl: ['50ml MARTINI Fiero', '100ml Polskiego Toniku', 'Świeży Plasterek Pomarańczy', 'Jagody Jałowca'],
      image: './components/cocktail1.png'
    },
    {
      name: 'MARTINI Bianco PL',
      ingredientsEn: ['75ml MARTINI Bianco', '50ml Prosecco', 'Splash of Soda', 'Apple Slice & Mint'],
      ingredientsPl: ['75ml MARTINI Bianco', '50ml Prosecco', 'Odrobina Wody Gazowanej', 'Plasterek Jabłka i Mięta'],
      image: './components/cocktail2.png'
    }
  ];

  return (
    <section className="py-24 bg-black border-t border-white/5">
      {showVideoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowVideoModal(false)} />
          <div className="relative w-full max-w-4xl">
            <button onClick={() => setShowVideoModal(false)} className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors">
              <i className="fas fa-times text-xl"></i>
            </button>
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.youtube.com/embed/ztbofkbKOQQ?autoplay=1&rel=0"
                title="Cocktail Video"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-[#d4222a] uppercase tracking-[0.3em] text-sm font-bold">{t('polishEditions')}</span>
            <h2 className="text-4xl md:text-6xl font-serif mt-2 text-white">{t('localSignatures')}</h2>
          </div>
          <p className="max-w-md text-white/50 text-sm leading-relaxed">
            {t('cocktailsDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cocktails.map((cocktail, idx) => (
            <div key={idx} className="bg-white/5 rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:bg-white/10 transition-colors cursor-pointer group border border-white/5">
              <div className="w-full md:w-1/3 aspect-[9/16] rounded-xl overflow-hidden">
                <img src={cocktail.image} alt={cocktail.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h4 className="text-2xl font-serif mb-4 text-white group-hover:text-[#c5a059] transition-colors">{cocktail.name}</h4>
                <ul className="space-y-2 mb-8">
                  {(lang === 'pl' ? cocktail.ingredientsPl : cocktail.ingredientsEn).map((ing, i) => (
                    <li key={i} className="text-sm text-white/50 flex items-center">
                      <span className="w-1.5 h-1.5 bg-[#d4222a] rounded-full mr-3"></span>
                      {ing}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setShowVideoModal(true)}
                  className="text-xs font-bold uppercase tracking-widest text-[#c5a059] flex items-center group-hover:translate-x-2 transition-transform"
                >
                  {t('watchMethod')} <i className="fas fa-play ml-3 text-[10px]"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// APERITIVO LAB
// ============================================

const PolandAperitivoLab: React.FC = () => {
  const { t, lang } = useLanguage();
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: string }>({});
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCocktail, setGeneratedCocktail] = useState<{ name: string; description: string; ingredients: string[]; image: string; productName?: string; modelUsed?: string } | null>(null);
  const [apiKey, setApiKeyInput] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [isKeySet, setIsKeySet] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const QUIZ_QUESTIONS = [
    {
      id: 'vibe',
      questionKey: 'quizQuestion1',
      options: [
        { value: 'energetic', labelKey: 'quizOption1a', icon: 'fa-bolt' },
        { value: 'relaxed', labelKey: 'quizOption1b', icon: 'fa-sun' },
        { value: 'sophisticated', labelKey: 'quizOption1c', icon: 'fa-gem' },
        { value: 'adventurous', labelKey: 'quizOption1d', icon: 'fa-compass' }
      ]
    },
    {
      id: 'flavor',
      questionKey: 'quizQuestion2',
      options: [
        { value: 'bitter', labelKey: 'quizOption2a', icon: 'fa-fire' },
        { value: 'sweet', labelKey: 'quizOption2b', icon: 'fa-candy-cane' },
        { value: 'citrus', labelKey: 'quizOption2c', icon: 'fa-lemon' },
        { value: 'herbal', labelKey: 'quizOption2d', icon: 'fa-leaf' }
      ]
    },
    {
      id: 'spirit',
      questionKey: 'quizQuestion3',
      options: [
        { value: 'bold', labelKey: 'quizOption3a', icon: 'fa-dragon' },
        { value: 'classic', labelKey: 'quizOption3b', icon: 'fa-crown' },
        { value: 'playful', labelKey: 'quizOption3c', icon: 'fa-star' },
        { value: 'mysterious', labelKey: 'quizOption3d', icon: 'fa-moon' }
      ]
    }
  ];

  useEffect(() => {
    if (hasOpenAIKey()) setIsKeySet(true);
  }, []);

  const handleAnswer = (questionId: string, value: string) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 300);
    }
  };

  const handleSetApiKey = () => {
    if (apiKey.trim()) {
      setOpenAIKey(apiKey.trim());
      setIsKeySet(true);
      setShowKeyInput(false);
      setApiKeyInput('');
    }
  };

  const generateCocktail = async () => {
    if (!hasOpenAIKey()) {
      setShowKeyInput(true);
      return;
    }

    if (Object.keys(quizAnswers).length < QUIZ_QUESTIONS.length) {
      alert(t('answerAllQuestions'));
      return;
    }

    setIsGenerating(true);
    
    try {
      const apiKey = getOpenAIKey();
      
      const recipeResponse = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [{
            role: 'user',
            content: `Create a cocktail recipe based on these personality traits:
- Evening vibe: ${quizAnswers.vibe}
- Flavor preference: ${quizAnswers.flavor}  
- Spirit personality: ${quizAnswers.spirit}

Pick ONE of these MARTINI products as the base (choose the best match for their personality):
- MARTINI Fiero (bitter-sweet orange, vibrant red-orange color)
- MARTINI Bianco (vanilla, citrus, floral, pale gold color)
- MARTINI Rosso (herbal, caramelized, bittersweet, deep red color)
- MARTINI Rosato (light, floral, pink color)
- MARTINI Extra Dry (crisp, citrus, raspberry, clear color)

Respond ONLY with this JSON:
{
  "name": "Creative cocktail name",
  "product": "fiero" or "bianco" or "rosso" or "rosato" or "extra_dry",
  "description": "One sentence describing the drink",
  "ingredients": ["75ml MARTINI [Product]", "other ingredient", "other ingredient", "garnish"]
}`
          }],
          max_tokens: 300
        })
      });

      const recipeData = await recipeResponse.json();
      const recipeText = recipeData.choices?.[0]?.message?.content || '';
      
      const jsonMatch = recipeText.match(/\{[\s\S]*\}/);
      const recipe = jsonMatch ? JSON.parse(jsonMatch[0]) : null;

      if (!recipe) throw new Error('Failed to parse recipe');

      const productKey = recipe.product || 'fiero';
      const product = MARTINI_PRODUCTS[productKey as keyof typeof MARTINI_PRODUCTS] || MARTINI_PRODUCTS.fiero;

      const imagePrompt = `Create an image showing a bottle of ${product.name} on a table with two branded MARTINI glasses filled with ${product.glassColor} cocktails. Italian terrace setting at golden hour.`;
      
      console.log('=== IMAGE GENERATION ===');
      console.log('Prompt:', imagePrompt);

      let imageBase64 = null;
      let modelUsed = '';

      const modelsToTry = ['gpt-image-1-mini', 'gpt-image-1.5', 'gpt-image-1', 'dall-e-3'];
      
      for (const model of modelsToTry) {
        if (imageBase64) break;
        
        try {
          console.log(`Attempting model: ${model}...`);
          
          const isGptImageModel = model.startsWith('gpt-image');
          
          const requestBody: any = {
            model: model,
            prompt: imagePrompt,
            n: 1,
            size: '1024x1024'
          };
          
          if (isGptImageModel) {
            requestBody.output_format = 'png';
            requestBody.quality = 'medium';
          } else {
            requestBody.response_format = 'b64_json';
            if (model === 'dall-e-3') {
              requestBody.quality = 'standard';
            }
          }
          
          const startTime = Date.now();
          
          const imageResponse = await fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json', 
              'Authorization': `Bearer ${apiKey}` 
            },
            body: JSON.stringify(requestBody)
          });

          const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
          console.log(`${model} response status: ${imageResponse.status} (${elapsed}s)`);

          if (imageResponse.ok) {
            const imageData = await imageResponse.json();
            
            const imgData = imageData.data?.[0];
            imageBase64 = imgData?.b64_json || imgData?.b64 || imgData?.image;
            
            if (!imageBase64 && imgData?.url) {
              console.log('Got URL, fetching image...');
              const imgResponse = await fetch(imgData.url);
              const blob = await imgResponse.blob();
              const reader = new FileReader();
              imageBase64 = await new Promise((resolve) => {
                reader.onloadend = () => {
                  const base64 = (reader.result as string).split(',')[1];
                  resolve(base64);
                };
                reader.readAsDataURL(blob);
              });
            }
            
            if (imageBase64) {
              modelUsed = model;
              console.log(`✅ SUCCESS with ${model} in ${elapsed}s!`);
            }
          } else {
            const errorData = await imageResponse.json();
            console.log(`❌ ${model} failed:`, errorData.error?.message || JSON.stringify(errorData));
          }
        } catch (e) {
          console.log(`❌ ${model} error:`, e);
        }
      }

      if (!imageBase64) {
        throw new Error('All image generation models failed - check console for details');
      }

      console.log('=== FINAL RESULT ===');
      console.log('Model used:', modelUsed);

      setGeneratedCocktail({
        ...recipe,
        productName: product.name,
        modelUsed: modelUsed,
        image: `data:image/png;base64,${imageBase64}`
      });

    } catch (error) {
      console.error('Failed to generate cocktail:', error);
      alert('Failed to generate cocktail. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const saveCocktailImage = async () => {
    if (!generatedCocktail || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1080;
    canvas.height = 1920;

    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    const productKey = generatedCocktail.productName?.toLowerCase().replace('martini ', '') || 'fiero';
    const productUrl = `https://www.martini.com/products/martini-${productKey}/`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(productUrl)}&bgcolor=0a0a0a&color=c5a059`;
    
    const qrImg = new Image();
    qrImg.crossOrigin = 'anonymous';

    const loadImage = (image: HTMLImageElement, src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = reject;
        image.src = src;
      });
    };

    try {
      await Promise.all([
        loadImage(img, generatedCocktail.image),
        loadImage(qrImg, qrUrl)
      ]);

      ctx.fillStyle = '#d4222a';
      ctx.fillRect(0, 0, canvas.width, 200);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('TERRAZZA MARTINI GDYNIA', canvas.width / 2, 55);
      
      ctx.fillStyle = '#c5a059';
      ctx.font = 'italic 52px Georgia';
      ctx.fillText(generatedCocktail.name, canvas.width / 2, 125);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Arial';
      ctx.fillText(`${t('madeWith')} ${generatedCocktail.productName || 'MARTINI'}`, canvas.width / 2, 170);

      const imgSize = 900;
      const imgX = (canvas.width - imgSize) / 2;
      const imgY = 230;
      
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgSize, imgSize, 20);
      ctx.clip();
      ctx.drawImage(img, imgX, imgY, imgSize, imgSize);
      ctx.restore();
      
      ctx.strokeStyle = '#c5a059';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgSize, imgSize, 20);
      ctx.stroke();

      const ingredientsY = imgY + imgSize + 60;
      
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 18px Arial';
      ctx.fillText(t('ingredients').toUpperCase(), canvas.width / 2, ingredientsY);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '24px Arial';
      let y = ingredientsY + 45;
      generatedCocktail.ingredients.forEach(ing => {
        ctx.fillText(`• ${ing}`, canvas.width / 2, y);
        y += 38;
      });

      const qrSize = 120;
      const qrX = canvas.width - qrSize - 60;
      const qrY = canvas.height - qrSize - 100;
      
      ctx.fillStyle = '#1a1a1a';
      ctx.beginPath();
      ctx.roundRect(qrX - 15, qrY - 15, qrSize + 30, qrSize + 50, 10);
      ctx.fill();
      
      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
      
      ctx.fillStyle = '#c5a059';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(t('scanForRecipe'), qrX + qrSize / 2, qrY + qrSize + 20);
      ctx.fillText(t('recipe'), qrX + qrSize / 2, qrY + qrSize + 35);

      ctx.fillStyle = '#d4222a';
      ctx.fillRect(0, canvas.height - 60, canvas.width, 60);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('#DareToBeGdynia   •   @MartiniGlobal', canvas.width / 2, canvas.height - 25);

      const link = document.createElement('a');
      link.download = `${generatedCocktail.name.replace(/\s+/g, '_')}_MARTINI.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Failed to generate image:', error);
      alert('Failed to save image. Please try again.');
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setCurrentStep(0);
    setGeneratedCocktail(null);
  };

  const allAnswered = Object.keys(quizAnswers).length === QUIZ_QUESTIONS.length;

  return (
    <section className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#0d0d0d] to-[#1a0a0a]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4222a]/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#c5a059]/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[200px]" />
      </div>
      
      <canvas ref={canvasRef} className="hidden" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#d4222a] uppercase tracking-[0.3em] text-sm font-bold">{t('aperitivoAiLab')}</span>
          <h2 className="text-4xl md:text-6xl font-serif mt-2 text-white">{t('dareToBeGdynia')}</h2>
          <p className="max-w-lg mx-auto text-white/50 text-sm leading-relaxed mt-4">
            {t('aiLabDescription')}
          </p>
        </div>

        {showKeyInput && (
          <div className="max-w-md mx-auto mb-12 p-6 bg-white/5 rounded-2xl border border-[#c5a059]/30">
            <p className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold mb-3">
              <i className="fas fa-key mr-2"></i>{t('enterApiKey')}
            </p>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKeyInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSetApiKey()}
                placeholder="sk-..."
                className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#c5a059]"
              />
              <button onClick={handleSetApiKey} className="px-4 py-2 bg-[#c5a059] text-black text-xs font-bold uppercase tracking-widest rounded-lg">{t('set')}</button>
            </div>
            <p className="text-[9px] text-white/30 mt-2">
              {t('getKeyAt')} <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-[#c5a059] hover:underline">platform.openai.com</a> • {t('keySavedLocally')}
            </p>
          </div>
        )}

        {isKeySet && !showKeyInput && !generatedCocktail && (
          <div className="text-center mb-8">
            <span className="text-[10px] text-green-500 uppercase tracking-widest">
              <i className="fas fa-check-circle mr-1"></i> {t('openaiReady')}
            </span>
          </div>
        )}

        {!generatedCocktail ? (
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center gap-2 mb-12">
              {QUIZ_QUESTIONS.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1 w-16 rounded-full transition-colors ${
                    idx < currentStep ? 'bg-[#c5a059]' : 
                    idx === currentStep ? 'bg-[#d4222a]' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>

            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-8">
                {t(QUIZ_QUESTIONS[currentStep].questionKey)}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {QUIZ_QUESTIONS[currentStep].options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(QUIZ_QUESTIONS[currentStep].id, option.value)}
                    className={`
                      p-6 rounded-2xl border transition-all
                      ${quizAnswers[QUIZ_QUESTIONS[currentStep].id] === option.value
                        ? 'bg-[#d4222a] border-[#d4222a] scale-105'
                        : 'bg-white/5 border-white/10 hover:border-[#c5a059]/50 hover:bg-white/10'
                      }
                    `}
                  >
                    <i className={`fas ${option.icon} text-2xl mb-3 ${
                      quizAnswers[QUIZ_QUESTIONS[currentStep].id] === option.value ? 'text-white' : 'text-[#c5a059]'
                    }`}></i>
                    <p className="text-sm text-white font-medium">{t(option.labelKey)}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-4">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-6 py-3 bg-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/20 transition-colors"
                >
                  <i className="fas fa-arrow-left mr-2"></i> {t('back')}
                </button>
              )}
              
              {allAnswered && (
                <button
                  onClick={generateCocktail}
                  disabled={isGenerating}
                  className="px-8 py-4 bg-gradient-to-r from-[#d4222a] to-[#c5a059] text-white text-sm font-bold uppercase tracking-[0.2em] rounded-full hover:brightness-110 transition-all shadow-[0_0_30px_rgba(212,34,42,0.4)] disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      {t('creatingCocktail')}
                    </>
                  ) : (
                    <>
                      <i className="fas fa-magic mr-2"></i>
                      {t('dareToBe')}
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <img src={generatedCocktail.image} alt={generatedCocktail.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 bg-[#d4222a] px-3 py-1 rounded-full">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white">AI</span>
                  </div>
                </div>
                
                <div>
                  <span className="text-[#c5a059] text-xs uppercase tracking-widest font-bold">{t('yourPersonalizedCocktail')}</span>
                  <h3 className="text-4xl font-serif text-white mt-2 mb-2">{generatedCocktail.name}</h3>
                  <p className="text-[#d4222a] text-sm font-bold uppercase tracking-wider mb-2">{t('madeWith')} {generatedCocktail.productName || 'MARTINI'}</p>
                  {generatedCocktail.modelUsed && (
                    <p className="text-white/30 text-[10px] uppercase tracking-wider mb-4">
                      <i className="fas fa-microchip mr-1"></i> {t('generatedWith')} {generatedCocktail.modelUsed}
                    </p>
                  )}
                  <p className="text-white/60 italic mb-8">{generatedCocktail.description}</p>
                  
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">{t('ingredients')}</h4>
                  <ul className="space-y-2 mb-8">
                    {generatedCocktail.ingredients.map((ing, i) => (
                      <li key={i} className="text-white/70 flex items-center">
                        <span className="w-1.5 h-1.5 bg-[#d4222a] rounded-full mr-3"></span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={saveCocktailImage}
                      className="px-6 py-3 bg-[#d4222a] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-red-700 transition-colors"
                    >
                      <i className="fas fa-download mr-2"></i>
                      {t('saveCocktailCard')}
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="px-6 py-3 bg-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/20 transition-colors"
                    >
                      <i className="fas fa-redo mr-2"></i>
                      {t('tryAgain')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// ============================================
// MAIN PAGE COMPONENT
// ============================================

const PolandPage: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  
  const t = (key: string): string => {
    return translations[lang][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen bg-black text-white">
        <LanguageSwitcher />
        <PolandHero />
        <PolandMap />
        <PolandSocial />
        <PolandCocktails />
        <PolandAperitivoLab />
        
        <footer className="py-12 bg-black border-t border-white/5 text-center">
          <button 
            onClick={() => {
              window.location.hash = '';
              window.dispatchEvent(new CustomEvent('navigateToGlobal'));
            }}
            className="text-white/40 hover:text-white text-xs uppercase tracking-widest transition-colors"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            {t('backToGlobal')}
          </button>
        </footer>
      </div>
    </LanguageContext.Provider>
  );
};

export default PolandPage;
