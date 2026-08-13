export type Language = 'vi' | 'en';

export type AuthProvider = 'google' | 'email' | 'phone' | 'facebook';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  handle: string;
  avatar: string;
  provider: AuthProvider;
  isCounselor?: boolean;
}

export type MessageType = 'text' | 'image' | 'file' | 'voice' | 'sticker';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  isCounselor: boolean;
  type: MessageType;
  content: string; // text content, or URL for image/voice/sticker
  fileName?: string;
  fileSize?: string;
  duration?: number; // for voice in seconds
  timestamp: number;
}

export interface QuizQuestion {
  id: number;
  category: 'holland' | 'emotion';
  questionVi: string;
  questionEn: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    textVi: string;
    textEn: string;
    trait?: string;
  }[];
}

export interface EmotionOption {
  id: string;
  labelVi: string;
  labelEn: string;
  icon: string;
  color: string;
}

export interface HealingSticker {
  id: string;
  titleVi: string;
  titleEn: string;
  emoji: string;
  imageUrl: string;
  messageVi: string;
  messageEn: string;
}

export interface FeedbackItem {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number; // 1 to 5
  message: string;
  createdAt: number;
}
