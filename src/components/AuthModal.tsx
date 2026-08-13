import React, { useState } from 'react';
import { Language, UserProfile, AuthProvider } from '../types';
import { getTranslation } from '../data/translations';
import { counselorProfile } from '../data/chatAssets';
import { X, ShieldCheck, Sparkles } from 'lucide-react';

interface AuthModalProps {
  currentLanguage: Language;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  currentLanguage,
  onClose,
  onLoginSuccess,
}) => {
  const t = getTranslation(currentLanguage);

  const [activeTab, setActiveTab] = useState<AuthProvider>('google');
  const [emailInput, setEmailInput] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>('');
  const [phoneInput, setPhoneInput] = useState<string>('');

  const handleLogin = (provider: AuthProvider) => {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    const userName = nameInput.trim() || `User_${randomId}`;
    const userEmail = emailInput.trim() || `user_${randomId}@reheal.app`;
    const userHandle = `@reheal_soul_${randomId}`;

    const newUser: UserProfile = {
      id: `usr_${randomId}`,
      name: userName,
      email: userEmail,
      handle: userHandle,
      avatar: ['🌿', '🌸', '🍂', '☕', '🐱', '🦊', '🐻'][Math.floor(Math.random() * 7)],
      provider,
    };

    onLoginSuccess(newUser);
    onClose();
  };

  const handleLoginAsKaycee = () => {
    const kayceeUser: UserProfile = {
      id: 'usr_kaycee_owner',
      name: 'Counselor Kaycee',
      email: counselorProfile.email,
      handle: '@counselor_kaycee',
      avatar: '👩‍⚕️',
      provider: 'email',
      isCounselor: true,
    };

    onLoginSuccess(kayceeUser);
    onClose();
  };

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF3EB] rounded-3xl max-w-md w-full p-6 md:p-8 space-y-6 border border-[#E5DACE] shadow-xl relative animate-in fade-in zoom-in duration-200">
        <button
          id="close-auth-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#E5DACE] text-[#6D4C3D] hover:bg-[#D8C7B7] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#A67C52] text-white flex items-center justify-center font-serif font-bold text-2xl shadow-sm">
            K
          </div>
          <h3 className="font-serif font-bold text-2xl text-[#6D4C3D]">
            {t.nav.login} ReHeal Space
          </h3>
          <p className="text-xs text-[#8E8271] font-sans">
            Bảo mật 100% giữa bạn và Counselor Kaycee
          </p>
        </div>

        {/* Auth Provider Tabs */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-[#E5DACE]/60 rounded-full font-sans">
          {(['google', 'email', 'phone', 'facebook'] as AuthProvider[]).map((prov) => (
            <button
              key={prov}
              id={`auth-tab-${prov}`}
              onClick={() => setActiveTab(prov)}
              className={`py-1.5 text-[11px] font-bold rounded-full capitalize transition-all ${
                activeTab === prov
                  ? 'bg-[#A67C52] text-white shadow-sm'
                  : 'text-[#6D4C3D] hover:bg-[#E5DACE]'
              }`}
            >
              {prov}
            </button>
          ))}
        </div>

        {/* Form Inputs based on provider */}
        <div className="space-y-3 font-sans">
          {activeTab === 'google' && (
            <button
              id="auth-login-google-btn"
              onClick={() => handleLogin('google')}
              className="w-full py-3 bg-white hover:bg-[#FDF8F5] text-[#4A3F35] font-bold text-xs rounded-full border border-[#E5DACE] flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span className="text-base">🌐</span>
              Đăng nhập nhanh bằng Google Account
            </button>
          )}

          {activeTab === 'facebook' && (
            <button
              id="auth-login-facebook-btn"
              onClick={() => handleLogin('facebook')}
              className="w-full py-3 bg-[#1877F2] hover:opacity-90 text-white font-bold text-xs rounded-full flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span className="text-base">📘</span>
              Đăng nhập bằng Facebook
            </button>
          )}

          {activeTab === 'email' && (
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-[#6D4C3D]">Tên của bạn</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Ví dụ: Minh Anh"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5DACE] rounded-full text-xs text-[#4A3F35] focus:outline-none focus:border-[#A67C52]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#6D4C3D]">Email</label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5DACE] rounded-full text-xs text-[#4A3F35] focus:outline-none focus:border-[#A67C52]"
                />
              </div>
              <button
                id="auth-login-email-submit-btn"
                onClick={() => handleLogin('email')}
                className="w-full py-2.5 bg-[#A67C52] text-white font-bold text-xs rounded-full shadow-sm hover:bg-[#8E633B]"
              >
                Tiếp tục với Email
              </button>
            </div>
          )}

          {activeTab === 'phone' && (
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-[#6D4C3D]">Số điện thoại</label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="0912 345 678"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5DACE] rounded-full text-xs text-[#4A3F35] focus:outline-none focus:border-[#A67C52]"
                />
              </div>
              <button
                id="auth-login-phone-submit-btn"
                onClick={() => handleLogin('phone')}
                className="w-full py-2.5 bg-[#A67C52] text-white font-bold text-xs rounded-full shadow-sm hover:bg-[#8E633B]"
              >
                Gửi mã OTP qua SĐT
              </button>
            </div>
          )}
        </div>

        {/* Security Notice */}
        <div className="bg-white p-3.5 rounded-2xl border border-[#E5DACE] flex items-start gap-2 text-[11px] text-[#8E8271] font-sans">
          <ShieldCheck className="w-4 h-4 text-[#A67C52] shrink-0 mt-0.5" />
          <span>Lịch sử trò chuyện được bảo mật mã hóa riêng giữa bạn và Counselor Kaycee.</span>
        </div>

        {/* Counselor Login Switch */}
        <div className="pt-3 border-t border-[#E5DACE] text-center font-sans">
          <button
            id="login-as-kaycee-btn"
            onClick={handleLoginAsKaycee}
            className="w-full py-2 bg-[#6D4C3D] text-white hover:bg-[#583C2F] text-xs font-bold rounded-full flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            Đăng nhập Chế độ Kaycee ({counselorProfile.email})
          </button>
        </div>
      </div>
    </div>
  );
};
