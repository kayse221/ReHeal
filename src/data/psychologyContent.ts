import { Language } from '../types';

export interface AnimalMascot {
  id: string;
  nameVi: string;
  nameEn: string;
  roleVi: string;
  roleEn: string;
  avatar: string; // SVG / emoji representation
  quoteVi: string;
  quoteEn: string;
}

export interface PsychologyArticle {
  id: string;
  category: 'emotions' | 'burnout' | 'relationships' | 'healing';
  titleVi: string;
  titleEn: string;
  summaryVi: string;
  summaryEn: string;
  contentVi: string;
  contentEn: string;
  practicalStepsVi: string[];
  practicalStepsEn: string[];
  mascotId: string;
  icon: string;
  bgGradient: string;
  tagVi: string;
  tagEn: string;
  readTimeVi: string;
  readTimeEn: string;
}

export interface FeaturedQuote {
  id: string;
  quoteVi: string;
  quoteEn: string;
  authorVi: string;
  authorEn: string;
  style: string;
}

export interface GroundingStep {
  step: number;
  senseVi: string;
  senseEn: string;
  count: number;
  icon: string;
  descVi: string;
  descEn: string;
}

export const animalMascots: AnimalMascot[] = [
  {
    id: 'capybara',
    nameVi: 'Capybara Điềm Tĩnh',
    nameEn: 'Calm Capybara',
    roleVi: 'Người lắng nghe dịu dàng',
    roleEn: 'Gentle Listener',
    avatar: '🦫',
    quoteVi: 'Mọi giông bão rồi sẽ dịu đi khi ta học cách hít thở thật sâu và trôi cùng dòng chảy.',
    quoteEn: 'Every storm subsides when we learn to take a deep breath and float with the stream.',
  },
  {
    id: 'fox',
    nameVi: 'Cáo Nhỏ Ấm Áp',
    nameEn: 'Cozy Fox',
    roleVi: 'Sứ giả hy vọng & niềm vui',
    roleEn: 'Messenger of Joy',
    avatar: '🦊',
    quoteVi: 'Ánh mặt trời mùa thu luôn chiếu rọi đến những góc nhỏ bình yên nhất trong tim bạn.',
    quoteEn: 'The warm autumn sun always shines upon the peaceful corners of your heart.',
  },
  {
    id: 'bear',
    nameVi: 'Gấu Bông Ôm Ấm',
    nameEn: 'Comfort Bear',
    roleVi: 'Người ôm ấp vỗ về',
    roleEn: 'Warm Hug Giver',
    avatar: '🐻',
    quoteVi: 'Hãy thả lỏng đôi vai, uống một hớp trà ấm và nhớ rằng bạn đang làm rất tốt rồi.',
    quoteEn: 'Relax your shoulders, take a sip of warm tea, and remember you are doing wonderfully.',
  },
  {
    id: 'cat',
    nameVi: 'Mèo Lười Bình Yên',
    nameEn: 'Peaceful Cat',
    roleVi: 'Chuyên gia chánh niệm',
    roleEn: 'Mindfulness Companion',
    avatar: '🐱',
    quoteVi: 'Nghỉ ngơi không phải là lười biếng, mà là sạc lại năng lượng cho tâm hồn.',
    quoteEn: 'Resting is not laziness; it is recharging the light of your inner soul.',
  },
];

