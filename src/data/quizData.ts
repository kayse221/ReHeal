import { QuizQuestion, EmotionOption, HealingSticker } from '../types';

export const hollandQuestions: QuizQuestion[] = [
  {
    id: 1,
    category: 'holland',
    questionVi: 'Khi cảm thấy căng thẳng hoặc cần tìm lại sự thấu hiểu bản thân, hoạt động nào khiến bạn cảm thấy hào hứng nhất?',
    questionEn: 'When feeling stressed or seeking self-discovery, which activity excites you most?',
    options: [
      { key: 'A', textVi: 'Tự tay trồng cây, trang trí phòng hoặc làm đồ thủ công handmade.', textEn: 'Gardening, decorating your room, or creating handmade crafts.', trait: 'Realistic (Thực tế)' },
      { key: 'B', textVi: 'Tìm hiểu sách tâm lý, đọc các bài phân tích chuyên sâu về tư duy con người.', textEn: 'Reading psychology books or analyzing human cognition.', trait: 'Investigative (Nghiên cứu)' },
      { key: 'C', textVi: 'Vẽ tranh, viết lách, sáng tác nhạc hoặc quay video truyền cảm hứng.', textEn: 'Painting, writing stories, composing music, or creative videos.', trait: 'Artistic (Nghệ thuật)' },
      { key: 'D', textVi: 'Lắng nghe bạn bè, trò chuyện và đưa ra lời khuyên động viên cho người khác.', textEn: 'Listening to friends, chatting, and giving encouraging advice.', trait: 'Social (Xã hội)' },
    ],
  },
  {
    id: 2,
    category: 'holland',
    questionVi: 'Một môi trường sống và làm việc lý tưởng giúp tinh thần bạn luôn thoải mái là:',
    questionEn: 'An ideal living and working environment that keeps your spirit serene is:',
    options: [
      { key: 'A', textVi: 'Rõ ràng, gọn gàng, có quy trình cụ thể và không quá xô xát.', textEn: 'Clear, orderly, structured, and free of unnecessary chaos.', trait: 'Conventional (Gia công/Quy chuẩn)' },
      { key: 'B', textVi: 'Tự do sáng tạo, được thể hiện cá tính riêng và có tone màu ấm áp.', textEn: 'Creative freedom, warm color schemes, and self-expression.', trait: 'Artistic (Nghệ thuật)' },
      { key: 'C', textVi: 'Sôi nổi, có cơ hội lãnh đạo nhóm và thực hiện các dự án ý nghĩa.', textEn: 'Dynamic, leadership opportunities, and impactful projects.', trait: 'Enterprising (Thương mại)' },
      { key: 'D', textVi: 'Ấm cúng, mộc mạc, gần gũi với thiên nhiên và nhiều động vật.', textEn: 'Cozy, rustic, close to nature, and filled with pets.', trait: 'Realistic (Thực tế)' },
    ],
  },
  {
    id: 3,
    category: 'holland',
    questionVi: 'Khi một người bạn đang trải qua nỗi buồn, phản ứng tự nhiên nhất của bạn là:',
    questionEn: 'When a friend is going through sadness, your natural instinct is:',
    options: [
      { key: 'A', textVi: 'Chủ động ôm bạn ấy, pha một ly trà ấm và kiên nhẫn lắng nghe.', textEn: 'Give them a warm hug, brew tea, and listen patiently.', trait: 'Social (Xã hội)' },
      { key: 'B', textVi: 'Phân tích nguyên nhân vấn đề và giúp bạn ấy tìm giải pháp thực tế.', textEn: 'Analyze the root cause and find practical solutions together.', trait: 'Investigative (Nghiên cứu)' },
      { key: 'C', textVi: 'Rủ bạn ấy đi ăn đồ ngon, đi phượt hoặc làm điều gì đó mới mẻ.', textEn: 'Invite them to eat delicious food or go on a fun trip.', trait: 'Enterprising (Thương mại)' },
      { key: 'D', textVi: 'Gửi cho bạn ấy một bài hát hay, một bức tranh nhẹ nhàng hoặc bài thơ.', textEn: 'Send them a soothing song, a warm illustration, or a poem.', trait: 'Artistic (Nghệ thuật)' },
    ],
  },
  {
    id: 4,
    category: 'holland',
    questionVi: 'Phương châm sống nào dưới đây chạm đến trái tim bạn nhiều nhất?',
    questionEn: 'Which life motto resonates deepest with your heart?',
    options: [
      { key: 'A', textVi: '“Hành động thực tế trao đi giá trị chân thật.”', textEn: '“Practical actions deliver true value.”', trait: 'Realistic (Thực tế)' },
      { key: 'B', textVi: '“Sự thấu hiểu là nhịp cầu chữa lành vĩ đại nhất.”', textEn: '“Understanding is the greatest healing bridge.”', trait: 'Social (Xã hội)' },
      { key: 'C', textVi: '“Cái đẹp và cảm xúc chân thật sẽ làm thế giới dịu mát.”', textEn: '“Beauty and authentic emotion soften the world.”', trait: 'Artistic (Nghệ thuật)' },
      { key: 'D', textVi: '“Tri thức và sự tò mò sẽ khai mở mọi cánh cửa.”', textEn: '“Knowledge and curiosity unlock all doors.”', trait: 'Investigative (Nghiên cứu)' },
    ],
  },
];

