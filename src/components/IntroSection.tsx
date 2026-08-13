import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import { Heart, Sparkles, Feather, ShieldCheck } from 'lucide-react';

interface IntroSectionProps {
  currentLanguage: Language;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ currentLanguage }) => {
  const t = getTranslation(currentLanguage);

  return (
    <section id="intro" className="py-6 my-4 space-y-6">
      {/* Header Badge */}
      <div className="flex items-center gap-2 text-xs font-bold text-[#A67C52] tracking-wider uppercase font-sans">
        <span className="p-1 rounded-md bg-[#F1E4D1] text-[#A67C52]">
          <Feather className="w-4 h-4" />
        </span>
        <span>{t.intro.badge} • Sứ Mệnh ReHeal</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Story & Goals Left Box */}
        <div className="md:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-[#E5DACE] shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-[#6D4C3D]">
              {t.intro.title}
            </h2>
            <p className="text-[#8E8271] text-sm md:text-base leading-relaxed font-sans">
              {t.intro.p1}
            </p>
            <p className="text-[#8E8271] text-sm md:text-base leading-relaxed font-sans">
              {t.intro.p2}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E5DACE] flex items-center gap-3 text-xs text-[#6D4C3D] font-medium font-sans">
            <ShieldCheck className="w-4 h-4 text-[#A67C52] shrink-0" />
            <span>Sáng lập bởi Counselor Kaycee (Lê Nguyễn Ngọc Bích) • Trò chuyện an toàn & Miễn phí 100%</span>
          </div>
        </div>

        {/* Featured Warm Healing Message Highlight Card */}
        <div className="md:col-span-5 bg-[#8B9A84] text-white p-6 md:p-8 rounded-3xl border border-[#E5DACE] shadow-md flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-4 -right-4 text-7xl opacity-20 transform -rotate-12 select-none">
            🕊️
          </div>

          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-200 uppercase tracking-widest font-sans">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.intro.featuredMessageTitle}</span>
            </div>

            <blockquote className="font-serif italic text-lg md:text-xl text-white leading-relaxed pt-2 border-l-2 border-white/60 pl-4">
              {t.intro.featuredMessage}
            </blockquote>
          </div>

          <div className="pt-6 mt-4 border-t border-white/20 flex items-center justify-between text-xs text-amber-100 relative z-10 font-sans">
            <span className="font-semibold">Lắng nghe với tất cả sự tôn trọng</span>
            <span className="flex items-center gap-1 text-amber-200 font-bold">
              <Heart className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              Kaycee Nguyen
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
