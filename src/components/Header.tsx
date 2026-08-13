import React from 'react';
import { Language, UserProfile } from '../types';
import { getTranslation } from '../data/translations';
import { Globe, LogIn, Menu, Heart } from 'lucide-react';
import { counselorProfile } from '../data/chatAssets';

interface HeaderProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  currentUser,
  onOpenAuth,
  onToggleSidebar,
}) => {
  const t = getTranslation(currentLanguage);

  return (
    <>
      {/* Mobile Top Navigation Header */}
      <header id="mobile-header-bar" className="lg:hidden bg-[#F4EDE4] text-[#4A3F35] px-4 py-3 border-b border-[#E5DACE] sticky top-0 z-40 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            id="mobile-sidebar-toggle-btn"
            onClick={onToggleSidebar}
            className="p-2 rounded-xl bg-[#E5DACE] text-[#6D4C3D] hover:bg-[#D8C7B7]"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#A67C52] rounded-full flex items-center justify-center text-white font-serif font-bold text-sm">
              K
            </div>
            <span className="font-serif font-bold text-lg text-[#6D4C3D]">ReHeal</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Language Switcher Badge */}
          <button
            id="mobile-lang-switch-btn"
            onClick={() => onLanguageChange(currentLanguage === 'vi' ? 'en' : 'vi')}
            className="px-2.5 py-1 rounded-full bg-white/80 border border-[#E5DACE] text-xs font-semibold text-[#8E8271] flex items-center gap-1 shadow-sm"
          >
            <Globe className="w-3 h-3 text-[#A67C52]" />
            {currentLanguage.toUpperCase()}
          </button>

          {/* User / Auth */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 bg-white/80 px-2.5 py-1 rounded-full border border-[#E5DACE] text-xs text-[#6D4C3D] shadow-sm">
              <span>{currentUser.avatar}</span>
              <span className="font-medium max-w-[80px] truncate">{currentUser.name}</span>
            </div>
          ) : (
            <button
              id="mobile-login-btn"
              onClick={onOpenAuth}
              className="px-3 py-1 bg-[#A67C52] text-white font-medium rounded-full text-xs flex items-center gap-1 shadow-sm hover:bg-[#8E633B]"
            >
              <LogIn className="w-3 h-3" />
              {t.nav.login}
            </button>
          )}
        </div>
      </header>

      {/* Desktop Header Banner */}
      <header id="desktop-top-header" className="hidden lg:flex h-16 px-8 items-center justify-between border-b border-[#E5DACE] bg-white/40 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-serif italic font-medium text-[#6D4C3D]">
            Welcome Home, Soul.
          </h2>
          <span className="text-xs bg-[#F1E4D1] text-[#A67C52] px-3 py-1 rounded-full font-bold uppercase tracking-wider font-sans">
            ReHeal Space
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-sans text-[#8E8271] uppercase tracking-widest font-bold">
              Counselor
            </p>
            <p className="text-sm font-bold text-[#6D4C3D] font-serif">
              {counselorProfile.name}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-[#A67C52] p-0.5 shadow-sm bg-[#E5DACE] flex items-center justify-center text-lg">
            {counselorProfile.avatar}
          </div>
        </div>
      </header>
    </>
  );
};
