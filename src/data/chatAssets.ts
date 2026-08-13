export interface ChatSticker {
  id: string;
  name: string;
  emoji: string;
  url: string;
}

export const chatStickers: ChatSticker[] = [
  {
    id: 's1',
    name: 'Capybara Heart',
    emoji: '🦫❤️',
    url: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 's2',
    name: 'Tea Bear',
    emoji: '🐻☕',
    url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 's3',
    name: 'Sun Fox',
    emoji: '🦊☀️',
    url: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 's4',
    name: 'Cozy Cat',
    emoji: '🐱🌸',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 's5',
    name: 'Gentle Hug',
    emoji: '🤗🍂',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 's6',
    name: 'Peace Flower',
    emoji: '🌻✨',
    url: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=200&auto=format&fit=crop&q=80',
  },
];

export const counselorProfile = {
  name: 'Counselor Kaycee',
  fullName: 'Lê Nguyễn Ngọc Bích',
  email: 'lenguyenngocbich2201@gmail.com',
  avatar: '👩‍⚕️',
  titleVi: 'Tư vấn viên tâm lý & Người lắng nghe',
  titleEn: 'Psychological Counselor & Empathetic Listener',
};
