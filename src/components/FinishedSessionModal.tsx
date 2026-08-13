import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import confetti from 'canvas-confetti';
import { X, Coffee, CheckCircle2 } from 'lucide-react';

interface FinishedSessionModalProps {
  currentLanguage: Language;
  onClose: () => void;
}

export const FinishedSessionModal: React.FC<FinishedSessionModalProps> = ({
  currentLanguage,
  onClose,
}) => {
  const t = getTranslation(currentLanguage);

  React.useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#A67C52', '#8B9A84', '#6D4C3D', '#E5DACE', '#FFD1D1'],
      });
    } catch {
      // Fallback
    }
  }, []);

  return (
    <div id="finished-session-modal-overlay" className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF3EB] rounded-3xl max-w-md w-full p-6 md:p-8 text-center space-y-6 border border-[#E5DACE] shadow-xl relative font-sans">
        <button
          id="close-finished-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#E5DACE] text-[#6D4C3D] hover:bg-[#D8C7B7] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cute Mascot Hug Visual */}
        <div className="relative mx-auto w-24 h-24 rounded-full bg-[#A67C52] flex items-center justify-center text-5xl shadow-sm text-white">
          🦫❤️
        </div>

        {/* Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Đã hoàn thành trải lòng</span>
          </div>

          <h3 className="font-serif font-bold text-xl md:text-2xl text-[#6D4C3D]">
            {t.section3.finishAnimationTitle}
          </h3>
        </div>

        {/* Healing Message */}
        <div className="bg-white p-5 rounded-2xl border border-[#E5DACE] space-y-2 text-left shadow-sm">
          <p className="text-xs font-bold text-[#A67C52] uppercase tracking-wide flex items-center gap-1.5">
            <Coffee className="w-4 h-4 text-[#A67C52]" />
            Lời nhắn nhủ dịu dàng từ Kaycee:
          </p>
          <p className="text-xs md:text-sm text-[#4A3F35] font-serif italic leading-relaxed">
            "{t.section3.finishAnimationMsg}"
          </p>
        </div>

        {/* Action Button */}
        <button
          id="finished-session-close-btn"
          onClick={onClose}
          className="w-full py-3.5 bg-[#A67C52] hover:bg-[#8E633B] text-white font-bold text-xs rounded-full shadow-sm transition-all"
        >
          {t.section3.close}
        </button>
      </div>
    </div>
  );
};
