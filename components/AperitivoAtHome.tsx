
import React, { useState, useRef, useEffect } from 'react';
import { RECIPES } from '../constants.tsx';
import { martinifyImageWithOpenAI, setOpenAIKey, hasOpenAIKey, clearOpenAIKey } from '../services/openaiService.ts';

// Related Martini videos for the overlay
const MARTINI_VIDEOS = [
  { id: 'ztbofkbKOQQ', title: 'MARTINI Fiero & Tonic' },
  { id: 'K8jPGhZzJqM', title: 'MARTINI Bianco Spritz' },
  { id: 'dQw4w9WgXcQ', title: 'MARTINI Rosso' }, // placeholder - replace with actual video IDs
];

const AperitivoAtHome: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isCinematicMode, setIsCinematicMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [isKeySet, setIsKeySet] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Video modal state
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [currentVideoId, setCurrentVideoId] = useState('ztbofkbKOQQ');

  // Check for existing key on mount
  useEffect(() => {
    if (hasOpenAIKey()) {
      setIsKeySet(true);
    }
  }, []);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowVideoModal(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setProcessedImage(null);
        setIsCinematicMode(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSetApiKey = () => {
    if (apiKey.trim()) {
      setOpenAIKey(apiKey.trim());
      setIsKeySet(true);
      setShowKeyInput(false);
      setApiKey('');
    }
  };

  const handleClearKey = () => {
    clearOpenAIKey();
    setIsKeySet(false);
    setShowKeyInput(false);
  };

  const openVideoModal = (videoId: string = 'ztbofkbKOQQ') => {
    setCurrentVideoId(videoId);
    setShowVideoModal(true);
  };

  const martinifyImage = async () => {
    if (!selectedImage) return;
    
    if (!hasOpenAIKey()) {
      setShowKeyInput(true);
      return;
    }
    
    setLoading(true);
    setIsCinematicMode(false);
    
    try {
      const result = await martinifyImageWithOpenAI(selectedImage);
      if (result) {
        setProcessedImage(result);
        setIsCinematicMode(true);
      }
    } catch (error: any) {
      console.error("Martinify transformation failed", error);
      alert(`Martinify transformation failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const resetImage = () => {
    setProcessedImage(null);
    setIsCinematicMode(false);
  };

  return (
    <section className="py-24 bg-black border-t border-white/5">
      {/* YouTube Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md animate-fade-in"
            onClick={() => setShowVideoModal(false)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-5xl animate-scale-up">
            {/* Close button */}
            <button 
              onClick={() => setShowVideoModal(false)}
              className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors flex items-center gap-2 text-sm"
            >
              <span className="text-xs uppercase tracking-widest">Close</span>
              <i className="fas fa-times text-xl"></i>
            </button>
            
            {/* Video container */}
            <div className="relative bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Red accent bar */}
              <div className="h-1 bg-gradient-to-r from-[#d4222a] via-[#c5a059] to-[#d4222a]"></div>
              
              {/* YouTube Embed */}
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1&rel=0`}
                  title="MARTINI Cocktail Video"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              {/* More Videos Section */}
              <div className="bg-neutral-900 p-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-white/60">
                    <i className="fas fa-cocktail text-[#d4222a] mr-2"></i>
                    More Martini Recipes
                  </h4>
                  <a 
                    href="https://www.youtube.com/@martini" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] uppercase tracking-widest text-[#c5a059] hover:text-[#d4b06a] transition-colors"
                  >
                    View Channel <i className="fas fa-external-link-alt ml-1"></i>
                  </a>
                </div>
                
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {MARTINI_VIDEOS.map((video) => (
                    <button
                      key={video.id}
                      onClick={() => setCurrentVideoId(video.id)}
                      className={`flex-shrink-0 group ${currentVideoId === video.id ? 'opacity-50' : ''}`}
                    >
                      <div className="relative w-40 aspect-video rounded-lg overflow-hidden border border-white/10 group-hover:border-[#d4222a]/50 transition-colors">
                        <img 
                          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <i className="fas fa-play text-white text-xl"></i>
                        </div>
                      </div>
                      <p className="mt-2 text-[10px] text-white/60 text-left group-hover:text-white transition-colors">{video.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-[#d4222a] uppercase tracking-[0.3em] text-sm font-bold">At Home</span>
            <h2 className="text-4xl md:text-6xl font-serif mt-2 text-white">Elevate Your Moments</h2>
          </div>
          <p className="max-w-md text-white/50 text-sm leading-relaxed">
            From the perfect spritz recipe to AI-powered artistic transformations, bring the Terrazza spirit to your own space.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 bg-neutral-900/50 p-8 md:p-12 rounded-3xl border border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-2xl font-serif text-[#c5a059]">The Aperitivo AI Lab</h3>
              <span className="px-2 py-1 bg-[#d4222a]/20 text-[#d4222a] text-[8px] font-bold uppercase tracking-wider rounded-full">New</span>
            </div>
            
            <p className="text-white/60 mb-8 leading-relaxed">
              Upload your own photo and transform it with our AI-powered effects. <strong className="text-white">Martinify</strong> adds the iconic MARTINI aesthetic—golden Italian light, elegant atmosphere, and that unmistakable aperitivo elegance.
            </p>

            {/* API Key Input */}
            {showKeyInput && (
              <div className="mb-6 p-4 bg-white/5 rounded-xl border border-[#c5a059]/30 animate-fade-in">
                <p className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold mb-3">
                  <i className="fas fa-key mr-2"></i>Enter OpenAI API Key
                </p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSetApiKey()}
                    placeholder="sk-..."
                    className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#c5a059]"
                  />
                  <button
                    onClick={handleSetApiKey}
                    className="px-4 py-2 bg-[#c5a059] text-black text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-[#d4b06a] transition-colors"
                  >
                    Set
                  </button>
                </div>
                <p className="text-[9px] text-white/30 mt-2">
                  Get your key at <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-[#c5a059] hover:underline">platform.openai.com</a> • Key is saved locally
                </p>
              </div>
            )}

            {/* Key Status */}
            {isKeySet && !showKeyInput && (
              <div className="mb-6 flex items-center gap-2 text-[10px] text-green-500 uppercase tracking-widest">
                <i className="fas fa-check-circle"></i>
                <span>OpenAI API Key configured</span>
                <button 
                  onClick={() => setShowKeyInput(true)}
                  className="text-white/40 hover:text-white ml-2"
                >
                  (change)
                </button>
                <button 
                  onClick={handleClearKey}
                  className="text-red-400/60 hover:text-red-400 ml-1"
                >
                  (clear)
                </button>
              </div>
            )}
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full hover:bg-neutral-200 transition-colors active:scale-95"
              >
                <i className="fas fa-cloud-upload-alt mr-2"></i>
                Upload Photo
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
                accept="image/*"
              />
              
              <button 
                onClick={martinifyImage}
                disabled={!selectedImage || loading}
                className="px-6 py-3 bg-gradient-to-r from-[#d4222a] to-[#c5a059] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 transition-all disabled:opacity-50 active:scale-95 shadow-[0_0_20px_rgba(212,34,42,0.3)]"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Martinifying...
                  </>
                ) : (
                  <>
                    <i className="fas fa-magic mr-2"></i>
                    Martinify
                  </>
                )}
              </button>

              {processedImage && (
                <button 
                  onClick={resetImage}
                  className="px-6 py-3 bg-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-white/20 transition-colors active:scale-95"
                >
                  <i className="fas fa-undo mr-2"></i>
                  Reset
                </button>
              )}
            </div>
            
            <p className="mt-6 text-[10px] text-white/30 uppercase tracking-widest">
              Powered by OpenAI DALL-E 3 • Premium Image Generation
            </p>
          </div>

          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center border border-white/5 group">
            <div className={`w-full h-full relative ${isCinematicMode ? 'animate-ken-burns' : ''}`}>
               {processedImage ? (
                  <img src={processedImage} alt="Transformed Result" className="w-full h-full object-cover" />
                ) : selectedImage ? (
                  <img src={selectedImage} alt="Original" className="w-full h-full object-cover" />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-neutral-900 to-black">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                      <i className="fas fa-image text-3xl text-white/20"></i>
                    </div>
                    <p className="text-white/40 text-sm mb-2">Upload a photo to get started</p>
                    <p className="text-white/20 text-xs">Your Martinified moment will appear here</p>
                  </div>
                )}
            </div>

            {/* Effect Badge */}
            {processedImage && !loading && (
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <span className="text-[9px] text-white/80 tracking-widest uppercase font-bold">
                  <i className="fas fa-cocktail text-[#c5a059] text-[8px] mr-2"></i>
                  Martinified
                </span>
              </div>
            )}

            {isCinematicMode && !loading && (
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 pointer-events-none">
                <span className="text-[9px] text-white/80 tracking-widest uppercase font-bold">
                  <i className="fas fa-circle text-[#d4222a] text-[6px] mr-2 animate-pulse"></i>
                  Motion Active
                </span>
              </div>
            )}
            
            {loading && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-[#d4222a]/30 rounded-full"></div>
                  <div className="absolute inset-0 w-16 h-16 border-4 border-[#d4222a] border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-sm font-serif italic text-white/80">
                  Adding that Italian magic...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recipe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RECIPES.map((recipe, idx) => (
            <div key={idx} className="bg-white/5 rounded-3xl p-8 flex flex-col md:flex-row gap-8 hover:bg-white/10 transition-colors cursor-pointer group border border-white/5">
              <div className="w-full md:w-1/3 aspect-[9/16] rounded-xl overflow-hidden">
                <img src={recipe.video} alt={recipe.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h4 className="text-2xl font-serif mb-4 text-white group-hover:text-[#c5a059] transition-colors">{recipe.name}</h4>
                <ul className="space-y-2 mb-8">
                  {recipe.ingredients.map((ing, i) => (
                    <li key={i} className="text-sm text-white/50 flex items-center">
                      <span className="w-1.5 h-1.5 bg-[#d4222a] rounded-full mr-3"></span>
                      {ing}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => openVideoModal('ztbofkbKOQQ')}
                  className="text-xs font-bold uppercase tracking-widest text-[#c5a059] flex items-center group-hover:translate-x-2 transition-transform"
                >
                  Watch Method <i className="fas fa-play ml-3 text-[10px]"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.15) translate(-2%, -1%); }
          100% { transform: scale(1) translate(0, 0); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up {
          animation: scale-up 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default AperitivoAtHome;