export const groundingSteps: GroundingStep[] = [
  {
    step: 1,
    count: 5,
    senseVi: 'Thị Giác (Mắt thấy)',
    senseEn: 'Sight (Visual)',
    icon: '👁️',
    descVi: 'Nhìn quanh và gọi tên 5 vật thể xung quanh bạn (ví dụ: chiếc cốc, chiếc lá, chiếc đồng hồ, cuốn sách, vệt nắng).',
    descEn: 'Look around and name 5 objects nearby (e.g., a mug, a green leaf, a watch, a book, a light beam).',
  },
  {
    step: 2,
    count: 4,
    senseVi: 'Xúc Giác (Cảm nhận)',
    senseEn: 'Touch (Feeling)',
    icon: '✋',
    descVi: 'Cảm nhận 4 điểm chạm của cơ thể (ví dụ: chân chạm sàn, mặt lưng tựa ghế, chất vải quần áo, bàn tay áp vào má).',
    descEn: 'Feel 4 physical touch points (e.g., feet on floor, back on chair, fabric on skin, palm on cheek).',
  },
  {
    step: 3,
    count: 3,
    senseVi: 'Thính Giác (Tai nghe)',
    senseEn: 'Hearing (Sound)',
    icon: '👂',
    descVi: 'Lắng nghe 3 âm thanh mỏng nhẹ đang diễn ra (tiếng quạt gió, tiếng chim hót ngoài cửa sổ, tiếng nhịp thở).',
    descEn: 'Listen for 3 distinct subtle sounds (a humming fan, birds chirping outside, your own breath).',
  },
  {
    step: 4,
    count: 2,
    senseVi: 'Khứu Giác (Mũi ngửi)',
    senseEn: 'Smell (Aroma)',
    icon: '👃',
    descVi: 'Nhận biết 2 mùi hương xung quanh bạn (mùi trà ấm, hương gỗ nhẹ, mùi áo quần sạch sẽ hay mùi sương sớm).',
    descEn: 'Identify 2 scents around you (warm tea aroma, mild wood scent, fresh laundry, or cool air).',
  },
  {
    step: 5,
    count: 1,
    senseVi: 'Vị Giác (Lưỡi nếm)',
    senseEn: 'Taste (Flavor)',
    icon: '👅',
    descVi: 'Tập trung vào 1 vị giác hiện tại (dư vị ngụm nước vừa uống, vị ngọt nhẹ của kẹo, hoặc cảm giác khoang miệng tĩnh lặng).',
    descEn: 'Focus on 1 current taste (aftertaste of water, sweet candy, or peaceful stillness in mouth).',
  },
];

