import React, { useState } from 'react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import { animalMascots } from '../data/psychologyContent';
import { MessageCircleHeart, Sparkles, Compass, Volume2, Heart } from 'lucide-react';

interface HeroSectionProps {
  currentLanguage: Language;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentLanguage, onNavigate }) => {
  const t = getTranslation(currentLanguage);
  const [selectedMascotQuote, setSelectedMascotQuote] = useState<string | null>(null);
  const [activeMascotId, setActiveMascotId] = useState<string>('capybara');

  const activeMascot = animalMascots.find((m) => m.id === activeMascotId) || animalMascots[0];

  const handleSelectMascot = (id: string) => {
    setActiveMascotId(id);
    const mascot = animalMascots.find((m) => m.id === id);
    if (mascot) {
      setSelectedMascotQuote(currentLanguage === 'vi' ? mascot.quoteVi : mascot.quoteEn);
    }
  };

  return (
    <section id="home" className="relative overflow-hidden rounded-3xl bg-[#FAF3EB] text-[#4A3F35] p-6 md:p-10 shadow-sm border border-[#E5DACE] my-4">
      {/* Background Soft Warm Organic Accents */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-[#F1E4D1]/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-80 h-80 bg-[#8B9A84]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full space-y-8">
        {/* Soft Organic Tag Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F1E4D1] border border-[#E5DACE] text-[#A67C52] text-xs font-bold uppercase tracking-wider font-sans shadow-sm">
          <span>🌿</span>
          <span>{t.hero.tagline}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#A67C52] animate-pulse" />
        </div>

        {/* Main Catchy Title */}
        <div className="space-y-4">
          <h1 className="font-serif font-bold text-3xl md:text-5xl lg:text-6xl text-[#6D4C3D] leading-tight tracking-tight">
            {t.hero.title}
          </h1>
          <p className="text-[#8E8271] text-base md:text-lg max-w-2xl font-sans leading-relaxed">
            {t.hero.description}
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          <button
            id="hero-start-chat-btn"
            onClick={() => onNavigate('chat')}
            className="px-6 py-3 bg-[#A67C52] hover:bg-[#8E633B] text-white font-bold rounded-full shadow-sm flex items-center gap-2.5 transition-all text-sm font-sans"
          >
            <MessageCircleHeart className="w-4 h-4 text-amber-100" />
            <span>{t.hero.startChatBtn}</span>
          </button>

          <button
            id="hero-take-quiz-btn"
            onClick={() => onNavigate('sections')}
            className="px-6 py-3 bg-white hover:bg-[#FDF8F5] text-[#6D4C3D] font-bold rounded-full border border-[#E5DACE] shadow-sm flex items-center gap-2.5 transition-all text-sm font-sans"
          >
            <Sparkles className="w-4 h-4 text-[#A67C52]" />
            <span>Khám Phá Tâm Lý & Chữa Lành</span>
          </button>
        </div>

        {/* Cute Mascot Lead Interactive Card */}
        <div id="mascot-interactive-box" className="mt-8 bg-white/90 p-5 md:p-6 rounded-3xl border border-[#E5DACE] shadow-sm space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#A67C52] uppercase tracking-wider font-sans">
              <Compass className="w-4 h-4 text-[#A67C52]" />
              <span>{t.hero.mascotGreeting}</span>
            </div>
            <span className="text-[11px] text-[#8E8271] italic font-serif">
              Chạm vào từng linh vật để nhận thông điệp bình yên!
            </span>
          </div>

          {/* Animal Mascots Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {animalMascots.map((mascot) => {
              const isSelected = activeMascotId === mascot.id;
              return (
                <button
                  key={mascot.id}
                  id={`mascot-btn-${mascot.id}`}
                  onClick={() => handleSelectMascot(mascot.id)}
                  className={`p-3.5 rounded-2xl border transition-all duration-200 flex flex-col items-center text-center space-y-1.5 ${
                    isSelected
                      ? 'bg-[#F4EDE4] border-[#A67C52] shadow-sm scale-105'
                      : 'bg-[#FDF8F5] border-[#E5DACE] hover:bg-[#F4EDE4]/60 text-[#4A3F35]'
                  }`}
                >
                  <span className="text-3xl transform hover:scale-110 transition-transform">
                    {mascot.avatar}
                  </span>
                  <span className="text-xs font-bold text-[#6D4C3D] font-serif">
                    {currentLanguage === 'vi' ? mascot.nameVi : mascot.nameEn}
                  </span>
                  <span className="text-[10px] text-[#8E8271]">
                    {currentLanguage === 'vi' ? mascot.roleVi : mascot.roleEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Display Speech Bubble Quote */}
          <div id="mascot-speech-bubble" className="relative mt-2 p-4 rounded-2xl bg-[#8B9A84] text-white text-sm italic font-serif flex items-start gap-3 shadow-md">
            <span className="text-2xl shrink-0">{activeMascot.avatar}</span>
            <div className="space-y-1">
              <p className="font-sans font-bold text-xs text-amber-100 not-italic flex items-center gap-1 uppercase tracking-wider">
                <Volume2 className="w-3.5 h-3.5 text-amber-200" />
                {currentLanguage === 'vi' ? activeMascot.nameVi : activeMascot.nameEn} nhắn nhủ:
              </p>
              <p className="text-white text-sm leading-relaxed">
                "{selectedMascotQuote || (currentLanguage === 'vi' ? activeMascot.quoteVi : activeMascot.quoteEn)}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
