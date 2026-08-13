import React, { useState } from 'react';
import { Language, FeedbackItem, UserProfile } from '../types';
import { getTranslation } from '../data/translations';
import { Star, Heart, Send, MessageSquare, Sparkles } from 'lucide-react';

interface FeedbackSectionProps {
  currentLanguage: Language;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
}

const initialReviews: FeedbackItem[] = [
  {
    id: 'rev_1',
    userName: 'Minh Anh',
    userAvatar: '🌸',
    rating: 5,
    message: 'Góc chat ReHeal vô cùng ấm áp và dễ chịu! Lần đầu tiên mình cảm thấy có người thực sự lắng nghe mà không phán xét. Cảm ơn Kaycee rất nhiều!',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'rev_2',
    userName: 'Hoàng Nam',
    userAvatar: '🌿',
    rating: 5,
    message: 'Tone màu ấm áp dịu mắt, bài test Holland rất hay và kiến thức tâm lý rải đều từ trên xuống dưới vô cùng dễ theo dõi. Mong website ngày càng phát triển!',
    createdAt: Date.now() - 86400000 * 1,
  },
];

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  currentLanguage,
  currentUser,
  onOpenAuth,
}) => {
  const t = getTranslation(currentLanguage);

  const [reviews, setReviews] = useState<FeedbackItem[]>(initialReviews);
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [messageInput, setMessageInput] = useState<string>('');
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    if (!messageInput.trim()) return;

    const newRev: FeedbackItem = {
      id: `rev_${Date.now()}`,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      rating: ratingInput,
      message: messageInput.trim(),
      createdAt: Date.now(),
    };

    setReviews([newRev, ...reviews]);
    setMessageInput('');
    setHasSubmitted(true);
  };

  return (
    <section id="feedback" className="py-8 my-6 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-xs font-bold uppercase tracking-wider font-sans">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{t.section4.badge} • ReHeal Feedback</span>
        </div>
        <h2 className="font-serif font-bold text-2xl md:text-4xl text-[#6D4C3D]">
          {t.section4.title}
        </h2>
        <p className="text-[#8E8271] text-sm md:text-base font-sans">
          {t.section4.subtitle}
        </p>
      </div>

      {/* Final Comforting Closing Message Card */}
      <div id="final-closing-message-card" className="bg-[#8B9A84] text-white p-8 rounded-3xl border border-[#E5DACE] shadow-md space-y-4 relative overflow-hidden">
        <div className="absolute -bottom-4 -right-4 text-8xl opacity-15 select-none">
          🕊️
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-amber-200 uppercase tracking-widest relative z-10 font-sans">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{t.section4.closingMessageTitle}</span>
        </div>

        <p className="font-serif italic text-lg md:text-2xl text-white leading-relaxed relative z-10 max-w-3xl">
          "{t.section4.closingMessage}"
        </p>

        <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-xs text-amber-100 font-sans relative z-10 font-semibold">
          <Heart className="w-4 h-4 fill-amber-300 text-amber-300" />
          <span>Counselor Kaycee (Lê Nguyễn Ngọc Bích) luôn sẵn sàng lắng nghe bạn tại ReHeal</span>
        </div>
      </div>

      {/* Rating & Review Form Box */}
      <div className="bg-[#FAF3EB] rounded-3xl p-6 md:p-8 border border-[#E5DACE] shadow-sm space-y-6">
        <h3 className="font-serif font-bold text-xl text-[#6D4C3D] flex items-center gap-2">
          <Star className="w-5 h-5 text-[#A67C52] fill-[#A67C52]" />
          <span>{t.section4.ratingTitle}</span>
        </h3>

        {hasSubmitted ? (
          <div className="p-4 rounded-2xl bg-white border border-[#E5DACE] text-[#6D4C3D] text-xs font-bold text-center font-sans">
            🎉 Cảm ơn bạn đã gửi đánh giá chân thành! Lời nhắn của bạn đã xuất hiện trên hệ thống ReHeal.
          </div>
        ) : (
          <form onSubmit={handleSubmitReview} className="space-y-4 font-sans">
            {/* Star selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#6D4C3D]">Chọn số sao:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRatingInput(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= ratingInput
                          ? 'text-[#A67C52] fill-[#A67C52]'
                          : 'text-[#E5DACE]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment Text Box */}
            <div>
              <textarea
                rows={3}
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder={t.section4.yourFeedback}
                className="w-full p-4 bg-white border border-[#E5DACE] rounded-2xl text-xs md:text-sm text-[#4A3F35] focus:outline-none focus:border-[#A67C52] shadow-inner"
              />
            </div>

            <button
              id="submit-feedback-btn"
              type="submit"
              className="px-6 py-3 bg-[#A67C52] hover:bg-[#8E633B] text-white font-bold text-xs rounded-full shadow-sm flex items-center gap-2 transition-all font-sans"
            >
              <Send className="w-4 h-4" />
              <span>{t.section4.submitFeedback}</span>
            </button>
          </form>
        )}

        {/* Public Reviews List */}
        <div className="space-y-4 pt-4 border-t border-[#E5DACE]">
          <h4 className="font-serif font-bold text-base text-[#6D4C3D]">
            {t.section4.reviewsTitle}
          </h4>

          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-white border border-[#E5DACE] space-y-2 font-sans">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{rev.userAvatar}</span>
                    <span className="font-bold text-xs text-[#6D4C3D]">{rev.userName}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#A67C52] fill-[#A67C52]" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#4A3F35] leading-relaxed">
                  "{rev.message}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