export const psychologyArticles: PsychologyArticle[] = [
  {
    id: 'emotional-regulation',
    category: 'emotions',
    titleVi: 'Nghệ Thuật Quản Lý Cảm Xúc & Yêu Thương Bản Thân',
    titleEn: 'The Art of Emotional Balance & Self-Love',
    summaryVi: 'Cách đón nhận từng cơn sóng cảm xúc bằng sự thấu hiểu dịu dàng thay vì tự trách hay dồn nén bản thân.',
    summaryEn: 'How to welcome emotional waves with gentle compassion rather than self-judgment.',
    contentVi: `Cảm xúc giống như thời tiết mùa thu — có những ngày nắng ấm rạng rỡ, cũng có những chiều mưa phùn se lạnh. Nhận biết và ôm lấy cảm xúc của chính mình là chìa khóa đầu tiên của sự chữa lành tại ReHeal.

Khi bạn kìm nén sự tức giận hay lo âu, chúng không mất đi mà tích tụ lại như những hạt bụi dưới thảm. Hãy học cách quan sát cảm xúc trôi qua mà không gắn nhãn "đúng" hay "sai". Mỗi cảm xúc đều mang một thông điệp quan trọng về nhu cầu sâu thẫm bên trong bạn.`,
    contentEn: `Emotions are like autumn weather — bright warm sunlit days mixed with gentle cool showers. Welcoming your emotions with warmth is the first step toward inner peace at ReHeal.

When you suppress anger or anxiety, they do not disappear but accumulate like dust under a rug. Learn to observe emotions passing by without labeling them "right" or "wrong". Every emotion brings a vital message about your inner needs.`,
    practicalStepsVi: [
      'Quan sát không phán xét: Nói nhỏ "Mình đang cảm thấy lo lắng, và điều đó hoàn toàn ổn".',
      'Hít thở Chánh niệm 4-4-6: Hít vào 4 giây, giữ 4 giây, thở ra chậm 6 giây.',
      'Thực hành viết nhật ký trút xả (Expressive Journaling) 10 phút mỗi tối.',
    ],
    practicalStepsEn: [
      'Non-judgmental Observation: Whispering "I feel anxious, and that is completely okay".',
      '4-4-6 Mindful Breathing: Inhale 4s, hold 4s, exhale slowly 6s.',
      'Practice 10-minute Expressive Journaling every night.',
    ],
    mascotId: 'capybara',
    icon: 'HeartHandshake',
    bgGradient: 'from-[#FDF8F5] to-[#F4EDE4]',
    tagVi: 'Chữa Lành Cảm Xúc',
    tagEn: 'Emotional Healing',
    readTimeVi: '4 phút đọc',
    readTimeEn: '4 min read',
  },
  {
    id: 'overthinking-anxiety',
    category: 'emotions',
    titleVi: 'Thấu Hiểu Cơn Lo Âu & Suy Nghĩ Quá Mức (Overthinking)',
    titleEn: 'Understanding Anxiety & Breaking the Overthinking Loop',
    summaryVi: 'Giải mã lý do bộ não luôn tưởng tượng ra kịch bản tồi tệ nhất và cách dừng bánh xe suy nghĩ quẩn quanh.',
    summaryEn: 'Decoding why your mind imagines worst-case scenarios and how to stop rumination.',
    contentVi: `Bộ não con người được tiến hóa để bảo vệ chúng ta khỏi nguy hiểm. Tuy nhiên, trong xã hội hiện đại, cơ chế này khiến ta liên tục suy nghĩ quẩn quanh (rumination) về tương lai chưa xảy ra hoặc quá khứ đã qua.

Tâm lý học chỉ ra rằng Overthinking thường xuất phát từ mong muốn kiểm soát tuyệt đối. Khi bạn nhận ra rằng cuộc sống luôn chứa đựng những biến số ngẫu nhiên, bạn có thể thả lỏng đôi vai và quay về với khoảnh khắc hiện tại.`,
    contentEn: `The human brain evolved to protect us from physical danger. However, in modern society, this mechanism causes perpetual rumination over future unknowns or past events.

Psychology reveals that overthinking stems from an intense desire for control. Once you realize life naturally contains random variables, you can relax your shoulders and anchor back in the present moment.`,
    practicalStepsVi: [
      'Áp dụng quy tắc "Vòng tròn Kiểm soát": Liệt kê những gì BẠN LÀM ĐƯỢC vs NHỮNG GÌ NẰM NGOÀI TẦM TAY.',
      'Đặt mốc thời gian suy nghĩ (Worry Time): Dành riêng 15 phút lúc 5h chiều để lo lắng, hết giờ thì chuyển hướng.',
      'Sử dụng Kỹ thuật Grounding 5-4-3-2-1 để đưa tâm trí về thực tại.',
    ],
    practicalStepsEn: [
      'Apply the "Circle of Control": List what YOU CAN DO vs WHAT IS BEYOND CONTROL.',
      'Set a 15-minute "Worry Time" daily at 5 PM, then switch tasks when time ends.',
      'Use the 5-4-3-2-1 Grounding Technique to anchor back to reality.',
    ],
    mascotId: 'fox',
    icon: 'Brain',
    bgGradient: 'from-[#FAF3EB] to-[#F1E4D1]',
    tagVi: 'Tâm Lý Học',
    tagEn: 'Psychology',
    readTimeVi: '5 phút đọc',
    readTimeEn: '5 min read',
  },
  {
    id: 'overcoming-burnout',
    category: 'burnout',
    titleVi: 'Vượt Qua Hội Chứng Kiệt Sức (Burnout) & Tái Tạo Năng Lượng',
    titleEn: 'Overcoming Youth Burnout & Recharging Life Energy',
    summaryVi: 'Nhận diện dấu hiệu kiệt sức tiềm ẩn trong học tập/công việc và thiết lập lại nhịp sống cân bằng.',
    summaryEn: 'Spotting hidden burnout signs in study/work and restoring your natural inner rhythm.',
    contentVi: `Kiệt sức (Burnout) không chỉ là sự mệt mỏi thể chất đơn thuần, mà là trạng thái kiệt quệ về mặt cảm xúc, tinh thần và động lực. Giới trẻ hiện nay rất dễ rơi vào bẫy Hustle Culture (văn hóa cuồng công việc) đến mức quên mất nhu cầu nghỉ ngơi cơ bản.

Khi bị burnout, bạn có thể thấy mất hứng thú với những điều mình từng thích, cảm thấy hoài nghi bản thân và xa cách người xung quanh. Đừng tự trách mình "lười biếng" — chiếc pin của bạn chỉ đang báo động đỏ mà thôi.`,
    contentEn: `Burnout is more than mere physical fatigue; it is emotional, mental, and motivational exhaustion. Youth today often fall into the Hustle Culture trap, forgetting the basic human need for rest.

During burnout, you might lose interest in beloved hobbies, doubt your worth, and detach from friends. Do not blame yourself as "lazy" — your emotional battery is simply flashing red.`,
    practicalStepsVi: [
      'Sạc năng lượng vi mô (Micro-breaks): 5 phút vươn vai và nhìn ra xa sau mỗi 45 phút làm việc.',
      'Tắt thông báo ứng dụng sau 8h tối để não bộ không bị kích thích liên tục.',
      'Thực hành Micro-joys: Tìm kiếm 3 niềm vui nhỏ mỗi ngày (như ngụm cà phê thơm, vệt nắng thu).',
    ],
    practicalStepsEn: [
      'Micro-breaks: 5-minute stretch and view looking out after 45 minutes of work.',
      'Turn off non-essential notifications after 8 PM to calm neural activity.',
      'Practice Micro-joys: Spot 3 small joys daily (warm coffee aroma, gentle sunlight).',
    ],
    mascotId: 'bear',
    icon: 'BatteryCharging',
    bgGradient: 'from-[#F4EDE4] to-[#E5DACE]',
    tagVi: 'Giảm Căng Thắng',
    tagEn: 'De-stress',
    readTimeVi: '6 phút đọc',
    readTimeEn: '6 min read',
  },
  {
    id: 'healthy-boundaries',
    category: 'relationships',
    titleVi: 'Đặt Ranh Giới Cá Nhân Lành Mạnh (Setting Healthy Boundaries)',
    titleEn: 'Setting Healthy Personal Boundaries Without Guilt',
    summaryVi: 'Học cách từ chối nhẹ nhàng nhưng kiên quyết để bảo vệ năng lượng tâm hồn mà không thấy áy náy.',
    summaryEn: 'Learning to say "No" kindly yet firmly to protect your mental energy without guilt.',
    contentVi: `Nhiều bạn trẻ mắc phải thói quen "Nỗi sợ làm người khác thất vọng" (People Pleasing). Bạn đồng ý giúp đỡ mọi người dù bản thân đang kiệt sức, để rồi cảm thấy uất hận và mệt mỏi.

Ranh giới cá nhân không phải là bức tường ngăn cách bạn với thế giới, mà là cây cầu giúp người khác biết cách đối xử tôn trọng với bạn. Đặt ranh giới chính là hình thức tôn trọng bản thân cao nhất.`,
    contentEn: `Many young adults struggle with People Pleasing tendencies. You agree to help others even when exhausted, ending up resentful and drained.

Boundaries are not wall dividers keeping people out; they are bridges guiding others on how to treat you respectfully. Setting boundaries is the highest form of self-respect.`,
    practicalStepsVi: [
      'Sử dụng mẫu câu hoãn lại: "Mình rất muốn giúp, nhưng hiện tại mình cần hoàn thành việc này trước, mình sẽ trả lời bạn sau nhé".',
      'Định nghĩa ranh giới rõ ràng: Ranh giới thời gian, ranh giới cảm xúc và ranh giới không gian.',
      'Thừa nhận rằng cảm xúc thất vọng của người khác KHÔNG PHẢI trách nhiệm của bạn.',
    ],
    practicalStepsEn: [
      'Use pause phrases: "I would love to help, but I need to finish this priority first; I will get back to you later".',
      'Define clear boundary types: Time boundaries, Emotional boundaries, and Physical boundaries.',
      'Acknowledge that other people\'s disappointment is NOT your emotional responsibility.',
    ],
    mascotId: 'cat',
    icon: 'ShieldCheck',
    bgGradient: 'from-[#FDF8F5] to-[#FAF3EB]',
    tagVi: 'Mối Quan Hệ',
    tagEn: 'Relationships',
    readTimeVi: '5 phút đọc',
    readTimeEn: '5 min read',
  },
  {
    id: 'inner-child-healing',
    category: 'healing',
    titleVi: 'Chăm Sóc Đứa Trẻ Bên Trong (Inner Child Healing)',
    titleEn: 'Nurturing & Healing Your Inner Child',
    summaryVi: 'Khám phá và ôm lấy những tổn thương tuổi thơ chưa chữa lành để sống tự do và hạnh phúc hơn.',
    summaryEn: 'Discovering and embracing unhealed childhood wounds to live more freely today.',
    contentVi: `Đứa trẻ bên trong (Inner Child) đại diện cho phần tâm hồn chứa đựng sự ngây thơ, tính sáng tạo nhưng cũng là nơi lưu giữ những vết sẹo quá khứ — như cảm giác bị bỏ rơi, bị so sánh hay thiếu an toàn.

Khi trưởng thành, những phản ứng thái quá của chúng ta trước những lời phê bình thường xuất phát từ tiếng khóc chưa được vỗ về của đứa trẻ ấy. Tại ReHeal, bạn học cách trở thành "cha mẹ nuôi dịu dàng" cho chính đứa trẻ bên trong mình.`,
    contentEn: `Your Inner Child represents the part of your soul holding innocence and creativity, but also carrying past scars — feelings of abandonment, comparison, or insecurity.

In adulthood, emotional overreactions to criticism often stem from that uncomforted inner child\'s cry. At ReHeal, you learn to become a compassionate loving parent to your own inner child.`,
    practicalStepsVi: [
      'Tập đối thoại với ảnh thời thơ ấu: Nhìn bức ảnh hồi nhỏ và nói "Bây giờ mình ở đây rồi, bạn an toàn rồi".',
      'Cho phép bản thân chơi đùa ngây thơ: Vẽ tranh tự do, chơi tô màu hoặc làm điều bạn từng thích khi nhỏ.',
      'Cung cấp sự an toàn mà bạn từng khao khát: Tự động viên mình mỗi khi gặp thất bại.',
    ],
    practicalStepsEn: [
      'Dialog with childhood photos: Look at your younger self photo and say "I am here now, you are safe".',
      'Play freely: Doodle, color, or engage in playfulness you enjoyed as a child.',
      'Provide the safety you once craved: Comfort yourself softly whenever facing setbacks.',
    ],
    mascotId: 'bear',
    icon: 'Sparkles',
    bgGradient: 'from-[#FAF3EB] to-[#F4EDE4]',
    tagVi: 'Chữa Lành',
    tagEn: 'Healing',
    readTimeVi: '6 phút đọc',
    readTimeEn: '6 min read',
  },
  {
    id: 'imposter-syndrome',
    category: 'healing',
    titleVi: 'Vượt Qua Hội Chứng Kẻ Mạo Danh (Imposter Syndrome)',
    titleEn: 'Overcoming Imposter Syndrome & Owning Your Worth',
    summaryVi: 'Tại sao bạn luôn cảm thấy mình không đủ giỏi dù đã cố gắng rất nhiều và cách tin tưởng bản thân.',
    summaryEn: 'Why you feel like a fraud despite achievements and how to step into your true worth.',
    contentVi: `Hội chứng kẻ mạo danh làm bạn tin rằng mọi thành công của bạn chỉ là do "may mắn" hoặc "đánh lừa được người khác", và một ngày nào đó bạn sẽ bị "lật tẩy".

Tâm lý học khẳng định rằng hơn 70% người trẻ giỏi giang đều từng trải qua cảm giác này. Nhận diện hội chứng này là bước đầu tiên để bạn reclaim lại sự tự tin xứng đáng của mình.`,
    contentEn: `Imposter Syndrome convinces you that your accomplishments are just "pure luck" or that you "fooled everyone," expecting to be exposed as a fraud at any moment.

Psychological research shows over 70% of high-achieving youth experience this exact pattern. Recognizing it is your first step toward reclaiming deserved confidence.`,
    practicalStepsVi: [
      'Tạo "File Bằng Chứng Thành Công": Lưu lại những lời khen, phản hồi tốt và thành tích bạn đạt được.',
      'Phân biệt giữa CẢM GIÁC và SỰ THẬT: Cảm thấy "mình dốt" không có nghĩa là bạn dốt.',
      'Sẵn sàng học hỏi công khai: Chấp nhận rằng không ai biết tất cả mọi thứ.',
    ],
    practicalStepsEn: [
      'Create a "Win Evidence Folder": Save praise, positive feedback, and personal achievements.',
      'Separate FEELINGS from FACTS: Feeling incompetent does not mean you are incompetent.',
      'Embrace open learning: Accept that no human knows everything.',
    ],
    mascotId: 'fox',
    icon: 'Sun',
    bgGradient: 'from-[#F1E4D1] to-[#FDF8F5]',
    tagVi: 'Sự Tự Tin',
    tagEn: 'Self-Worth',
    readTimeVi: '4 phút đọc',
    readTimeEn: '4 min read',
  },
];

