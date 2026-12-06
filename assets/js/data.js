window.STORE_CONFIG = {
  brandName: 'Cún Store',
  brandShort: 'CS',
  brandTagline: 'Tài khoản chính chủ & Buff tương tác MXH',
  adminName: 'Hoàng Ngọc Trung Hải',
  zaloPhone: '0867387376',
  zaloUrl: 'https://zalo.me/0867387376',
  facebookName: 'Trung Hải',
  facebookUrl: 'https://www.facebook.com/search/top?q=Trung%20H%E1%BA%A3i',
  bank: {
    name: 'MB Bank',
    accountNumber: '26052008888',
    accountName: 'HOANG NGOC TRUNG HAI',
    qrFallback: 'assets/images/vietqr-mb.jpg',
    minDeposit: 10000
  },
  apiEndpoint: '/api/telegram'
};

// Giftcode mặc định trống — Admin tạo qua lệnh /giftcode trên Bot Telegram
window.GIFTCODES = {};

// Hệ thống Rank theo tổng tiền đã nạp
window.VIP_RANKS = [
  { name: 'Tập sự', minDeposit: 0, perk: 'Thành viên mới — Nạp từ 100.000đ để lên VIP 1 tham gia giảm giá.' },
  { name: 'VIP 1', minDeposit: 100000, perk: 'Được tham gia các chương trình giảm giá của Cún Store.' },
  { name: 'VIP 2', minDeposit: 500000, perk: 'Tham gia giảm giá + Liên hệ Admin qua Zalo để nhận quà VIP 2.' },
  { name: 'VIP 3', minDeposit: 1000000, perk: 'Ưu đãi VIP 3 + Liên hệ Admin qua Zalo để nhận quà.' },
  { name: 'VIP 4', minDeposit: 1500000, perk: 'Ưu đãi VIP 4 + Liên hệ Admin qua Zalo để nhận quà.' },
  { name: 'VIP 5', minDeposit: 2000000, perk: 'Đặc quyền cao nhất VIP 5 + Liên hệ Admin qua Zalo để nhận quà.' }
];

