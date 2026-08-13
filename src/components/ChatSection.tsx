import React, { useState, useEffect, useRef } from 'react';
import { Language, UserProfile, ChatMessage, MessageType } from '../types';
import { getTranslation } from '../data/translations';
import { counselorProfile, chatStickers, ChatSticker } from '../data/chatAssets';
import { 
  Send, 
  Mic, 
  Square, 
  Image as ImageIcon, 
  Paperclip, 
  Smile, 
  PhoneCall, 
  Heart, 
  ShieldCheck, 
  Volume2, 
  FileText,
  Sparkles
} from 'lucide-react';

interface ChatSectionProps {
  currentLanguage: Language;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onStartCall: () => void;
  onFinishSession: () => void;
}

export const ChatSection: React.FC<ChatSectionProps> = ({
  currentLanguage,
  currentUser,
  onOpenAuth,
  onStartCall,
  onFinishSession,
}) => {
  const t = getTranslation(currentLanguage);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recordingTimer, setRecordingTimer] = useState<number>(0);
  const [showStickerPicker, setShowStickerPicker] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const isKaycee = currentUser?.email === counselorProfile.email;

  useEffect(() => {
    const defaultGreeting: ChatMessage = {
      id: 'msg_greeting',
      senderId: 'usr_kaycee_owner',
      senderName: counselorProfile.name,
      senderAvatar: counselorProfile.avatar,
      isCounselor: true,
      type: 'text',
      content: t.section3.greetingMsg,
      timestamp: Date.now(),
    };

    const storedKey = `kaycee_chat_${currentUser?.id || 'guest'}`;
    const local = localStorage.getItem(storedKey);
    if (local) {
      try {
        setMessages(JSON.parse(local));
      } catch {
        setMessages([defaultGreeting]);
      }
    } else {
      setMessages([defaultGreeting]);
    }
  }, [currentUser, currentLanguage]);

  useEffect(() => {
    if (messages.length > 0) {
      const storedKey = `kaycee_chat_${currentUser?.id || 'guest'}`;
      localStorage.setItem(storedKey, JSON.stringify(messages));
    }
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentUser]);

  useEffect(() => {
    let timer: any = null;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingTimer((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingTimer(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const handleSendMessage = (type: MessageType = 'text', contentString?: string) => {
    if (!currentUser) {
      onOpenAuth();
      return;
    }

    const textToSend = contentString || inputMessage.trim();
    if (!textToSend && type === 'text') return;

    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: isKaycee ? counselorProfile.name : currentUser.name,
      senderAvatar: isKaycee ? counselorProfile.avatar : currentUser.avatar,
      isCounselor: isKaycee,
      type,
      content: textToSend,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
    setShowStickerPicker(false);

    if (!isKaycee) {
      setTimeout(() => {
        const kayceeReply: ChatMessage = {
          id: `msg_reply_${Date.now()}`,
          senderId: 'usr_kaycee_owner',
          senderName: counselorProfile.name,
          senderAvatar: counselorProfile.avatar,
          isCounselor: true,
          type: 'text',
          content: currentLanguage === 'vi' 
            ? 'Kaycee đã nhận được chia sẻ của bạn. Mình đang ở đây cùng bạn, hãy cứ thong thả nói tiếp nhé!'
            : "I received your message. I am right here with you, please take your time and continue whenever you're ready!",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, kayceeReply]);
      }, 2000);
    }
  };

  const handleSendSticker = (sticker: ChatSticker) => {
    handleSendMessage('sticker', sticker.url);
  };

  const handleVoiceRecordToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
    } else {
      setIsRecording(false);
      const voiceMsgContent = `Voice message (${recordingTimer}s)`;
      handleSendMessage('voice', voiceMsgContent);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isImage: boolean) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const fileUrl = reader.result as string;
        handleSendMessage(isImage ? 'image' : 'file', fileUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="chat" className="py-8 my-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F1E4D1] text-[#A67C52] text-xs font-bold uppercase tracking-wider font-sans">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.section3.badge} • ReHeal Counseling</span>
        </div>
        <h2 className="font-serif font-bold text-2xl md:text-4xl text-[#6D4C3D]">
          {t.section3.title}
        </h2>
        <p className="text-[#8E8271] text-sm md:text-base font-sans">
          {t.section3.subtitle}
        </p>
      </div>

      {/* Main Chat Card Container matching design specification */}
      <div className="bg-white rounded-3xl border border-[#E5DACE] shadow-lg overflow-hidden flex flex-col h-[620px]">
        
        {/* Chat Top Bar */}
        <div className="p-4 border-b border-[#E5DACE] flex items-center justify-between bg-[#FDF8F5]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#E5DACE] flex items-center justify-center text-sm shadow-sm border border-[#A67C52]">
              👩‍⚕️
            </div>
            <div>
              <p className="text-xs font-bold leading-none text-[#6D4C3D] font-serif">Counselor Kaycee</p>
              <p className="text-[10px] text-green-600 flex items-center gap-1 font-sans mt-0.5">● Online</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="start-audio-call-btn"
              onClick={onStartCall}
              className="px-3.5 py-1.5 bg-[#A67C52] hover:bg-[#8E633B] text-white font-bold text-xs rounded-full flex items-center gap-1.5 shadow-sm font-sans transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{t.section3.callBtn}</span>
            </button>
          </div>
        </div>

        {/* Security Banner */}
        <div className="bg-[#FAF3EB] px-4 py-2 text-[11px] text-[#6D4C3D] font-medium text-center border-b border-[#E5DACE] flex items-center justify-center gap-1.5 font-sans">
          <ShieldCheck className="w-3.5 h-3.5 text-[#A67C52]" />
          <span>{t.section3.authSecurity}</span>
        </div>

        {/* Messages Feed Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-[#FDF8F5]/30">
          {messages.map((msg) => {
            const isMe = currentUser ? msg.senderId === currentUser.id : false;

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-2.5 max-w-[85%] sm:max-w-[75%] ${
                  isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-[#E5DACE] flex items-center justify-center text-sm shrink-0 border border-[#A67C52]">
                  {msg.senderAvatar}
                </div>

                {/* Bubble */}
                <div className={`space-y-1 ${isMe ? 'items-end text-right' : 'items-start'}`}>
                  <p className="text-[10px] text-[#8E8271] font-bold px-1 font-sans">
                    {msg.senderName}
                  </p>

                  <div
                    className={`p-4 rounded-2xl text-xs md:text-sm shadow-sm space-y-1.5 border border-[#E5DACE] ${
                      isMe
                        ? 'bg-[#A67C52] text-white rounded-tr-none'
                        : 'bg-[#F4EDE4] text-[#4A3F35] rounded-tl-none'
                    }`}
                  >
                    {msg.type === 'text' && (
                      <p className="whitespace-pre-wrap leading-relaxed font-sans">{msg.content}</p>
                    )}

                    {msg.type === 'image' && (
                      <img
                        src={msg.content}
                        alt="attachment"
                        className="max-w-full rounded-xl max-h-48 object-cover border border-[#E5DACE]"
                      />
                    )}

                    {msg.type === 'sticker' && (
                      <div className="p-1">
                        <img src={msg.content} alt="sticker" className="w-24 h-24 object-cover rounded-xl shadow-sm" />
                      </div>
                    )}

                    {msg.type === 'voice' && (
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <Volume2 className="w-4 h-4 text-amber-200 animate-pulse" />
                        <span>🎙️ {msg.content}</span>
                      </div>
                    )}

                    {msg.type === 'file' && (
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span className="underline font-semibold">Tệp đính kèm</span>
                      </div>
                    )}

                    <span className="block text-[9px] opacity-75 text-right pt-0.5 font-sans">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={chatBottomRef} />
        </div>

        {/* Sticker Picker Drawer */}
        {showStickerPicker && (
          <div className="bg-[#FAF3EB] p-3 border-t border-[#E5DACE] grid grid-cols-3 sm:grid-cols-6 gap-2">
            {chatStickers.map((stk) => (
              <button
                key={stk.id}
                id={`sticker-pick-${stk.id}`}
                onClick={() => handleSendSticker(stk)}
                className="p-2 rounded-xl bg-white hover:bg-[#F4EDE4] border border-[#E5DACE] flex flex-col items-center gap-1 transition-transform hover:scale-105"
              >
                <img src={stk.url} alt={stk.name} className="w-12 h-12 object-cover rounded-lg" />
                <span className="text-[10px] font-bold text-[#6D4C3D] truncate font-sans">{stk.name}</span>
              </button>
            ))}
          </div>
        )}

        <input
          type="file"
          ref={imageInputRef}
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileUpload(e, true)}
        />
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={(e) => handleFileUpload(e, false)}
        />

        {/* Chat Control Input Bar matching requested theme */}
        <div className="p-4 bg-white border-t border-[#E5DACE] space-y-2">
          <div className="flex items-center gap-3">
            <button
              id="chat-upload-file-btn"
              onClick={() => fileInputRef.current?.click()}
              title={t.section3.sendFile}
              className="text-xl opacity-60 hover:opacity-100 transition-opacity"
            >
              📎
            </button>

            <input
              id="chat-text-input"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage('text')}
              placeholder={currentUser ? "Write your heart out..." : t.section3.noAccountAlert}
              disabled={!currentUser}
              className="flex-1 bg-[#FDF8F5] border border-[#E5DACE] focus:ring-0 rounded-full px-4 py-2 text-sm text-[#4A3F35] focus:outline-none"
            />

            <div className="flex items-center gap-2">
              <button
                id="chat-voice-record-btn"
                onClick={handleVoiceRecordToggle}
                title={t.section3.voiceNote}
                className={`text-xl opacity-60 hover:opacity-100 transition-opacity ${isRecording ? 'text-red-500 animate-pulse' : ''}`}
              >
                🎙️
              </button>

              <button
                id="chat-sticker-toggle-btn"
                onClick={() => setShowStickerPicker(!showStickerPicker)}
                title={t.section3.sendSticker}
                className="text-xl opacity-60 hover:opacity-100 transition-opacity"
              >
                😊
              </button>

              {/* Heart Button to say "I'm Done" / Finish Session */}
              <button
                id="chat-finished-session-btn"
                onClick={onFinishSession}
                title="I'm Done"
                className="w-10 h-10 bg-[#FFD1D1] rounded-full flex items-center justify-center text-white text-lg shadow-sm hover:scale-105 transition-transform"
              >
                ❤️
              </button>

              <button
                id="chat-send-message-btn"
                onClick={() => handleSendMessage('text')}
                disabled={!inputMessage.trim() && !currentUser}
                className="p-2.5 bg-[#A67C52] hover:bg-[#8E633B] text-white rounded-full shadow-sm transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="mt-1 flex justify-center">
            <span className="text-[8px] uppercase tracking-[0.2em] text-[#8E8271] font-bold font-sans">
              Click heart to say "I'm Done" & receive healing reward
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
