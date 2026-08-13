import React from 'react';
import { Language, UserProfile } from '../types';
import { getTranslation } from '../data/translations';
import { counselorProfile } from '../data/chatAssets';
import { 
  Home, 
  BookOpen, 
  Sparkles, 
  MessageCircleHeart, 
  MessageSquare, 
  Globe, 
  UserCheck, 
  ShieldCheck, 
  LogIn, 
  LogOut,
  Heart
} from 'lucide-react';

interface SidebarProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onToggleCounselorMode: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentLanguage,
  onLanguageChange,
  activeSection,
  onNavigate,
  currentUser,
  onOpenAuth,
  onLogout,
  onToggleCounselorMode,
}) => {
  const t = getTranslation(currentLanguage);

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'intro', label: t.nav.intro, icon: BookOpen },
    { id: 'sections', label: t.nav.sections, icon: Sparkles, badge: 'Chi tiết' },
    { id: 'chat', label: t.nav.chat, icon: MessageCircleHeart, badge: 'Kaycee' },
    { id: 'feedback', label: t.nav.feedback, icon: MessageSquare },
  ];

  const isKaycee = currentUser?.email === counselorProfile.email;

  return (
    <aside id="sidebar-container" className="w-full lg:w-64 bg-[#F4EDE4] text-[#4A3F35] border-r border-[#E5DACE] p-6 flex flex-col justify-between shrink-0 shadow-sm z-30 min-h-screen">
      <div className="space-y-6">
        {/* Brand Header */}
        <div id="brand-header" className="flex items-center gap-3 pb-4 border-b border-[#E5DACE]">
          <div id="brand-logo-badge" className="w-10 h-10 bg-[#A67C52] rounded-full flex items-center justify-center text-white italic font-bold font-serif text-xl shadow-sm">
            K
          </div>
          <div>
            <h1 id="brand-title" className="font-serif font-bold text-2xl tracking-tight text-[#6D4C3D]">
              ReHeal
            </h1>
            <p id="brand-subtitle" className="text-xs text-[#8E8271] font-sans flex items-center gap-1">
              <Heart className="w-3 h-3 text-[#A67C52]" />
              Mental Health & Healing
            </p>
          </div>
        </div>

        {/* Language Switcher */}
        <div id="language-switcher-container" className="bg-[#E5DACE]/40 p-1.5 rounded-2xl border border-[#E5DACE] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#8E8271] px-2 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#A67C52]" />
            {t.nav.switchLanguage}:
          </span>
          <div className="flex bg-white/70 p-0.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider">
            <button
              id="lang-btn-vi"
              onClick={() => onLanguageChange('vi')}
              className={`px-3 py-1 rounded-full transition-all text-xs ${
                currentLanguage === 'vi'
                  ? 'bg-[#A67C52] text-white shadow-sm'
                  : 'text-[#8E8271] hover:text-[#6D4C3D]'
              }`}
            >
              VI
            </button>
            <button
              id="lang-btn-en"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 rounded-full transition-all text-xs ${
                currentLanguage === 'en'
                  ? 'bg-[#A67C52] text-white shadow-sm'
                  : 'text-[#8E8271] hover:text-[#6D4C3D]'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav id="sidebar-navigation" className="space-y-1.5">
          <p className="text-[11px] font-bold text-[#A67C52] uppercase tracking-wider px-3 mb-2 font-sans">
            Mục lục chính / Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 text-left ${
                  isActive
                    ? 'bg-[#E5DACE] text-[#6D4C3D] shadow-sm font-bold translate-x-1'
                    : 'text-[#6D4C3D]/80 hover:bg-[#E5DACE]/60 hover:text-[#6D4C3D]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#A67C52]' : 'text-[#8E8271]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FDF8F5] text-[#A67C52] border border-[#E5DACE]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User / Counselor Profile Footer Card */}
      <div id="sidebar-user-footer" className="mt-6 pt-4 border-t border-[#E5DACE] space-y-3">
        {currentUser ? (
          <div id="user-profile-card" className="bg-white/80 p-3.5 rounded-2xl border border-[#E5DACE] space-y-2 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#E5DACE] flex items-center justify-center text-lg shadow-sm">
                  {currentUser.avatar}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-[#6D4C3D] truncate flex items-center gap-1">
                    {currentUser.name}
                    {isKaycee && <ShieldCheck className="w-3.5 h-3.5 text-[#A67C52] shrink-0" />}
                  </p>
                  <p className="text-[10px] text-[#8E8271] truncate">
                    {currentUser.handle}
                  </p>
                </div>
              </div>
              <button
                id="logout-btn"
                onClick={onLogout}
                title={t.nav.logout}
                className="p-1.5 rounded-lg text-[#8E8271] hover:text-[#6D4C3D] hover:bg-[#E5DACE] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Counselor Mode Switcher */}
            <div className="pt-2 border-t border-[#E5DACE] flex items-center justify-between text-[11px]">
              <span className="text-[#8E8271] flex items-center gap-1">
                <UserCheck className="w-3 h-3 text-[#A67C52]" />
                {isKaycee ? 'Quyền Counselor Kaycee' : 'Tài khoản người dùng'}
              </span>
              <button
                id="toggle-counselor-mode-btn"
                onClick={onToggleCounselorMode}
                className="text-[10px] font-bold text-[#A67C52] underline hover:text-[#6D4C3D]"
              >
                {isKaycee ? 'Chuyển về User' : 'Đóng vai Kaycee'}
              </button>
            </div>
          </div>
        ) : (
          <div id="guest-login-prompt" className="bg-white/80 p-3.5 rounded-2xl border border-[#E5DACE] text-center space-y-2 shadow-sm">
            <p className="text-xs text-[#6D4C3D] font-medium">
              Đăng nhập để trò chuyện riêng cùng Kaycee
            </p>
            <button
              id="sidebar-login-btn"
              onClick={onOpenAuth}
              className="w-full py-2 bg-[#A67C52] hover:bg-[#8E633B] text-white font-semibold rounded-full text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <LogIn className="w-3.5 h-3.5" />
              {t.nav.login}
            </button>
          </div>
        )}

        <div className="text-center text-[10px] text-[#8E8271] font-sans">
          ReHeal • Created with ❤️ by Kaycee
        </div>
      </div>
    </aside>
  );
};
