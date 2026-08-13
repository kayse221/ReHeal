import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import { counselorProfile } from '../data/chatAssets';
import { Mail, Heart } from 'lucide-react';

interface FooterSectionProps {
  currentLanguage: Language;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ currentLanguage }) => {
  const t = getTranslation(currentLanguage);

  return (
    <footer id="footer" className="mt-12 space-y-6">
      <div className="bg-[#FAF3EB] text-[#4A3F35] p-6 md:p-8 rounded-3xl border border-[#E5DACE] shadow-sm space-y-6 font-sans">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Owner Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#A67C52] text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm">
                K
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#6D4C3D]">
                  {t.section4.ownerName}
                </h3>
                <p className="text-xs text-[#8E8271]">
                  {t.section4.ownerRole} • Sáng lập ReHeal
                </p>
              </div>
            </div>

            <p className="text-xs text-[#8E8271] leading-relaxed max-w-md">
              Mọi đóng góp, thắc mắc hoặc cần chia sẻ riêng, bạn luôn có thể liên hệ trực tiếp với Kaycee qua email cá nhân bên dưới.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#6D4C3D] font-medium">
              <Mail className="w-4 h-4 text-[#A67C52]" />
              <a href={`mailto:${counselorProfile.email}`} className="underline hover:text-[#A67C52]">
                {counselorProfile.email}
              </a>
            </div>
          </div>

          {/* Social Networks Links */}
          <div className="space-y-3 md:text-right">
            <p className="text-xs font-bold uppercase text-[#A67C52] tracking-wider">
              Kết nối cùng ReHeal & Kaycee
            </p>
            <div className="flex flex-wrap md:justify-end gap-2 text-xs">
              {[
                { name: 'Facebook', icon: '📘', url: '#' },
                { name: 'Instagram', icon: '📸', url: '#' },
                { name: 'Zalo', icon: '💬', url: '#' },
                { name: 'TikTok', icon: '🎵', url: '#' },
                { name: 'Podcast Chữa Lành', icon: '🎙️', url: '#' },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  className="px-3 py-1.5 rounded-full bg-white hover:bg-[#F4EDE4] text-[#6D4C3D] border border-[#E5DACE] flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>{soc.icon}</span>
                  <span>{soc.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright line matching design HTML footer */}
        <div className="pt-6 border-t border-[#E5DACE] text-xs text-[#8E8271] flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 ReHeal • Sáng lập bởi Lê Nguyễn Ngọc Bích (Kaycee)</span>
          <div className="flex items-center gap-4">
            <span>Contact: {counselorProfile.email}</span>
            <div className="flex items-center gap-1 text-[#A67C52]">
              ★ ★ ★ ★ ★
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
