import React, { useState, useEffect } from 'react';
import { Language, UserProfile } from './types';
import { counselorProfile } from './data/chatAssets';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { PsychologySection } from './components/PsychologySection';
import { QuizSection } from './components/QuizSection';
import { ChatSection } from './components/ChatSection';
import { FeedbackSection } from './components/FeedbackSection';
import { FooterSection } from './components/FooterSection';
import { AuthModal } from './components/AuthModal';
import { AudioCallModal } from './components/AudioCallModal';
import { FinishedSessionModal } from './components/FinishedSessionModal';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('vi');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showCallModal, setShowCallModal] = useState<boolean>(false);
  const [showFinishedModal, setShowFinishedModal] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Restore user session from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('kaycee_mind_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        // Fallback
      }
    }
  }, []);

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem('kaycee_mind_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('kaycee_mind_user');
  };

  const handleToggleCounselorMode = () => {
    if (currentUser?.email === counselorProfile.email) {
      // Revert to normal user
      const normalUser: UserProfile = {
        id: 'usr_demo_user',
        name: 'Minh Anh',
        email: 'minhanh@example.com',
        handle: '@minh_anh_healing',
        avatar: '🌸',
        provider: 'google',
      };
      setCurrentUser(normalUser);
      localStorage.setItem('kaycee_mind_user', JSON.stringify(normalUser));
    } else {
      // Switch to Kaycee counselor
      const kayceeUser: UserProfile = {
        id: 'usr_kaycee_owner',
        name: 'Counselor Kaycee',
        email: counselorProfile.email,
        handle: '@counselor_kaycee',
        avatar: '👩‍⚕️',
        provider: 'email',
        isCounselor: true,
      };
      setCurrentUser(kayceeUser);
      localStorage.setItem('kaycee_mind_user', JSON.stringify(kayceeUser));
    }
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileSidebarOpen(false);

    // Smooth scroll to section element if exists
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F5] text-[#4A3F35] font-sans flex flex-col lg:flex-row antialiased selection:bg-[#E5DACE] selection:text-[#6D4C3D]">
      {/* Mobile Top Navigation Bar */}
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        currentUser={currentUser}
        onOpenAuth={() => setShowAuthModal(true)}
        onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
      />

      {/* Main Left Sidebar (Fixed on Desktop, Collapsible Drawer on Mobile) */}
      <div className={`fixed inset-0 z-40 lg:relative lg:z-auto transition-transform duration-300 ${
        mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div 
          className="fixed inset-0 bg-black/50 lg:hidden" 
          onClick={() => setMobileSidebarOpen(false)} 
        />
        <div className="relative z-10 h-full">
          <Sidebar
            currentLanguage={currentLanguage}
            onLanguageChange={setCurrentLanguage}
            activeSection={activeSection}
            onNavigate={handleNavigate}
            currentUser={currentUser}
            onOpenAuth={() => setShowAuthModal(true)}
            onLogout={handleLogout}
            onToggleCounselorMode={handleToggleCounselorMode}
          />
        </div>
      </div>

      {/* Main Single Page Content Area */}
      <main className="flex-1 max-w-5xl mx-auto px-4 md:px-8 py-6 w-full space-y-12">
        {/* Section 0: Hero / Home */}
        <HeroSection
          currentLanguage={currentLanguage}
          onNavigate={handleNavigate}
        />

        {/* Section 0.5: Lời mở đầu / Introduction */}
        <IntroSection
          currentLanguage={currentLanguage}
        />

        {/* Section 1: Thông tin Mental Health & Psychology */}
        <PsychologySection
          currentLanguage={currentLanguage}
        />

        {/* Section 2: Bài Test Cảm Xúc & Holland Assessment */}
        <QuizSection
          currentLanguage={currentLanguage}
        />

        {/* Section 3: Kênh Chat Tư Vấn Với Counselor Kaycee */}
        <ChatSection
          currentLanguage={currentLanguage}
          currentUser={currentUser}
          onOpenAuth={() => setShowAuthModal(true)}
          onStartCall={() => setShowCallModal(true)}
          onFinishSession={() => setShowFinishedModal(true)}
        />

        {/* Section 4: Phản Hồi & Lời Kết */}
        <FeedbackSection
          currentLanguage={currentLanguage}
          currentUser={currentUser}
          onOpenAuth={() => setShowAuthModal(true)}
        />

        {/* Footer Info of Kaycee */}
        <FooterSection
          currentLanguage={currentLanguage}
        />
      </main>

      {/* Modals & Overlays */}
      {showAuthModal && (
        <AuthModal
          currentLanguage={currentLanguage}
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {showCallModal && (
        <AudioCallModal
          currentLanguage={currentLanguage}
          onClose={() => setShowCallModal(false)}
        />
      )}

      {showFinishedModal && (
        <FinishedSessionModal
          currentLanguage={currentLanguage}
          onClose={() => setShowFinishedModal(false)}
        />
      )}
    </div>
  );
}