export const emotionOptions: EmotionOption[] = [
  {
    id: 'cozy',
    labelVi: 'Ấm Áp & Bình Yên',
    labelEn: 'Cozy & Serene',
    icon: '☕',
    color: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'tired',
    labelVi: 'Mệt Mỏi & Cần Nghỉ Ngơi',
    labelEn: 'Tired & Needs Rest',
    icon: '🛌',
    color: 'bg-stone-100 text-stone-900 border-stone-300',
  },
  {
    id: 'anxious',
    labelVi: 'Hơi Lo Hồi & Bối Rối',
    labelEn: 'A Bit Anxious & Confused',
    icon: '🌧️',
    color: 'bg-orange-100 text-orange-900 border-orange-300',
  },
  {
    id: 'hopeful',
    labelVi: 'Hi Vọng & Sẵn Sàng Mới',
    labelEn: 'Hopeful & Ready',
    icon: '🌱',
    color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
];

export const healingStickers: HealingSticker[] = [
  {
    id: 'capybara_hug',
    titleVi: 'Capybara Trái Tim Ấm',
    titleEn: 'Capybara Heart Hug',
    emoji: '🦫❤️',
    imageUrl: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&auto=format&fit=crop&q=80',
    messageVi: 'Bạn vừa mở khóa Sticker "Capybara Ôm Trái Tim"! Chiếc Capybara nhỏ này sẽ luôn nhắc nhở bạn hít thở sâu và yêu thương bản thân.',
    messageEn: 'You unlocked "Capybara Heart Hug"! This gentle Capybara reminds you to breathe deeply and cherish yourself.',
  },
  {
    id: 'bear_tea',
    titleVi: 'Gấu Bông Tách Trá Thu',
    titleEn: 'Warm Tea Bear',
    emoji: '🐻🍵',
    imageUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&auto=format&fit=crop&q=80',
    messageVi: 'Bạn nhận được Sticker "Gấu Bông Tách Trá Mùa Thu"! Món quà gửi gắm sự ấm áp cho những ngày trời trở lạnh.',
    messageEn: 'You received "Autumn Tea Bear"! A cozy gift to warm your days and soothe your mind.',
  },
  {
    id: 'fox_sun',
    titleVi: 'Cáo Nhỏ Đón Nắng',
    titleEn: 'Sunlight Fox',
    emoji: '🦊☀️',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&auto=format&fit=crop&q=80',
    messageVi: 'Bạn nhận được Sticker "Cáo Nhỏ Đón Nắng"! Ánh mặt trời vàng ấm mùa thu đang mỉm cười cùng bạn đó.',
    messageEn: 'You received "Sunlight Fox"! Golden autumn rays are smiling upon you today.',
  },
];