window.PRODUCTS = [
  {
    id: 'discord-nitro',
    name: 'Discord Nitro',
    image: 'assets/images/nitro.jpg',
    group: 'account',
    category: 'Giải trí & Cộng đồng',
    badge: 'Phổ biến',
    featured: true,
    shortDesc: 'Avatar động, emoji toàn server, stream 4K 60fps và boost server.',
    deliveryNote: 'Giao qua link quà tặng hoặc đăng nhập nâng trực tiếp.',
    variants: [
      { id: 'dn-boost-1m', name: 'Nitro Boost 1 tháng', price: 90000, tag: '' },
      { id: 'dn-boost-2m', name: 'Nitro Boost 2 tháng', price: 115000, tag: '' },
      { id: 'dn-boost-1y', name: 'Nitro Boost 1 năm', price: 850000, tag: 'Tiết kiệm' },
      { id: 'dn-basic-1m', name: 'Nitro Basic 1 tháng (Dạng Login)', price: 35000, tag: 'Giá rẻ' },
      { id: 'dn-basic-1y', name: 'Nitro Basic 1 năm (Dạng Login)', price: 350000, tag: '' },
      { id: 'dn-deco', name: 'Discord Deco (Trang trí Avatar/Profile)', price: 0, tag: 'IB Zalo Admin', contactOnly: true },
      { id: 'dn-server-1m', name: 'Boost Server Discord 1 tháng', price: 180000, tag: 'Mới' },
      { id: 'dn-server-3m', name: 'Boost Server Discord 3 tháng', price: 400000, tag: 'Tiết kiệm' }
    ]
  },
  {
    id: 'spotify-premium',
    name: 'Spotify Premium',
    image: 'assets/images/spotify.jpg',
    group: 'account',
    category: 'Âm nhạc',
    badge: 'Sale',
    featured: false,
    shortDesc: 'Nghe nhạc chất lượng cao không quảng cáo, tải offline mọi thiết bị.',
    deliveryNote: 'Nâng cấp trực tiếp trên tài khoản chính chủ của bạn.',
    variants: [
      { id: 'sp-1m', name: 'Spotify Premium 1 tháng nâng chính chủ', price: 53000, tag: '' },
      { id: 'sp-6m', name: 'Spotify Premium 6 tháng nâng chính chủ', price: 185000, tag: 'Sale' },
      { id: 'sp-12m', name: 'Spotify Premium 12 tháng nâng chính chủ', price: 300000, tag: 'Sale' }
    ]
  },
  {
    id: 'youtube-premium',
    name: 'YouTube Premium',
    image: 'assets/images/youtube.jpg',
    group: 'account',
    category: 'Video & Nhạc',
    badge: 'Sale',
    featured: true,
    shortDesc: 'Xem YouTube không quảng cáo, phát nền tắt màn hình kèm YouTube Music.',
    deliveryNote: 'Hỗ trợ nâng chính chủ hoặc cấp tài khoản sẵn hàng dùng ngay.',
    variants: [
      { id: 'yt-1m-up', name: 'YouTube Premium 1 tháng nâng chính chủ', price: 30000, tag: 'Sale' },
      { id: 'yt-1m-ready', name: 'YouTube Premium 1 tháng chính chủ (sẵn hàng)', price: 35000, tag: 'Khuyến dùng' },
      { id: 'yt-3m', name: 'Tài khoản YouTube Premium 3 tháng', price: 120000, tag: '' },
      { id: 'yt-1y-pc', name: 'YouTube Premium 1 năm PC', price: 330000, tag: '' }
    ]
  },
  {
    id: 'netflix-premium',
    name: 'Netflix Premium',
    image: 'assets/images/Netflix.jpg',
    group: 'account',
    category: 'Phim ảnh 4K',
    badge: 'Hot',
    featured: true,
    shortDesc: 'Kho phim bản quyền Ultra HD 4K + HDR mượt mà trên TV, điện thoại.',
    deliveryNote: 'Cấp tài khoản riêng tư hoặc slot TV ổn định, bảo hành đầy đủ.',
    variants: [
      { id: 'nf-tv', name: 'Netflix Premium TV', price: 45000, tag: '' },
      { id: 'nf-4k-flash', name: 'Tài khoản Netflix 4K', price: 57000, tag: 'Flash Sale' },
      { id: 'nf-4k-hdr', name: 'Netflix Premium Cao cấp 4K + HDR 1 tháng (sẵn hàng)', price: 70000, tag: 'Khuyến dùng' }
    ]
  },
  {
    id: 'locket-gold',
    name: 'Locket Gold',
    image: 'assets/images/locket.jpg',
    group: 'account',
    category: 'Mạng xã hội & Combo',
    badge: 'Bán chạy',
    featured: false,
    shortDesc: 'Mở khóa huy hiệu Gold, đăng ảnh không giới hạn, xem lịch sử bạn bè.',
    deliveryNote: 'Nhiều phiên bản và gói Combo tiết kiệm cùng YouTube, Canva, CapCut.',
    variants: [
      { id: 'lk-v1', name: 'Locket Gold v1', price: 35000, tag: '' },
      { id: 'lk-v2', name: 'Locket Gold v2', price: 55000, tag: 'Sale' },
      { id: 'lk-vip-sale', name: 'Locket Gold Vip', price: 80000, tag: 'Sale' },
      { id: 'lk-combo-1', name: 'Combo Locket Gold + YouTube Premium + Canva Pro', price: 100000, tag: 'Combo' },
      { id: 'lk-vip-best', name: 'Locket GOLD VIP (tốt nhất)', price: 120000, tag: 'Tốt nhất' },
      { id: 'lk-combo-2', name: 'Combo Locket Gold + CapCut Pro + YouTube Premium', price: 189000, tag: 'Combo Hot' }
    ]
  },
  {
    id: 'canva-pro',
    name: 'Canva Pro',
    image: 'assets/images/canva.jpg',
    group: 'account',
    category: 'Thiết kế',
    badge: 'Đề xuất',
    featured: false,
    shortDesc: 'Mở khóa toàn bộ template Pro, xóa nền 1 chạm, Magic Studio và font bản quyền.',
    deliveryNote: 'Kích hoạt trên chính email của bạn, sử dụng ổn định.',
    variants: [
      { id: 'cv-1m', name: 'Canva Pro 1 tháng', price: 20000, tag: '' },
      { id: 'cv-3m', name: 'Code Canva Pro nâng chính chủ 3 tháng', price: 40000, tag: '' },
      { id: 'cv-1y-sale', name: 'Canva Pro 1 năm dùng chính chủ (rẻ nhất VN)', price: 50000, tag: 'Sale' },
      { id: 'cv-1y', name: 'Canva Pro 1 năm dùng chính chủ', price: 79000, tag: '' }
    ]
  },
  {
    id: 'capcut-pro',
    name: 'CapCut Pro',
    image: 'assets/images/capcut.jpg',
    group: 'account',
    category: 'Chỉnh sửa Video',
    badge: 'Giá tốt',
    featured: true,
    shortDesc: 'Xuất video 4K không logo, mở khóa hiệu ứng, chuyển cảnh và phụ đề Pro.',
    deliveryNote: 'Đa dạng gói từ 7 ngày đến 1 năm, fulldate hoặc nâng chính chủ.',
    variants: [
      { id: 'cc-7d', name: 'CapCut Pro 7 ngày', price: 23000, tag: '' },
      { id: 'cc-1m-sale', name: 'CapCut Pro 1 tháng', price: 59000, tag: 'Sale' },
      { id: 'cc-1m-full', name: 'CapCut Pro 1 tháng fulldate (mua nhiều nhất)', price: 83000, tag: 'Mua nhiều' },
      { id: 'cc-1m-up', name: 'CapCut Pro 1 tháng (nâng chính chủ)', price: 130000, tag: 'Chính chủ' },
      { id: 'cc-1y', name: 'CapCut Pro 1 năm', price: 900000, tag: '' }
    ]
  },
  {
    id: 'ai-tools',
    name: 'AI & Trí Tuệ Nhân Tạo',
    image: 'assets/images/chatgpt.jpg',
    group: 'account',
    category: 'Công nghệ AI',
    badge: 'Xu hướng',
    featured: false,
    shortDesc: 'ChatGPT Plus, ChatGPT GO và Muse AI dung lượng token lớn cho học tập, làm việc.',
    deliveryNote: 'Bảo hành đầy đủ theo thời hạn gói đã chọn.',
    variants: [
      { id: 'ai-super-grok', name: 'Super Grok 1 tháng (Dùng tài khoản được cấp)', price: 180000, tag: 'Mới' },
      { id: 'ai-claude-pro', name: 'Claude Pro (HẾT HÀNG / BỊ QUÉT CĂNG)', price: 0, tag: 'HẾT HÀNG', outOfStock: true },
      { id: 'ai-muse-buff', name: 'Buff 1 tỷ token Muse AI cho TK chính chủ', price: 39000, tag: '' },
      { id: 'ai-muse-acc', name: 'Muse AI 1 tỷ token', price: 79000, tag: 'Sale' },
      { id: 'ai-gpt-go', name: 'ChatGPT GO 1 tháng (bảo hành full)', price: 80000, tag: 'Bảo hành' },
      { id: 'ai-gpt-cheap', name: 'ChatGPT Plus giá rẻ 1 tháng', price: 120000, tag: 'Sale' },
      { id: 'ai-gpt-plus', name: 'ChatGPT PLUS 1 tháng (bảo hành full)', price: 179000, tag: 'Bảo hành' },
      { id: 'ai-gpt-pro', name: 'ChatGPT Plus 1 tháng (bảo hành full - gói riêng)', price: 369000, tag: 'Cao cấp' }
    ]
  },
  {
    id: 'gemini-office',
    name: 'Google Gemini & Office',
    image: 'assets/images/anhoffice365.jpg',
    group: 'account',
    category: 'Làm việc & Học tập',
    badge: 'Ổn định',
    featured: false,
    shortDesc: 'Google AI Pro / Gemini Pro 12–18 tháng kèm dung lượng Google One và Office.',
    deliveryNote: 'Nâng cấp trực tiếp trên tài khoản Google cá nhân siêu ổn định.',
    variants: [
      { id: 'go-gem-18m-1', name: 'Gemini Pro 18 tháng nâng chính chủ', price: 129000, tag: 'Sale' },
      { id: 'go-gem-18m-2', name: 'Gemini Google AI Pro 18 tháng (nâng chính chủ)', price: 179000, tag: 'Sale' },
      { id: 'go-ai-plus-12m', name: 'Gói Google AI Plus 12 tháng nâng chính chủ', price: 189000, tag: 'Khuyến dùng' },
      { id: 'go-ai-pro-12m', name: 'Gói Google AI Pro 12 tháng nâng chính chủ', price: 250000, tag: 'Siêu ổn định' },
      { id: 'go-off-365', name: 'Office 365: 1 năm', price: 250000, tag: '' },
      { id: 'go-off-perm', name: 'Office vĩnh viễn crack', price: 350000, tag: '' }
    ]
  },
  {
    id: 'photo-video-apps',
    name: 'App Chỉnh Ảnh & Video',
    image: 'assets/images/meitu.jpg',
    group: 'account',
    category: 'Nhiếp ảnh & Beauty',
    badge: 'VIP',
    featured: false,
    shortDesc: 'Wink SVIP, Meitu VIP/SVIP, Xingtu VIP/SVIP và Snow VIP chỉnh màu chuyên sâu.',
    deliveryNote: 'Cấp tài khoản hoặc kích hoạt nhanh chóng qua Zalo.',
    variants: [
      { id: 'app-wink-7d', name: 'Wink SVIP 7 ngày', price: 37000, tag: '' },
      { id: 'app-meitu-7d', name: 'Meitu VIP 7 days', price: 36000, tag: '' },
      { id: 'app-xingtu-30d', name: 'Xingtu VIP 30D BHF', price: 95000, tag: '' },
      { id: 'app-meitu-1m', name: 'Meitu SVIP (Vip+) 1 tháng', price: 150000, tag: '' },
      { id: 'app-xingtu-svip', name: 'Xingtu SVIP 30D BHF', price: 159000, tag: '' },
      { id: 'app-snow-perm', name: 'Snow VIP vĩnh viễn', price: 190000, tag: 'Vĩnh viễn' }
    ]
  }
];

