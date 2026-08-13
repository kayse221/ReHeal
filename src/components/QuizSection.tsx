import React, { useState } from 'react';
import { Language, HealingSticker } from '../types';
import { getTranslation } from '../data/translations';
import { hollandQuestions, emotionOptions, healingStickers } from '../data/quizData';
import confetti from 'canvas-confetti';
import { Sparkles, RotateCcw, Heart, Gift } from 'lucide-react';

interface QuizSectionProps {
  currentLanguage: Language;
}

export const QuizSection: React.FC<QuizSectionProps> = ({ currentLanguage }) => {
  const t = getTranslation(currentLanguage);

  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [selectedEmotion, setSelectedEmotion] = useState<string>('cozy');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [unlockedSticker, setUnlockedSticker] = useState<HealingSticker | null>(null);
  const [showStickerModal, setShowStickerModal] = useState<boolean>(false);

  const handleSelectAnswer = (questionId: number, key: 'A' | 'B' | 'C' | 'D') => {
    setAnswers((prev) => ({ ...prev, [questionId]: key }));
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    const randomSticker = healingStickers[Math.floor(Math.random() * healingStickers.length)];
    setUnlockedSticker(randomSticker);
    setShowStickerModal(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#A67C52', '#8B9A84', '#6D4C3D', '#E5DACE'],
      });
    } catch {
      // Fallback
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setSelectedEmotion('cozy');
    setIsSubmitted(false);
    setUnlockedSticker(null);
    setShowStickerModal(false);
  };

  const allHollandAnswered = hollandQuestions.every((q) => answers[q.id]);

  return (
    <section id="quiz" className="py-8 my-6 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-xs font-bold uppercase tracking-wider font-sans">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.section2.badge} • Trắc Nghiệm Tâm Lý</span>
        </div>
        <h2 className="font-serif font-bold text-2xl md:text-4xl text-[#6D4C3D]">
          {t.section2.title}
        </h2>
        <p className="text-[#8E8271] text-sm md:text-base font-sans">
          {t.section2.subtitle}
        </p>
      </div>

      {!isSubmitted ? (
        <div className="bg-[#FAF3EB] rounded-3xl p-6 md:p-8 border border-[#E5DACE] shadow-sm space-y-8">
          {/* Questions List */}
          <div className="space-y-8">
            {hollandQuestions.map((q, idx) => (
              <div key={q.id} className="space-y-4 pb-6 border-b border-[#E5DACE] last:border-0">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#A67C52] text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <h3 className="font-serif font-bold text-base md:text-lg text-[#6D4C3D]">
                    {currentLanguage === 'vi' ? q.questionVi : q.questionEn}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-2 sm:pl-9">
                  {q.options.map((opt) => {
                    const isSelected = answers[q.id] === opt.key;
                    return (
                      <button
                        key={opt.key}
                        id={`quiz-q${q.id}-opt-${opt.key}`}
                        onClick={() => handleSelectAnswer(q.id, opt.key)}
                        className={`p-4 rounded-2xl border text-left text-xs md:text-sm font-sans transition-all duration-200 flex items-start gap-3 ${
                          isSelected
                            ? 'bg-[#A67C52] text-white border-[#8E633B] shadow-sm font-semibold translate-x-1'
                            : 'bg-white border-[#E5DACE] text-[#4A3F35] hover:bg-[#FDF8F5]'
                        }`}
                      >
                        <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#F4EDE4] text-[#6D4C3D]'
                        }`}>
                          {opt.key}
                        </span>
                        <span className="leading-relaxed">
                          {currentLanguage === 'vi' ? opt.textVi : opt.textEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Final Question: Current Emotion Selection */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#8B9A84] text-white font-bold text-xs flex items-center justify-center shrink-0">
                  💖
                </span>
                <h3 className="font-serif font-bold text-base md:text-lg text-[#6D4C3D]">
                  {t.section2.emotionQuestionTitle}
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pl-2 sm:pl-9">
                {emotionOptions.map((emo) => {
                  const isSelected = selectedEmotion === emo.id;
                  return (
                    <button
                      key={emo.id}
                      id={`emotion-opt-${emo.id}`}
                      onClick={() => setSelectedEmotion(emo.id)}
                      className={`p-4 rounded-2xl border flex flex-col items-center text-center space-y-2 font-sans transition-all ${
                        isSelected
                          ? 'bg-[#8B9A84] text-white border-[#8B9A84] shadow-sm font-bold scale-105'
                          : 'bg-white border-[#E5DACE] text-[#4A3F35] hover:bg-[#FDF8F5]'
                      }`}
                    >
                      <span className="text-3xl">{emo.icon}</span>
                      <span className="text-xs">
                        {currentLanguage === 'vi' ? emo.labelVi : emo.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Submit CTA Button */}
          <div className="pt-4 flex justify-end">
            <button
              id="submit-quiz-btn"
              disabled={!allHollandAnswered}
              onClick={handleSubmitQuiz}
              className={`px-8 py-3.5 rounded-full font-bold text-sm shadow-sm flex items-center gap-2 font-sans transition-all ${
                allHollandAnswered
                  ? 'bg-[#A67C52] hover:bg-[#8E633B] text-white cursor-pointer'
                  : 'bg-[#E5DACE] text-[#8E8271] cursor-not-allowed opacity-70'
              }`}
            >
              <Gift className="w-5 h-5 text-amber-100" />
              <span>{t.section2.submitBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Quiz Result & Report */
        <div id="quiz-results-container" className="bg-[#FAF3EB] rounded-3xl p-6 md:p-8 border border-[#E5DACE] shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5DACE] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#A67C52] text-white flex items-center justify-center text-2xl shadow-sm">
                🏆
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-[#6D4C3D]">
                  {t.section2.resultTitle}
                </h3>
                <p className="text-xs text-[#8E8271] font-sans">
                  Kết quả phân tích từ Counselor Kaycee • ReHeal
                </p>
              </div>
            </div>

            <button
              id="retake-quiz-btn"
              onClick={handleRetake}
              className="px-4 py-2 bg-white hover:bg-[#FDF8F5] text-[#6D4C3D] text-xs font-bold rounded-full border border-[#E5DACE] flex items-center gap-1.5 transition-colors font-sans"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.section2.retakeBtn}</span>
            </button>
          </div>

          {/* Advice Report Content */}
          <div className="bg-white p-5 rounded-2xl border border-[#E5DACE] space-y-4">
            <h4 className="font-serif font-bold text-base text-[#6D4C3D] flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#A67C52] fill-[#A67C52]" />
              Lời dặn dò thương yêu từ Kaycee:
            </h4>
            <p className="text-[#4A3F35] text-sm leading-relaxed font-sans italic">
              "Dù thiên hướng của bạn ngả về đâu hay cảm xúc hiện tại có chút xáo trộn, hãy nhớ rằng bạn hoàn toàn có quyền được dừng lại nghỉ ngơi. Đừng ngần ngại vào Kênh Chat phía bên dưới để mình có thể trực tiếp lắng nghe và sẻ chia cùng bạn tại ReHeal nhé!"
            </p>
          </div>

          {/* Button to reopen unlocked sticker modal */}
          {unlockedSticker && (
            <div className="p-4 rounded-2xl bg-[#8B9A84] text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{unlockedSticker.emoji}</span>
                <div>
                  <p className="font-bold text-sm font-sans">
                    {currentLanguage === 'vi' ? unlockedSticker.titleVi : unlockedSticker.titleEn}
                  </p>
                  <p className="text-xs text-amber-100/90 font-sans">
                    Món quà chữa lành đã nằm trong bộ sưu tập!
                  </p>
                </div>
              </div>

              <button
                id="view-sticker-gift-btn"
                onClick={() => setShowStickerModal(true)}
                className="px-4 py-2 bg-white text-[#6D4C3D] font-bold text-xs rounded-full shadow-sm hover:bg-[#FDF8F5] font-sans"
              >
                Xem quà tặng
              </button>
            </div>
          )}
        </div>
      )}

      {/* Unlocked Sticker Gift Modal Popup */}
      {showStickerModal && unlockedSticker && (
        <div id="sticker-modal-overlay" className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF3EB] rounded-3xl max-w-sm w-full p-6 text-center space-y-5 border border-[#E5DACE] shadow-xl relative">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-[#A67C52] flex items-center justify-center text-4xl shadow-sm text-white">
              {unlockedSticker.emoji}
            </div>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-[10px] font-bold uppercase tracking-wider font-sans">
                Sticker Chữa Lành ReHeal
              </span>
              <h3 className="font-serif font-bold text-xl text-[#6D4C3D]">
                {currentLanguage === 'vi' ? unlockedSticker.titleVi : unlockedSticker.titleEn}
              </h3>
            </div>

            <p className="text-xs text-[#4A3F35] font-sans leading-relaxed bg-white p-3.5 rounded-2xl border border-[#E5DACE]">
              {currentLanguage === 'vi' ? unlockedSticker.messageVi : unlockedSticker.messageEn}
            </p>

            <button
              id="collect-sticker-close-btn"
              onClick={() => setShowStickerModal(false)}
              className="w-full py-3 bg-[#A67C52] hover:bg-[#8E633B] text-white font-bold text-xs rounded-full shadow-sm font-sans transition-all"
            >
              {t.section2.collectStickerBtn}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
