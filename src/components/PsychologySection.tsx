import React, { useState } from 'react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import { psychologyArticles, featuredHealingQuotes, animalMascots, groundingSteps } from '../data/psychologyContent';
import { HeartHandshake, Sparkles, Heart, ChevronDown, ChevronUp, BookOpen, Filter, CheckCircle2, ShieldCheck, Activity } from 'lucide-react';

interface PsychologySectionProps {
  currentLanguage: Language;
}

export const PsychologySection: React.FC<PsychologySectionProps> = ({ currentLanguage }) => {
  const t = getTranslation(currentLanguage);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>('emotional-regulation');
  const [activeGroundingStep, setActiveGroundingStep] = useState<number>(1);
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});

  const toggleExpand = (id: string) => {
    setExpandedArticleId(expandedArticleId === id ? null : id);
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categories = [
    { id: 'all', nameVi: 'Tất cả bài viết', nameEn: 'All Articles' },
    { id: 'emotions', nameVi: 'Cảm Xúc & Lo Âu', nameEn: 'Emotions & Anxiety' },
    { id: 'burnout', nameVi: 'Áp Lực & Burnout', nameEn: 'Stress & Burnout' },
    { id: 'relationships', nameVi: 'Ranh Giới Mối Quan Hệ', nameEn: 'Relationships & Boundaries' },
    { id: 'healing', nameVi: 'Chữa Lành & Tự Tin', nameEn: 'Healing & Confidence' },
  ];

  const filteredArticles = selectedCategory === 'all'
    ? psychologyArticles
    : psychologyArticles.filter((a) => a.category === selectedCategory);

  const dailyChecklist = [
    { id: 'c1', vi: 'Uống 1 ngụm nước ấm & hít thở sâu 3 nhịp', en: 'Sip warm water & take 3 deep breaths' },
    { id: 'c2', vi: 'Thả lỏng đôi vai, thả lỏng vòm họng', en: 'Relax shoulders and release tension' },
    { id: 'c3', vi: 'Không dán mắt vào điện thoại 30 phút trước ngủ', en: 'No screen time 30 mins before sleep' },
    { id: 'c4', vi: 'Viết ra 3 điều nhỏ bé biết ơn trong ngày', en: 'Note 3 small things you are grateful for' },
    { id: 'c5', vi: 'Dành 10 phút đi dạo hoặc lắng nghe cơ thể', en: 'Take a 10-minute walk or listen to body' },
  ];

  return (
    <section id="sections" className="py-8 my-6 space-y-12">
      {/* Header Banner */}
      <div className="space-y-3 bg-[#FAF3EB] p-6 md:p-8 rounded-3xl border border-[#E5DACE] shadow-sm">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-xs font-bold uppercase tracking-wider font-sans">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t.section1.badge} • ReHeal Psychology Hub</span>
        </div>
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-[#6D4C3D] leading-tight">
          {t.section1.title}
        </h2>
        <p className="text-[#8E8271] text-sm md:text-base font-sans max-w-2xl leading-relaxed">
          {t.section1.subtitle}. Mỗi phần bên dưới được thiết kế chi tiết nhằm cung cấp kiến thức tâm lý học thực hành, kỹ thuật tự ứng phó và bài tập hỗ trợ chữa lành.
        </p>

        {/* Category Filters */}
        <div className="pt-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-sans transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#A67C52] text-white shadow-sm'
                  : 'bg-white border border-[#E5DACE] text-[#6D4C3D] hover:bg-[#F4EDE4]'
              }`}
            >
              <Filter className="w-3 h-3 opacity-70" />
              <span>{currentLanguage === 'vi' ? cat.nameVi : cat.nameEn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* SECTION PART 1: Featured Healing Quotes */}
      <div id="part-healing-quotes" className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase text-[#A67C52] tracking-wider flex items-center gap-2 font-sans">
            <Sparkles className="w-4 h-4 text-[#A67C52]" />
            <span>Phần 1: Thông Điệp Chữa Lành Từng Ngày</span>
          </h3>
          <span className="text-[11px] text-[#8E8271] font-serif italic">Góc tĩnh lặng cho tâm hồn</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredHealingQuotes.map((q) => (
            <div
              key={q.id}
              className={`p-5 rounded-3xl shadow-sm border transition-all hover:shadow-md ${q.style}`}
            >
              <div className="text-xl mb-2">🌿</div>
              <blockquote className="font-serif text-sm font-medium leading-relaxed mb-3">
                "{currentLanguage === 'vi' ? q.quoteVi : q.quoteEn}"
              </blockquote>
              <div className="text-[11px] font-sans font-bold opacity-80 flex items-center gap-1">
                <Heart className="w-3 h-3 fill-current text-[#A67C52]" />
                <span>{currentLanguage === 'vi' ? q.authorVi : q.authorEn}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION PART 2: Emergency 5-4-3-2-1 Grounding Tool */}
      <div id="part-grounding-tool" className="bg-[#8B9A84] text-white p-6 md:p-8 rounded-3xl border border-[#E5DACE] shadow-md space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/20 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider font-sans mb-2">
              <Activity className="w-3.5 h-3.5 text-amber-200" />
              <span>Sơ Cứu Tâm Lý Cấp Tốc (First Aid)</span>
            </div>
            <h3 className="font-serif font-bold text-2xl md:text-3xl text-white">
              Kỹ Thuật Định Tâm 5-4-3-2-1 (Grounding Technique)
            </h3>
            <p className="text-white/80 text-sm font-sans mt-1">
              Khi lo âu, tim đập nhanh hoặc suy nghĩ dồn dập, hãy dùng 5 giác quan để kéo tâm trí quay về với thực tại an toàn.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full border border-white/20 shrink-0">
            {groundingSteps.map((s) => (
              <button
                key={s.step}
                onClick={() => setActiveGroundingStep(s.step)}
                className={`w-9 h-9 rounded-full font-bold text-xs transition-all flex items-center justify-center ${
                  activeGroundingStep === s.step
                    ? 'bg-white text-[#8B9A84] shadow-md scale-110'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                {s.count}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Grounding Step Card */}
        {(() => {
          const stepData = groundingSteps.find((s) => s.step === activeGroundingStep) || groundingSteps[0];
          return (
            <div className="bg-white/15 backdrop-blur-sm p-6 rounded-2xl border border-white/30 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl shrink-0 shadow-inner">
                {stepData.icon}
              </div>
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2 text-xs uppercase font-bold text-amber-200 font-sans tracking-widest">
                  <span>Bước {stepData.step}: Gọi tên {stepData.count} điều</span>
                  <span>•</span>
                  <span>{currentLanguage === 'vi' ? stepData.senseVi : stepData.senseEn}</span>
                </div>
                <h4 className="font-serif font-bold text-lg text-white">
                  {currentLanguage === 'vi' ? stepData.senseVi : stepData.senseEn}
                </h4>
                <p className="text-white/90 text-sm leading-relaxed font-sans">
                  {currentLanguage === 'vi' ? stepData.descVi : stepData.descEn}
                </p>
              </div>
            </div>
          );
        })()}
      </div>

      {/* SECTION PART 3: Detailed Psychology Articles Vertical Stream */}
      <div id="part-psychology-articles" className="space-y-6">
        <div className="flex items-center justify-between border-b border-[#E5DACE] pb-3">
          <h3 className="text-xs font-bold uppercase text-[#A67C52] tracking-wider flex items-center gap-2 font-sans">
            <HeartHandshake className="w-4 h-4 text-[#A67C52]" />
            <span>Phần 2: Danh Sách Bài Viết Tâm Lý Học & Chữa Lành</span>
          </h3>
          <span className="text-xs text-[#8E8271] font-sans font-medium">
            Hiển thị {filteredArticles.length} bài viết
          </span>
        </div>

        {/* Vertical stream of comprehensive articles */}
        <div className="space-y-8">
          {filteredArticles.map((article) => {
            const mascot = animalMascots.find((m) => m.id === article.mascotId) || animalMascots[0];
            const isExpanded = expandedArticleId === article.id;

            return (
              <article
                key={article.id}
                id={`article-card-${article.id}`}
                className="bg-white rounded-3xl p-6 md:p-8 border border-[#E5DACE] shadow-sm space-y-5 hover:border-[#A67C52]/50 transition-all"
              >
                {/* Header row with badges */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-xs font-bold font-sans">
                      {currentLanguage === 'vi' ? article.tagVi : article.tagEn}
                    </span>
                    <span className="text-xs text-[#8E8271] font-sans">
                      • {currentLanguage === 'vi' ? article.readTimeVi : article.readTimeEn}
                    </span>
                  </div>

                  {/* Animal Lead Badge */}
                  <div className="flex items-center gap-2 bg-[#F4EDE4] px-3.5 py-1 rounded-full border border-[#E5DACE] text-xs text-[#6D4C3D] font-medium font-sans">
                    <span className="text-lg">{mascot.avatar}</span>
                    <span>Đồng hành cùng <strong>{currentLanguage === 'vi' ? mascot.nameVi : mascot.nameEn}</strong></span>
                  </div>
                </div>

                {/* Article Title & Summary */}
                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-2xl md:text-3xl text-[#6D4C3D]">
                    {currentLanguage === 'vi' ? article.titleVi : article.titleEn}
                  </h4>
                  <p className="text-[#8E8271] text-sm md:text-base font-sans leading-relaxed">
                    {currentLanguage === 'vi' ? article.summaryVi : article.summaryEn}
                  </p>
                </div>

                {/* Practical 1-2-3 Action Steps Box */}
                <div className="bg-[#FAF3EB] p-4 md:p-5 rounded-2xl border border-[#E5DACE] space-y-2.5">
                  <p className="text-xs font-bold text-[#A67C52] uppercase tracking-wider font-sans flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#A67C52]" />
                    <span>Kỹ Thuật Thực Hành Ứng Dụng Ngay:</span>
                  </p>
                  <ul className="space-y-2 text-xs md:text-sm text-[#4A3F35] font-sans">
                    {(currentLanguage === 'vi' ? article.practicalStepsVi : article.practicalStepsEn).map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#A67C52] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Expanded Full Article Content */}
                {isExpanded && (
                  <div className="pt-4 border-t border-[#E5DACE] text-[#4A3F35] text-sm md:text-base font-sans leading-relaxed space-y-4 whitespace-pre-line bg-[#FDF8F5] p-5 rounded-2xl">
                    <div className="font-serif italic text-base text-[#6D4C3D] border-l-2 border-[#A67C52] pl-3 mb-2">
                      "{currentLanguage === 'vi' ? mascot.quoteVi : mascot.quoteEn}"
                    </div>
                    {currentLanguage === 'vi' ? article.contentVi : article.contentEn}
                  </div>
                )}

                {/* Read More / Toggle Button */}
                <div className="pt-2 flex items-center justify-between border-t border-[#FAF3EB]">
                  <button
                    id={`article-toggle-btn-${article.id}`}
                    onClick={() => toggleExpand(article.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A67C52] hover:text-[#8E633B] font-sans transition-colors"
                  >
                    <span>{isExpanded ? 'Thu gọn bài viết' : 'Đọc toàn bộ nội dung & góc nhìn chuyên sâu...'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  <span className="text-[11px] text-[#8E8271] font-sans">ReHeal Psychology Content</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* SECTION PART 4: Daily Self-Care Checklist */}
      <div id="part-daily-checklist" className="bg-[#FAF3EB] p-6 md:p-8 rounded-3xl border border-[#E5DACE] shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#A67C52] uppercase tracking-wider font-sans">
          <CheckCircle2 className="w-4 h-4 text-[#A67C52]" />
          <span>Phần 3: Checklist Tự Chăm Sóc Sức Khỏe Tinh Thần Mỗi Ngày</span>
        </div>
        <h3 className="font-serif font-bold text-2xl text-[#6D4C3D]">
          Những Hành Động Nhỏ Dịu Dàng Cho Tâm Hồn
        </h3>
        <p className="text-[#8E8271] text-sm font-sans">
          Tích chọn từng việc nhỏ khi bạn hoàn thành trong ngày để ghi nhận sự nỗ lực của chính mình:
        </p>

        <div className="space-y-2.5 pt-2">
          {dailyChecklist.map((item) => {
            const isChecked = !!checkedItems[item.id];
            return (
              <button
                key={item.id}
                onClick={() => toggleChecklist(item.id)}
                className={`w-full p-3.5 rounded-2xl border text-left font-sans text-xs md:text-sm transition-all flex items-center justify-between ${
                  isChecked
                    ? 'bg-[#E5DACE] border-[#A67C52] text-[#6D4C3D] font-bold shadow-inner'
                    : 'bg-white border-[#E5DACE] text-[#4A3F35] hover:bg-[#FDF8F5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    isChecked ? 'bg-[#A67C52] border-[#A67C52] text-white' : 'border-[#E5DACE] bg-white'
                  }`}>
                    {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span>{currentLanguage === 'vi' ? item.vi : item.en}</span>
                </div>
                <span className="text-[10px] text-[#8E8271] uppercase tracking-wider">
                  {isChecked ? 'Đã hoàn thành' : 'Chưa chọn'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
