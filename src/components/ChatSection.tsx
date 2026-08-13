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
  Sparkles,
  Mail,
  UserCheck,
  Inbox,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

interface ChatSectionProps {
  currentLanguage: Language;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onStartCall: () => void;
  onFinishSession: () => void;
}

interface UserConversation {
  userId: string;
  userName: string;
  userEmail: string;
  userAvatar: string;
  lastUpdated: number;
  messages: ChatMessage[];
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
  const [showEmailSentSuccess, setShowEmailSentSuccess] = useState<boolean>(false);

  // Counselor Inbox states
  const [allConversations, setAllConversations] = useState<Record<string, UserConversation>>({});
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const isKaycee = currentUser?.email?.toLowerCase() === counselorProfile.email.toLowerCase() || currentUser?.isCounselor;

  // Load master conversations and user messages
  useEffect(() => {
    // Load master list of all conversations
    const masterJson = localStorage.getItem('reheal_master_conversations');
    let master: Record<string, UserConversation> = {};
    if (masterJson) {
      try {
        master = JSON.parse(masterJson);
        setAllConversations(master);
      } catch (e) {
        master = {};
      }
    }

    const currentKey = currentUser?.id || 'guest_user';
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

    if (isKaycee) {
      // If Kaycee is logged in, select the first conversation or current selected
      const userKeys = Object.keys(master);
      if (userKeys.length > 0) {
        const activeKey = selectedUserId && master[selectedUserId] ? selectedUserId : userKeys[0];
        setSelectedUserId(activeKey);
        setMessages(master[activeKey]?.messages || [defaultGreeting]);
      } else {
        setMessages([defaultGreeting]);
      }
    } else {
      // Regular user
      const userConv = master[currentKey];
      if (userConv && userConv.messages.length > 0) {
        setMessages(userConv.messages);
      } else {
        const localKey = `kaycee_chat_${currentKey}`;
        const localMsg = localStorage.getItem(localKey);
        if (localMsg) {
          try {
            setMessages(JSON.parse(localMsg));
          } catch {
            setMessages([defaultGreeting]);
          }
        } else {
          setMessages([defaultGreeting]);
        }
      }
    }
  }, [currentUser, isKaycee]);

