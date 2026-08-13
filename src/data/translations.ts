import { Language } from '../types';

export const translations = {
  vi: {
    // Navigation
    nav: {
      home: 'Trang chủ',
      intro: 'Lời mở đầu',
      sections: 'Nội dung từng phần',
      chat: 'Kênh chat',
      feedback: 'Phản hồi',
      counselorStatus: 'Counselor: Kaycee',
      switchLanguage: 'Ngôn ngữ',
      login: 'Đăng nhập',
      logout: 'Đăng xuất',
      counselorMode: 'Chế độ Counselor',
    },

    // Hero / Home
    hero: {
      tagline: 'Góc Nhỏ An Yên & Trị Liệu Cảm Xúc',
      title: 'Lắng Nghe Tâm Hồn, Ôm Lấy Bản Thân',
      description: 'Nơi lắng nghe, sẻ chia và tư vấn tâm lý hoàn toàn miễn phí dành cho giới trẻ. Mỗi cảm xúc của bạn đều xứng đáng được trân trọng.',
      startChatBtn: 'Trò chuyện ngay với Kaycee',
      takeQuizBtn: 'Làm bài Test Cảm Xúc',
      mascotGreeting: 'Chào bạn! Tụi mình là các bạn thú ấm áp ở đây để đồng hành cùng bạn nè!',
      autumnToneTag: 'Tone Soft Autumn • Ấm Áp & An Toàn',
    },

    // Intro Section
    intro: {
      badge: 'Lời Mở Đầu',
      title: 'Thấu Hiểu Những Áp Lực Tuổi Trẻ',
      p1: 'Hiện nay, áp lực học tập, công việc và các mối quan hệ khiến tình trạng sức khỏe tinh thần của giới trẻ ngày càng báo động. Tuy nhiên, không phải ai cũng có đủ điều kiện kinh tế để chi trả cho các buổi trị liệu đắt đỏ.',
      p2: 'Website này được tạo ra với mong muốn đem lại một không gian an toàn, ấm áp và hoàn toàn miễn phí. Nơi bạn có thể tự do trải lòng, tìm kiếm lại sự cân bằng và chữa lành những tổn thương.',
      featuredMessageTitle: 'Thông Điệp Chữa Lành Từ Kaycee',
      featuredMessage: '“Bạn không cần phải lúc nào cũng mạnh mẽ. Cho phép bản thân được mệt mỏi, được nghỉ ngơi là bước đầu tiên để bình yên trở lại.”',
    },

    // Section 1: Psychology & Mental Health Info
    section1: {
      badge: 'Phần 1',
      title: 'Kiến Thức Tâm Lý & Sức Khỏe Tinh Thần',
      subtitle: 'Tìm hiểu về thế giới nội tâm qua các bài viết nhẹ nhàng và dễ hiểu',
      healingCardTitle: 'Góc Thông Điệp Ấm Áp',
      readMore: 'Đọc tiếp...',
      mascotTip: 'Mẹo từ Capybara:',
    },

    // Section 2: Quiz & Holland Assessment
    section2: {
      badge: 'Phần 2',
      title: 'Bài Test Cảm Xúc & Định Hướng Holland',
      subtitle: 'Khám phá tính cách, sở thích và kiểm tra trạng thái tinh thần của bạn lúc này',
      questionCount: 'Câu hỏi',
      emotionQuestionTitle: 'Câu hỏi cuối cùng: Cảm xúc hiện tại của bạn thế nào?',
      submitBtn: 'Gửi kết quả & Nhận quà chữa lành',
      retakeBtn: 'Làm lại bài test',
      resultTitle: 'Báo Cáo Phân Tích & Lời Dặn Dò',
      stickerTitle: 'Món Quà Chữa Lành Dành Riêng Cho Bạn!',
      stickerSub: 'Bạn vừa nhận được 1 chiếc sticker dễ thương!',
      collectStickerBtn: 'Nhận Sticker',
    },

    // Section 3: Counseling Chat Channel
    section3: {
      badge: 'Phần 3',
      title: 'Kênh Chat Tư Vấn Trực Tiếp Cùng Counselor Kaycee',
      subtitle: 'Không gian riêng tư, bảo mật 100%. Nơi bạn có thể trải lòng mọi lúc mọi nơi.',
      greetingMsg: 'Chào bạn, ngày hôm nay đã vất vả rồi, đừng vội buồn hay thất vọng điều gì đó, hãy uống một ngụm nước, hít thở thật sâu và từ từ chia sẻ câu chuyện của mình nhé. Mình luôn ở đây và lắng nghe bạn',
      loginPrompt: 'Vui lòng đăng nhập bằng Email, Google, Số điện thoại hoặc Facebook để bắt đầu trò chuyện riêng cùng Counselor Kaycee.',
      authSecurity: '🔒 Bảo mật tuyệt đối: Chỉ bạn và Counselor Kaycee mới xem được cuộc trò chuyện này.',
      placeholder: 'Nhập tin nhắn của bạn...',
      send: 'Gửi',
      voiceNote: 'Thu âm voice',
      recording: 'Đang thu âm...',
      stopRecording: 'Dừng & Gửi',
      callBtn: 'Gọi điện',
      finishedBtn: 'Đã xong',
      sendSticker: 'Nhãn dán',
      sendImage: 'Gửi ảnh',
      sendFile: 'Tệp đính kèm',
      noAccountAlert: 'Bạn chưa đăng nhập! Hãy đăng nhập để lưu tin nhắn nhé.',
      counselorLabel: 'Counselor Kaycee (Chủ Web)',
      callingTitle: 'Cuộc gọi thoại cùng Kaycee',
      callingStatus: 'Đang kết nối không gian ấm áp...',
      endCall: 'Kết thúc cuộc gọi',
      mute: 'Tắt tiếng',
      speaker: 'Loa ngoài',
      finishAnimationTitle: 'Chúc mừng bạn đã trút bỏ được gánh nặng!',
      finishAnimationMsg: 'Cảm ơn bạn đã tin tưởng chia sẻ. Hãy dành thời gian uống một tách trà ấm, nghỉ ngơi thật tốt nhé. Mọi chuyện rồi sẽ nhẹ nhàng trôi qua!',
      close: 'Đóng',
    },

    // Section 4: Feedback & Closing
    section4: {
      badge: 'Phần 4',
      title: 'Góc Cảm Nhận & Lời Nhắn Gửi',
      subtitle: 'Hãy gửi lại vài dòng cảm xúc hoặc đánh giá để góc nhỏ này ngày càng hoàn thiện hơn',
      closingMessageTitle: 'Lời Kết Ấm Áp',
      closingMessage: 'Dù ngoài kia sóng gió thế nào, hãy nhớ rằng luôn có một nơi ấm áp chờ đợi bạn quay về lắng nghe. Bạn không bao giờ cô đơn!',
      ratingTitle: 'Đánh giá trải nghiệm của bạn',
      yourName: 'Tên của bạn',
      yourFeedback: 'Viết lời nhắn hoặc cảm nhận...',
      submitFeedback: 'Gửi Đánh Giá',
      reviewsTitle: 'Cảm nhận từ cộng đồng người dùng',
      ownerTitle: 'Thông tin về Chủ Website & Counselor',
      ownerName: 'Lê Nguyễn Ngọc Bích (Kaycee)',
      ownerEmail: 'lenguyenngocbich2201@gmail.com',
      ownerRole: 'Người lắng nghe & Sáng lập website',
    },
  },

  en: {
    // Navigation
    nav: {
      home: 'Home',
      intro: 'Introduction',
      sections: 'Sections Content',
      chat: 'Chat Channel',
      feedback: 'Feedback',
      counselorStatus: 'Counselor: Kaycee',
      switchLanguage: 'Language',
      login: 'Login',
      logout: 'Logout',
      counselorMode: 'Counselor Mode',
    },

    // Hero / Home
    hero: {
      tagline: 'Cozy Safe Space & Emotional Therapy',
      title: 'Listening to Your Soul, Embracing Yourself',
      description: 'A completely free, warm, and confidential listening and psychological counseling space for youth. Every emotion of yours deserves care.',
      startChatBtn: 'Chat now with Kaycee',
      takeQuizBtn: 'Take Mental Health Test',
      mascotGreeting: "Hello! We are your warm animal companions here to walk with you!",
      autumnToneTag: 'Soft Autumn Tone • Warm & Safe',
    },

    // Intro Section
    intro: {
      badge: 'Introduction',
      title: 'Understanding Youth Pressures',
      p1: 'Today, intense pressures from studies, work, and relationships are alarming youth mental health. However, not everyone can afford expensive therapy sessions.',
      p2: 'This website was created with the wish to bring a completely free, warm, and safe refuge where you can speak freely, regain emotional balance, and heal.',
      featuredMessageTitle: 'Healing Message From Kaycee',
      featuredMessage: '“You don’t have to be strong all the time. Allowing yourself to feel tired and rest is the first step back to peace.”',
    },

    // Section 1: Psychology & Mental Health Info
    section1: {
      badge: 'Section 1',
      title: 'Psychology Knowledge & Mental Health',
      subtitle: 'Explore your inner world through gentle and digestible guidance',
      healingCardTitle: 'Warm Healing Banner',
      readMore: 'Read more...',
      mascotTip: 'Capybara Tip:',
    },

    // Section 2: Quiz & Holland Assessment
    section2: {
      badge: 'Section 2',
      title: 'Emotional Quiz & Holland Career Assessment',
      subtitle: 'Discover your traits, interests, and check your current emotional state',
      questionCount: 'Question',
      emotionQuestionTitle: 'Final Question: How are you feeling right now?',
      submitBtn: 'Submit & Get Healing Gift',
      retakeBtn: 'Retake Test',
      resultTitle: 'Analysis Report & Gentle Advice',
      stickerTitle: 'Your Exclusive Healing Gift!',
      stickerSub: 'You just unlocked a cute healing sticker!',
      collectStickerBtn: 'Claim Sticker',
    },

    // Section 3: Counseling Chat Channel
    section3: {
      badge: 'Section 3',
      title: 'Live Counseling Chat Channel with Counselor Kaycee',
      subtitle: '100% private and confidential space. Express your thoughts anytime, anywhere.',
      greetingMsg: "Hello my friend, you've worked hard today. Don't be sad or discouraged about anything. Take a sip of water, take a deep breath, and share your story slowly. I am always here and listening to you.",
      loginPrompt: 'Please log in using Email, Google, Phone, or Facebook to start your private chat with Counselor Kaycee.',
      authSecurity: '🔒 Absolute Privacy: Only you and Counselor Kaycee can view this conversation.',
      placeholder: 'Type your message...',
      send: 'Send',
      voiceNote: 'Record Voice',
      recording: 'Recording...',
      stopRecording: 'Stop & Send',
      callBtn: 'Call',
      finishedBtn: 'Finished',
      sendSticker: 'Sticker',
      sendImage: 'Send Image',
      sendFile: 'Attachment',
      noAccountAlert: 'You are not logged in! Please log in to save your chat.',
      counselorLabel: 'Counselor Kaycee (Web Owner)',
      callingTitle: 'Voice Call with Kaycee',
      callingStatus: 'Connecting to a warm space...',
      endCall: 'End Call',
      mute: 'Mute',
      speaker: 'Speaker',
      finishAnimationTitle: 'Congratulations on releasing your burden!',
      finishAnimationMsg: 'Thank you for trusting and sharing. Take time to sip a warm cup of tea and rest well. Everything will pass gently!',
      close: 'Close',
    },

    // Section 4: Feedback & Closing
    section4: {
      badge: 'Section 4',
      title: 'Feedback & Closing Message',
      subtitle: 'Leave your thoughts or reviews to help this cozy corner grow softer every day',
      closingMessageTitle: 'Warm Closing',
      closingMessage: 'No matter how stormy it gets outside, remember there is always a cozy place waiting to listen to you. You are never alone!',
      ratingTitle: 'Rate your experience',
      yourName: 'Your Name',
      yourFeedback: 'Write your message or thoughts...',
      submitFeedback: 'Submit Review',
      reviewsTitle: 'Community Feedback',
      ownerTitle: 'Web Owner & Counselor Details',
      ownerName: 'Le Nguyen Ngoc Bich (Kaycee)',
      ownerEmail: 'lenguyenngocbich2201@gmail.com',
      ownerRole: 'Founder & Empathetic Counselor',
    },
  },
};

export const getTranslation = (lang: Language) => translations[lang] || translations.vi;
