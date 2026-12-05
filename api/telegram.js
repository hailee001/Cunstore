// Vercel Serverless Function: Cún Store Telegram Bot & State Sync
// Biến môi trường cần thiết trên Vercel: TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_CHAT_ID

const store = globalThis.__cunStore || (globalThis.__cunStore = {
  txs: new Map(),
  priceOverrides: {}, // { [variantId]: number }
  giftcodes: {},      // { [CODE]: { amount: number, active: true, createdAt: string } }
  adjustments: [],    // [{ id, username, type: 'add'|'sub', amount, createdAt, note }]
  pendingEdit: null,  // { chatId, variantId, variantName }
  catalogSummary: [
    { id: 'discord-nitro', name: 'Discord Nitro', items: [
      { id: 'dn-boost-1m', name: 'Nitro Boost 1 tháng', price: 90000 },
      { id: 'dn-boost-2m', name: 'Nitro Boost 2 tháng', price: 115000 },
      { id: 'dn-boost-1y', name: 'Nitro Boost 1 năm', price: 850000 },
      { id: 'dn-basic-1m', name: 'Nitro Basic 1 tháng', price: 35000 },
      { id: 'dn-basic-1y', name: 'Nitro Basic 1 năm', price: 350000 }
    ]},
    { id: 'spotify-premium', name: 'Spotify Premium', items: [
      { id: 'sp-1m', name: 'Spotify 1 tháng chính chủ', price: 53000 },
      { id: 'sp-6m', name: 'Spotify 6 tháng chính chủ', price: 185000 },
      { id: 'sp-12m', name: 'Spotify 12 tháng chính chủ', price: 300000 }
    ]},
    { id: 'youtube-premium', name: 'YouTube Premium', items: [
      { id: 'yt-1m-up', name: 'YouTube 1 tháng nâng chính chủ', price: 30000 },
      { id: 'yt-1m-ready', name: 'YouTube 1 tháng sẵn hàng', price: 35000 },
      { id: 'yt-3m', name: 'YouTube 3 tháng', price: 120000 },
      { id: 'yt-1y-pc', name: 'YouTube 1 năm PC', price: 330000 }
    ]},
    { id: 'netflix-premium', name: 'Netflix Premium', items: [
      { id: 'nf-tv', name: 'Netflix Premium TV', price: 45000 },
      { id: 'nf-4k-flash', name: 'Netflix 4K Flash Sale', price: 57000 },
      { id: 'nf-4k-hdr', name: 'Netflix 4K + HDR 1 tháng', price: 70000 }
    ]},
    { id: 'locket-gold', name: 'Locket Gold', items: [
      { id: 'lk-v1', name: 'Locket Gold v1', price: 35000 },
      { id: 'lk-v2', name: 'Locket Gold v2', price: 55000 },
      { id: 'lk-vip-sale', name: 'Locket Gold Vip', price: 80000 },
      { id: 'lk-combo-1', name: 'Combo Locket + YT + Canva', price: 100000 },
      { id: 'lk-vip-best', name: 'Locket GOLD VIP (tốt nhất)', price: 120000 },
      { id: 'lk-combo-2', name: 'Combo Locket + CapCut + YT', price: 189000 }
    ]},
    { id: 'canva-pro', name: 'Canva Pro', items: [
      { id: 'cv-1m', name: 'Canva Pro 1 tháng', price: 20000 },
      { id: 'cv-3m', name: 'Code Canva 3 tháng', price: 40000 },
      { id: 'cv-1y-sale', name: 'Canva 1 năm chính chủ (sale)', price: 50000 },
      { id: 'cv-1y', name: 'Canva 1 năm chính chủ', price: 79000 }
    ]},
    { id: 'capcut-pro', name: 'CapCut Pro', items: [
      { id: 'cc-7d', name: 'CapCut Pro 7 ngày', price: 23000 },
      { id: 'cc-1m-sale', name: 'CapCut Pro 1 tháng (sale)', price: 59000 },
      { id: 'cc-1m-full', name: 'CapCut Pro 1 tháng fulldate', price: 83000 },
      { id: 'cc-1m-up', name: 'CapCut Pro 1 tháng chính chủ', price: 130000 },
      { id: 'cc-1y', name: 'CapCut Pro 1 năm', price: 900000 }
    ]},
    { id: 'ai-tools', name: 'AI & Trí Tuệ Nhân Tạo', items: [
      { id: 'ai-muse-buff', name: 'Buff 1 tỷ token Muse AI', price: 39000 },
      { id: 'ai-muse-acc', name: 'Muse AI 1 tỷ token', price: 79000 },
      { id: 'ai-gpt-go', name: 'ChatGPT GO 1 tháng', price: 80000 },
      { id: 'ai-gpt-cheap', name: 'ChatGPT Plus giá rẻ 1 tháng', price: 120000 },
      { id: 'ai-gpt-plus', name: 'ChatGPT PLUS 1 tháng', price: 179000 },
      { id: 'ai-gpt-pro', name: 'ChatGPT Plus 1 tháng (riêng)', price: 369000 }
    ]},
    { id: 'gemini-office', name: 'Google Gemini & Office', items: [
      { id: 'go-gem-18m-1', name: 'Gemini Pro 18 tháng (sale)', price: 129000 },
      { id: 'go-gem-18m-2', name: 'Gemini AI Pro 18 tháng', price: 179000 },
      { id: 'go-ai-plus-12m', name: 'Google AI Plus 12 tháng', price: 189000 },
      { id: 'go-ai-pro-12m', name: 'Google AI Pro 12 tháng', price: 250000 },
      { id: 'go-off-365', name: 'Office 365 1 năm', price: 250000 },
      { id: 'go-off-perm', name: 'Office vĩnh viễn crack', price: 350000 }
    ]},
    { id: 'photo-video-apps', name: 'App Chỉnh Ảnh & Video', items: [
      { id: 'app-wink-7d', name: 'Wink SVIP 7 ngày', price: 37000 },
      { id: 'app-meitu-7d', name: 'Meitu VIP 7 days', price: 36000 },
      { id: 'app-xingtu-30d', name: 'Xingtu VIP 30D BHF', price: 95000 },
      { id: 'app-meitu-1m', name: 'Meitu SVIP 1 tháng', price: 150000 },
      { id: 'app-xingtu-svip', name: 'Xingtu SVIP 30D BHF', price: 159000 },
      { id: 'app-snow-perm', name: 'Snow VIP vĩnh viễn', price: 190000 }
    ]},
    { id: 'buff-tiktok', name: 'Buff TikTok', items: [
      { id: 'tt-like', name: 'Buff Like TikTok (1 like)', price: 30 },
      { id: 'tt-view', name: 'Buff View TikTok (1 view)', price: 3 }
    ]},
    { id: 'buff-facebook', name: 'Buff Facebook', items: [
      { id: 'fb-like', name: 'Buff Like Facebook (1 like)', price: 40 },
      { id: 'fb-like-clone', name: 'Like acc clone (1 like)', price: 20 },
      { id: 'fb-follow', name: 'Tăng theo dõi (1 follow)', price: 30 },
      { id: 'fb-follow-vip', name: 'Theo dõi VIP không tụt (1 follow)', price: 65 },
      { id: 'fb-cmt', name: 'Buff Bình luận (1 cmt)', price: 150 }
    ]},
    { id: 'buff-instagram', name: 'Buff Instagram', items: [
      { id: 'ig-like-tay', name: 'Like Tây Instagram (1 like)', price: 5 },
      { id: 'ig-like-viet', name: 'Like Việt clone Instagram (1 like)', price: 70 },
      { id: 'ig-follow-tay', name: 'Theo dõi Tây (1 follow)', price: 45 },
      { id: 'ig-follow-viet', name: 'Theo dõi Việt (1 follow)', price: 80 },
      { id: 'ig-view', name: 'Buff View Instagram (1 view)', price: 3 }
    ]}
  ]
});

