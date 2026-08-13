import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../data/translations';
import { counselorProfile } from '../data/chatAssets';
import { PhoneOff, Mic, MicOff, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface AudioCallModalProps {
  currentLanguage: Language;
  onClose: () => void;
}

export const AudioCallModal: React.FC<AudioCallModalProps> = ({ currentLanguage, onClose }) => {
  const t = getTranslation(currentLanguage);

  const [callDuration, setCallDuration] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isSpeaker, setIsSpeaker] = useState<boolean>(true);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    const timerConnect = setTimeout(() => {
      setIsConnected(true);
    }, 1500);

    return () => clearTimeout(timerConnect);
  }, []);

  useEffect(() => {
    let interval: any = null;
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div id="audio-call-modal-overlay" className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#6D4C3D] rounded-3xl max-w-sm w-full p-8 text-center text-white space-y-8 border border-[#A67C52] shadow-2xl relative overflow-hidden font-sans">
        {/* Header Title */}
        <div className="space-y-1 relative z-10">
          <p className="text-xs text-amber-200 font-bold uppercase tracking-widest flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            ReHeal Voice Space
          </p>
          <p className="text-xs font-serif italic text-amber-100">
            {isConnected ? formatTime(callDuration) : t.section3.callingStatus}
          </p>
        </div>

        {/* Counselor Avatar & Sound Waves */}
        <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
          {isConnected && (
            <div className="absolute inset-0 rounded-full border-2 border-amber-300/40 animate-ping" />
          )}
          <div className="w-28 h-28 rounded-full bg-[#A67C52] flex items-center justify-center text-5xl shadow-xl border-4 border-white/80 relative z-10">
            👩‍⚕️
          </div>
        </div>

        {/* Name & Title */}
        <div className="space-y-1 relative z-10">
          <h3 className="font-serif font-bold text-xl text-white">
            {counselorProfile.name}
          </h3>
          <p className="text-xs text-amber-100/80">
            {currentLanguage === 'vi' ? counselorProfile.titleVi : counselorProfile.titleEn}
          </p>
        </div>

        {/* Call Actions Bar */}
        <div className="flex items-center justify-center gap-6 pt-4 relative z-10">
          <button
            id="call-mute-toggle-btn"
            onClick={() => setIsMuted(!isMuted)}
            className={`p-4 rounded-full transition-all ${
              isMuted
                ? 'bg-red-500 text-white'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          <button
            id="call-end-btn"
            onClick={onClose}
            className="p-5 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg transform hover:scale-105 transition-transform"
          >
            <PhoneOff className="w-7 h-7" />
          </button>

          <button
            id="call-speaker-toggle-btn"
            onClick={() => setIsSpeaker(!isSpeaker)}
            className={`p-4 rounded-full transition-all ${
              isSpeaker
                ? 'bg-amber-500 text-white'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            {isSpeaker ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </div>
  );
};