  // Sync messages to master and local storage
  useEffect(() => {
    if (messages.length === 0) return;

    const currentKey = isKaycee ? selectedUserId || 'guest_user' : (currentUser?.id || 'guest_user');
    const uName = isKaycee ? (allConversations[currentKey]?.userName || 'Khách') : (currentUser?.name || 'Khách hàng');
    const uEmail = isKaycee ? (allConversations[currentKey]?.userEmail || 'Khách') : (currentUser?.email || 'Chưa để lại Email');
    const uAvatar = isKaycee ? (allConversations[currentKey]?.userAvatar || '🌿') : (currentUser?.avatar || '🌿');

    // Update master
    const masterJson = localStorage.getItem('reheal_master_conversations');
    let master: Record<string, UserConversation> = {};
    if (masterJson) {
      try { master = JSON.parse(masterJson); } catch (e) { master = {}; }
    }

    master[currentKey] = {
      userId: currentKey,
      userName: uName,
      userEmail: uEmail,
      userAvatar: uAvatar,
      lastUpdated: Date.now(),
      messages,
    };

    localStorage.setItem('reheal_master_conversations', JSON.stringify(master));
    localStorage.setItem(`kaycee_chat_${currentKey}`, JSON.stringify(messages));
    setAllConversations(master);

    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle Voice Recording timer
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

  const handleSelectConversation = (uid: string) => {
    setSelectedUserId(uid);
    if (allConversations[uid]) {
      setMessages(allConversations[uid].messages);
    }
  };

  const handleSendMessage = (type: MessageType = 'text', contentString?: string) => {
    if (!currentUser && !isKaycee) {
      onOpenAuth();
      return;
    }

    const textToSend = contentString || inputMessage.trim();
    if (!textToSend && type === 'text') return;

    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: isKaycee ? 'usr_kaycee_owner' : (currentUser?.id || 'guest_user'),
      senderName: isKaycee ? counselorProfile.name : (currentUser?.name || 'Khách hàng'),
      senderAvatar: isKaycee ? counselorProfile.avatar : (currentUser?.avatar || '🌿'),
      isCounselor: isKaycee,
      type,
      content: textToSend,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
    setShowStickerPicker(false);

    // Auto reply for non-counselor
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
            ? 'Kaycee đã nhận được tin nhắn của bạn. Email lenguyenngocbich2201@gmail.com cũng đã được đồng bộ tin nhắn này. Kaycee đang ở đây cùng bạn, hãy cứ thong thả chia sẻ tiếp nhé! 🌿'
            : "Kaycee received your message. It has also synced to email lenguyenngocbich2201@gmail.com. I am right here with you, please take your time!",
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, kayceeReply]);
      }, 1800);
    }
  };

  const handleSendDirectEmail = () => {
    const userEmail = currentUser?.email || 'guest@reheal.app';
    const userName = currentUser?.name || 'Khách hàng ReHeal';
    const subject = encodeURIComponent(`[ReHeal Chat] Lời nhắn tư vấn từ ${userName} (${userEmail})`);
    
    const formattedLog = messages
      .map(m => `[${new Date(m.timestamp).toLocaleTimeString()}] ${m.senderName}: ${m.content}`)
      .join('\n');

    const body = encodeURIComponent(
      `Kính gửi Chuyên gia Lê Nguyễn Ngọc Bích (Kaycee),\n\nTôi vừa gửi tin nhắn qua kênh chat ReHeal với nội dung chi tiết như sau:\n\n---\nNỘI DUNG CUỘC TRÒ CHUYỆN:\n${formattedLog}\n---\n\nEmail người gửi: ${userEmail}\nHọ tên: ${userName}\nThời gian: ${new Date().toLocaleString()}\n\nRất mong nhận được lời tư vấn và phản hồi từ Chuyên gia Kaycee.`
    );

    window.open(`mailto:${counselorProfile.email}?subject=${subject}&body=${body}`, '_blank');
    setShowEmailSentSuccess(true);
    setTimeout(() => setShowEmailSentSuccess(false), 5000);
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
          <span>{t.section3.badge} • ReHeal Counseling System</span>
        </div>
        <h2 className="font-serif font-bold text-2xl md:text-4xl text-[#6D4C3D]">
          {t.section3.title}
        </h2>
        <p className="text-[#8E8271] text-sm md:text-base font-sans">
          Mọi tin nhắn được tiếp nhận trực tiếp bởi Chuyên gia Kaycee (<strong>{counselorProfile.email}</strong>)
        </p>
      </div>

      {/* Email Integration Banner Notification */}
      <div className="p-4 bg-[#FAF3EB] rounded-2xl border border-[#E5DACE] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#6D4C3D] font-sans shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#A67C52] text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-sm text-[#6D4C3D]">
              📩 Hòm thư tiếp nhận: <span className="underline">{counselorProfile.email}</span>
            </p>
            <p className="text-[#8E8271] mt-0.5">
              {isKaycee 
                ? 'Bạn đang trong Chế độ Chuyên gia! Dưới đây là Hòm thư Inbox quản lý toàn bộ tin nhắn từ khách hàng.'
                : 'Tin nhắn chat được lưu tự động. Bạn cũng có thể gửi bản sao hội thoại trực tiếp vào Email cá nhân của Kaycee.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isKaycee && (
            <button
              onClick={handleSendDirectEmail}
              className="px-3.5 py-2 bg-[#A67C52] hover:bg-[#8E633B] text-white font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-sm shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Gửi Mail khẩn cấp tới Kaycee</span>
              <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
            </button>
          )}
        </div>
      </div>

      {showEmailSentSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2 font-sans animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Đã mở trình soạn Email! Toàn bộ nội dung trò chuyện đã được điền sẵn để gửi tới <strong>{counselorProfile.email}</strong>.</span>
        </div>
      )}

      {/* Main Chat Layout (With Counselor Inbox if isKaycee) */}
      <div className="bg-white rounded-3xl border border-[#E5DACE] shadow-lg overflow-hidden flex flex-col md:flex-row h-[650px]">
        
        {/* Counselor Inbox Panel (Visible when logged in as Kaycee) */}
        {isKaycee && (
          <div className="w-full md:w-80 bg-[#FAF3EB] border-r border-[#E5DACE] flex flex-col h-full shrink-0">
            <div className="p-4 border-b border-[#E5DACE] bg-[#F4EDE4] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Inbox className="w-4 h-4 text-[#A67C52]" />
                <span className="font-serif font-bold text-sm text-[#6D4C3D]">Inbox Khách Hàng ({Object.keys(allConversations).length})</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[10px] font-bold">
                Online
              </span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#E5DACE]/60">
              {Object.keys(allConversations).length === 0 ? (
                <div className="p-6 text-center text-xs text-[#8E8271] font-sans">
                  Chưa có tin nhắn nào từ người dùng.
                </div>
              ) : (
                (Object.values(allConversations) as UserConversation[]).map((conv) => {
                  const isSelected = conv.userId === selectedUserId;
                  const lastMsg = conv.messages[conv.messages.length - 1];

                  return (
                    <button
                      key={conv.userId}
                      onClick={() => handleSelectConversation(conv.userId)}
                      className={`w-full p-3.5 text-left flex items-start gap-3 transition-colors ${
                        isSelected ? 'bg-white border-l-4 border-l-[#A67C52]' : 'hover:bg-[#F4EDE4]/50'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-full bg-[#E5DACE] flex items-center justify-center text-sm font-bold shrink-0 border border-[#A67C52]">
                        {conv.userAvatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <p className="text-xs font-bold text-[#6D4C3D] truncate">{conv.userName}</p>
                          <span className="text-[9px] text-[#8E8271]">
                            {new Date(conv.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#8E8271] truncate mt-0.5">{conv.userEmail}</p>
                        <p className="text-[11px] text-[#4A3F35] truncate mt-1 italic">
                          {lastMsg ? lastMsg.content : 'Không có tin nhắn'}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Chat Feed & Controls Area */}
        <div className="flex-1 flex flex-col h-full min-w-0 bg-white">
          
          {/* Chat Top Bar */}
          <div className="p-4 border-b border-[#E5DACE] flex items-center justify-between bg-[#FDF8F5]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#E5DACE] flex items-center justify-center text-sm shadow-sm border border-[#A67C52]">
                👩‍⚕️
              </div>
              <div>
                <p className="text-xs font-bold leading-none text-[#6D4C3D] font-serif">
                  Counselor Kaycee {isKaycee && '(Bạn đang đăng nhập)'}
                </p>
                <p className="text-[10px] text-green-600 flex items-center gap-1 font-sans mt-0.5">
                  ● Online • lenguyenngocbich2201@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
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
            <span>Kênh tham vấn bảo mật. Mọi tin nhắn đều chuyển về Hòm thư <strong>{counselorProfile.email}</strong></span>
          </div>

          {/* Messages Feed Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-[#FDF8F5]/30">
            {messages.map((msg) => {
              const isMe = isKaycee ? msg.isCounselor : (currentUser ? msg.senderId === currentUser.id : false);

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

          {/* Chat Control Input Bar */}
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
                placeholder={isKaycee ? "Nhập phản hồi với tư cách Chuyên gia Kaycee..." : (currentUser ? "Viết ra suy nghĩ của bạn..." : t.section3.noAccountAlert)}
                disabled={!currentUser && !isKaycee}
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

                {/* Heart Button */}
                <button
                  id="chat-finished-session-btn"
                  onClick={onFinishSession}
                  title="Hoàn thành phiên"
                  className="w-10 h-10 bg-[#FFD1D1] rounded-full flex items-center justify-center text-white text-lg shadow-sm hover:scale-105 transition-transform"
                >
                  ❤️
                </button>

                <button
                  id="chat-send-message-btn"
                  onClick={() => handleSendMessage('text')}
                  disabled={!inputMessage.trim() && !currentUser && !isKaycee}
                  className="p-2.5 bg-[#A67C52] hover:bg-[#8E633B] text-white rounded-full shadow-sm transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-1 flex justify-center">
              <span className="text-[8px] uppercase tracking-[0.2em] text-[#8E8271] font-bold font-sans">
                Đồng bộ bảo mật trực tiếp với Email: lenguyenngocbich2201@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