function formatVnd(n) {
  return Number(n || 0).toLocaleString('vi-VN') + 'đ';
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const ADMIN_CHAT_ID = String(process.env.TELEGRAM_ADMIN_CHAT_ID || '7829265174');

  if (!BOT_TOKEN) {
    return res.status(500).json({ ok: false, error: 'Chưa cấu hình TELEGRAM_BOT_TOKEN trên server.' });
  }

  const tgApi = (method, payload) =>
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then((r) => r.json());

  // GET: Kiểm tra trạng thái giao dịch hoặc đồng bộ bảng giá / giftcode / cộng trừ tiền
  if (req.method === 'GET') {
    const { action, txId, username } = req.query || {};

    if (action === 'state') {
      const userAdjustments = username
        ? store.adjustments.filter((a) => a.username === String(username).toLowerCase())
        : [];
      return res.status(200).json({
        ok: true,
        priceOverrides: store.priceOverrides,
        giftcodes: store.giftcodes,
        adjustments: userAdjustments
      });
    }

    if (!txId) return res.status(400).json({ ok: false, error: 'Thiếu txId' });
    const record = store.txs.get(txId) || { status: 'pending' };
    return res.status(200).json({ ok: true, txId, ...record });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = req.body || {};

  // Xử lý tin nhắn & lệnh Admin từ Telegram Webhook
  if (body.message) {
    const msg = body.message;
    const chatId = String(msg.chat?.id || '');
    const text = (msg.text || '').trim();

    if (chatId !== ADMIN_CHAT_ID) {
      return res.status(200).json({ ok: true });
    }

    // Nếu Admin đang ở bước nhập giá mới cho gói đã chọn
    if (store.pendingEdit && store.pendingEdit.chatId === chatId && /^\d+$/.test(text)) {
      const newPrice = parseInt(text, 10);
      const { variantId, variantName } = store.pendingEdit;
      store.priceOverrides[variantId] = newPrice;
      store.pendingEdit = null;
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: `Đã cập nhật giá mới cho <b>${variantName}</b>: <b>${formatVnd(newPrice)}</b>.\nWeb Cún Store sẽ tự động đồng bộ mức giá này.`,
        parse_mode: 'HTML'
      });
      return res.status(200).json({ ok: true });
    }

    if (text === '/start' || text === '/help') {
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: [
          '<b>QUẢN LÝ CÚN STORE</b>',
          '',
          '• <code>/suagia</code> — Mở bảng giá chọn gói để sửa giá',
          '• <code>/congtien &lt;username&gt; &lt;số_tiền&gt;</code> — Cộng tiền thủ công',
          '• <code>/trutien &lt;username&gt; &lt;số_tiền&gt;</code> — Trừ tiền thủ công',
          '• <code>/giftcode &lt;MÃ&gt; &lt;số_tiền&gt;</code> — Tạo Giftcode lên web'
        ].join('\n'),
        parse_mode: 'HTML'
      });
      return res.status(200).json({ ok: true });
    }

    // Lệnh /suagia
    if (text === '/suagia') {
      store.pendingEdit = null;
      const keyboard = store.catalogSummary.map((cat) => [
        { text: cat.name, callback_data: `editcat:${cat.id}` }
      ]);
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: '<b>CHỌN DANH MỤC CẦN SỬA GIÁ:</b>',
        parse_mode: 'HTML',
        reply_markup: { inline_keyboard: keyboard }
      });
      return res.status(200).json({ ok: true });
    }

    // Lệnh /congtien <username> <amount>
    if (text.startsWith('/congtien')) {
      const parts = text.split(/\s+/);
      const username = (parts[1] || '').toLowerCase();
      const amount = parseInt(parts[2], 10);
      if (!username || !amount || amount <= 0) {
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: 'Cú pháp đúng: <code>/congtien ten_dang_nhap 50000</code>',
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }
      const adj = {
        id: 'ADJ' + Date.now(),
        username,
        type: 'add',
        amount,
        createdAt: new Date().toLocaleString('vi-VN'),
        note: 'Admin cộng tiền thủ công'
      };
      store.adjustments.push(adj);
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: `Đã tạo lệnh cộng <b>+${formatVnd(amount)}</b> cho tài khoản <b>@${username}</b>.`,
        parse_mode: 'HTML'
      });
      return res.status(200).json({ ok: true });
    }

    // Lệnh /trutien <username> <amount>
    if (text.startsWith('/trutien')) {
      const parts = text.split(/\s+/);
      const username = (parts[1] || '').toLowerCase();
      const amount = parseInt(parts[2], 10);
      if (!username || !amount || amount <= 0) {
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: 'Cú pháp đúng: <code>/trutien ten_dang_nhap 20000</code>',
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }
      const adj = {
        id: 'ADJ' + Date.now(),
        username,
        type: 'sub',
        amount,
        createdAt: new Date().toLocaleString('vi-VN'),
        note: 'Admin trừ tiền thủ công'
      };
      store.adjustments.push(adj);
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: `Đã tạo lệnh trừ <b>-${formatVnd(amount)}</b> cho tài khoản <b>@${username}</b>.`,
        parse_mode: 'HTML'
      });
      return res.status(200).json({ ok: true });
    }

    // Lệnh /giftcode <CODE> <amount>
    if (text.startsWith('/giftcode')) {
      const parts = text.split(/\s+/);
      const code = (parts[1] || '').toUpperCase();
      const amount = parseInt(parts[2], 10);
      if (!code || !amount || amount <= 0) {
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: 'Cú pháp đúng: <code>/giftcode CUNSTORE20K 20000</code>',
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }
      store.giftcodes[code] = {
        amount,
        active: true,
        label: `Giftcode từ Admin (+${formatVnd(amount)})`,
        createdAt: new Date().toLocaleString('vi-VN')
      };
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: `Đã kích hoạt Giftcode <code>${code}</code> trị giá <b>${formatVnd(amount)}</b> lên web Cún Store.`,
        parse_mode: 'HTML'
      });
      return res.status(200).json({ ok: true });
    }

    return res.status(200).json({ ok: true });
  }

  // Xử lý Callback Query khi Admin bấm nút trên Telegram
  if (body.callback_query) {
    const cq = body.callback_query;
    const fromId = String(cq.from?.id || '');

    if (fromId !== ADMIN_CHAT_ID) {
      await tgApi('answerCallbackQuery', {
        callback_query_id: cq.id,
        text: 'Bạn không có quyền thao tác.',
        show_alert: true
      });
      return res.status(200).json({ ok: true });
    }

    const [action, arg1, arg2] = (cq.data || '').split(':');

    // Chọn danh mục để sửa giá
    if (action === 'editcat') {
      const cat = store.catalogSummary.find((c) => c.id === arg1);
      if (!cat) return res.status(200).json({ ok: true });

      const keyboard = cat.items.map((item) => {
        const curPrice = store.priceOverrides[item.id] ?? item.price;
        return [
          {
            text: `${item.name} — ${formatVnd(curPrice)}`,
            callback_data: `edititem:${cat.id}:${item.id}`
          }
        ];
      });

      await tgApi('editMessageText', {
        chat_id: cq.message.chat.id,
        message_id: cq.message.message_id,
        text: `<b>${cat.name}</b> — Chọn gói muốn đổi giá:`,
        parse_mode: 'HTML',
        reply_markup: { inline_keyboard: keyboard }
      });
      await tgApi('answerCallbackQuery', { callback_query_id: cq.id });
      return res.status(200).json({ ok: true });
    }

    // Chọn gói cụ thể để nhập giá mới
    if (action === 'edititem') {
      const cat = store.catalogSummary.find((c) => c.id === arg1);
      const item = cat?.items.find((i) => i.id === arg2);
      if (!item) return res.status(200).json({ ok: true });

      store.pendingEdit = {
        chatId: String(cq.message.chat.id),
        variantId: item.id,
        variantName: item.name
      };

      await tgApi('sendMessage', {
        chat_id: cq.message.chat.id,
        text: `Đang sửa giá: <b>${item.name}</b>\nHãy nhắn số tiền mới (chỉ nhập số, ví dụ: <code>45000</code>):`,
        parse_mode: 'HTML'
      });
      await tgApi('answerCallbackQuery', { callback_query_id: cq.id });
      return res.status(200).json({ ok: true });
    }

    // Duyệt hoặc Từ chối nạp tiền
    if (action === 'approve' || action === 'reject') {
      const txId = arg1;
      const existing = store.txs.get(txId) || {};
      if (existing.status && existing.status !== 'pending') {
        await tgApi('answerCallbackQuery', {
          callback_query_id: cq.id,
          text: `Giao dịch ${txId} đã xử lý trước đó.`
        });
        return res.status(200).json({ ok: true });
      }

      const newStatus = action === 'approve' ? 'approved' : 'rejected';
      store.txs.set(txId, {
        ...existing,
        status: newStatus,
        updatedAt: new Date().toISOString()
      });

      const statusLabel = newStatus === 'approved' ? 'ĐÃ DUYỆT CỘNG TIỀN' : 'ĐÃ TỪ CHỐI';
      await tgApi('editMessageText', {
        chat_id: cq.message.chat.id,
        message_id: cq.message.message_id,
        text: `${cq.message.text}\n\nTrạng thái: ${statusLabel}`,
        parse_mode: 'HTML'
      });
      await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: statusLabel });
      return res.status(200).json({ ok: true });
    }

    return res.status(200).json({ ok: true });
  }

  // Khách tạo yêu cầu nạp tiền
  if (body.type === 'deposit') {
    const { txId, username, fullName, amount, note, createdAt } = body;
    if (!txId || !amount || Number(amount) < 10000) {
      return res.status(400).json({ ok: false, error: 'Số tiền nạp tối thiểu 10.000đ' });
    }

    store.txs.set(txId, { status: 'pending', amount: Number(amount), username, createdAt });
    const formattedAmount = formatVnd(amount);
    const text = [
      '<b>CÚN STORE — YÊU CẦU NẠP TIỀN</b>',
      `Mã GD: <code>${txId}</code>`,
      `Khách hàng: <b>${fullName || username}</b> (@${username})`,
      `Số tiền: <b>${formattedAmount}</b>`,
      `Nội dung CK: <code>${note}</code>`,
      `Thời gian: ${createdAt || new Date().toLocaleString('vi-VN')}`
    ].join('\n');

    const tgRes = await tgApi('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text,
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [[
          { text: `Duyệt cộng ${formattedAmount}`, callback_data: `approve:${txId}` },
          { text: 'Từ chối', callback_data: `reject:${txId}` }
        ]]
      }
    });

    return res.status(200).json({ ok: tgRes.ok, txId });
  }

  // Khách đặt đơn hàng mới
  if (body.type === 'order') {
    const { orderId, username, userRank, productName, variantName, qty, total, zalo, targetLink, note } = body;
    const text = [
      '<b>CÚN STORE — ĐƠN HÀNG MỚI</b>',
      `Mã ĐH: <code>${orderId}</code>`,
      `Khách hàng: @${username} (${userRank || 'Tập sự'})`,
      `Dịch vụ: <b>${productName}</b> — ${variantName}`,
      `Số lượng: ${qty} | Tổng: <b>${formatVnd(total)}</b>`,
      targetLink ? `Link cần buff: ${targetLink}` : '',
      `Zalo liên hệ: <code>${zalo}</code>`,
      note ? `Ghi chú: ${note}` : ''
    ].filter(Boolean).join('\n');

    const tgRes = await tgApi('sendMessage', {
      chat_id: ADMIN_CHAT_ID,
      text,
      parse_mode: 'HTML'
    });

    return res.status(200).json({ ok: tgRes.ok, orderId });
  }

  return res.status(400).json({ ok: false, error: 'Loại yêu cầu không hợp lệ' });
}