export const featuredHealingQuotes: FeaturedQuote[] = [
  {
    id: 'q1',
    quoteVi: 'Bạn không cần phải mang cả thế giới trên vai. Cho phép mình nghỉ ngơi, nạp năng lượng và mỉm cười trở lại.',
    quoteEn: 'You don’t have to carry the whole world on your shoulders. Allow yourself to rest, recharge, and bloom again.',
    authorVi: 'Counselor Kaycee • ReHeal',
    authorEn: 'Counselor Kaycee • ReHeal',
    style: 'border-l-4 border-[#A67C52] bg-[#FAF3EB] text-[#6D4C3D]',
  },
  {
    id: 'q2',
    quoteVi: 'Trái tim bạn giống như một khu vườn mùa thu. Đôi khi lá phải rơi để nhường chỗ cho những chồi non mới nảy mầm.',
    quoteEn: 'Your heart is like an autumn garden. Sometimes leaves must fall to make space for fresh new buds.',
    authorVi: 'Thích Nhất Hạnh • Cảm hứng chữa lành',
    authorEn: 'Inspiring Mindfulness Quote',
    style: 'border-l-4 border-[#8B9A84] bg-[#F4EDE4] text-[#4A3F35]',
  },
  {
    id: 'q3',
    quoteVi: 'Hãy dịu dàng với chính mình. Bạn đang nỗ lực nhiều hơn những gì bạn nghĩ đấy!',
    quoteEn: 'Be gentle with yourself. You are trying harder than you give yourself credit for!',
    authorVi: 'Thông điệp ReHeal',
    authorEn: 'ReHeal Gentle Message',
    style: 'border-l-4 border-[#6D4C3D] bg-[#FDF8F5] text-[#6D4C3D]',
  },
];