window.BUFF_SERVICES = [
  {
    id: 'buff-tiktok',
    platform: 'TikTok',
    badge: 'Đang mở',
    shortDesc: 'Tăng tương tác tự nhiên cho video và kênh TikTok, lên đơn nhanh theo số lượng.',
    items: [
      { id: 'tt-like', name: 'Buff Like TikTok', unit: 'like', price: 30, minQty: 100, status: 'active' },
      { id: 'tt-view', name: 'Buff View TikTok', unit: 'view', price: 3, minQty: 500, status: 'active' },
      { id: 'tt-cmt', name: 'Buff Bình luận TikTok', unit: 'cmt', price: 0, minQty: 10, status: 'coming_soon' },
      { id: 'tt-share', name: 'Buff Share TikTok', unit: 'share', price: 0, minQty: 50, status: 'coming_soon' },
      { id: 'tt-repost', name: 'Buff Đăng lại TikTok', unit: 'lượt', price: 0, minQty: 50, status: 'coming_soon' }
    ]
  },
  {
    id: 'buff-facebook',
    platform: 'Facebook',
    badge: 'Đầy đủ',
    shortDesc: 'Đa dạng gói tăng Like bài viết, Follow cá nhân/fanpage và Bình luận tương tác.',
    items: [
      { id: 'fb-like', name: 'Buff Like Facebook (Nick thật)', unit: 'like', price: 40, minQty: 100, status: 'active' },
      { id: 'fb-like-clone', name: 'Buff Like Facebook (Acc clone)', unit: 'like', price: 20, minQty: 100, status: 'active' },
      { id: 'fb-follow', name: 'Tăng theo dõi (Thường)', unit: 'theo dõi', price: 30, minQty: 100, status: 'active' },
      { id: 'fb-follow-vip', name: 'Tăng theo dõi VIP không tụt', unit: 'theo dõi', price: 65, minQty: 100, status: 'active' },
      { id: 'fb-cmt', name: 'Buff Bình luận Facebook', unit: 'cmt', price: 150, minQty: 10, status: 'active' }
    ]
  },
  {
    id: 'buff-instagram',
    platform: 'Instagram',
    badge: 'Giá tốt',
    shortDesc: 'Tùy chọn nguồn Tây giá siêu rẻ hoặc nguồn Việt chất lượng cao cho bài viết & reel.',
    items: [
      { id: 'ig-like-tay', name: 'Like Tây Instagram', unit: 'like', price: 5, minQty: 200, status: 'active' },
      { id: 'ig-like-viet', name: 'Like Việt clone Instagram', unit: 'like', price: 70, minQty: 50, status: 'active' },
      { id: 'ig-follow-tay', name: 'Theo dõi Tây Instagram', unit: 'theo dõi', price: 45, minQty: 100, status: 'active' },
      { id: 'ig-follow-viet', name: 'Theo dõi Việt Instagram', unit: 'theo dõi', price: 80, minQty: 50, status: 'active' },
      { id: 'ig-view', name: 'Buff View Instagram', unit: 'view', price: 3, minQty: 500, status: 'active' }
    ]
  }
  ,{
    id: 'buff-lien-quan',
    platform: 'Sự kiện Liên Quân',
    badge: 'Coming soon',
    shortDesc: 'Hỗ trợ chạy sự kiện Liên Quân Mobile tự động, an toàn, không khóa acc.',
    items: [
      {
        id: 'lq-chung-suc',
        name: 'Buff Chung Sức Liên Quân',
        price: 0,
        unit: 'lượt',
        minQty: 1,
        status: 'coming_soon'
      }
    ]
  }
];
