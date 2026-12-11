// Vercel Serverless Function: Cún Store Full Suite (Telegram Bot + Supabase + VIP Discount + Stock & Order Management)
// Biến môi trường: TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_CHAT_ID, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
import pushModule from './push.js';
const { sendPushToUser } = pushModule;

const CATALOG_SUMMARY = [
  { id: 'discord-nitro', name: 'Discord Nitro & Deco', items: [
    { id: 'dn-boost-1m', name: 'Nitro Boost 1 tháng', price: 90000 },
    { id: 'dn-boost-2m', name: 'Nitro Boost 2 tháng', price: 115000 },
    { id: 'dn-boost-1y', name: 'Nitro Boost 1 năm', price: 850000 },
    { id: 'dn-basic-1m', name: 'Nitro Basic 1 tháng', price: 35000 },
    { id: 'dn-basic-1y', name: 'Nitro Basic 1 năm', price: 350000 },
    { id: 'dn-server-1m', name: 'Boost Server 1 tháng', price: 180000 },
    { id: 'dn-server-3m', name: 'Boost Server 3 tháng', price: 400000 }
  ]},
  { id: 'spotify-premium', name: 'Spotify Premium', items: [
    { id: 'sp-1m', name: 'Spotify 1 tháng chính chủ', price: 53000 },
    { id: 'sp-6m', name: 'Spotify 6 tháng chính chủ', price: 185000 },
    { id: 'sp-12m', name: 'Spotify 12 tháng chính chủ', price: 300000 }
  ]},
  { id: 'youtube-premium', name: 'YouTube Premium', items: [
    { id: 'yt-1m-up', name: 'YouTube 1 tháng nâng chính chủ', price: 35000 },
    { id: 'yt-1m-ready', name: 'YouTube 1 tháng sẵn hàng', price: 40000 },
    { id: 'yt-3m', name: 'YouTube 3 tháng', price: 120000 },
    { id: 'yt-1y-pc', name: 'YouTube 1 năm PC', price: 330000 }
  ]},
  { id: 'netflix-premium', name: 'Netflix Premium', items: [
    { id: 'nf-tv', name: 'Netflix Premium TV', price: 45000 },
    { id: 'nf-4k-flash', name: 'Netflix 4K Flash Sale', price: 57000 },
    { id: 'nf-4k-hdr', name: 'Netflix 4K + HDR 1 tháng', price: 85000 }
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
    { id: 'ai-claude-pro', name: 'Claude Pro', price: 0 },
    { id: 'ai-super-grok', name: 'Super Grok 1 tháng (tài khoản cấp)', price: 180000 },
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
    { id: 'go-ai-pro-12m', name: 'Google AI Pro 12 tháng', price: 300000 },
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
];

function formatVnd(n) {
  return Number(n || 0).toLocaleString('vi-VN') + 'đ';
}

function nowVn() {
  return new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
}

function calcVipInfo(totalDeposited) {
  const total = Number(totalDeposited || 0);
  if (total >= 3000000) return { level: 5, role: 'VIP 5', discountPct: 1.5 };
  if (total >= 2000000) return { level: 4, role: 'VIP 4', discountPct: 1.2 };
  if (total >= 1500000) return { level: 3, role: 'VIP 3', discountPct: 1 };
  if (total >= 1000000) return { level: 2, role: 'VIP 2', discountPct: 0.5 };
  if (total >= 500000) return { level: 1, role: 'VIP 1', discountPct: 0.2 };
  return { level: 0, role: 'Tập sự', discountPct: 0 };
}

async function hashPasswordServer(password) {
  const { createHash } = await import('node:crypto');
  return createHash('sha256').update('cs_salt_' + password).digest('hex');
}

async function sbFetch(path, options = {}) {
  const url = `${process.env.SUPABASE_URL}/rest/v1/${path}`;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const res = await fetch(url, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: options.prefer || 'return=representation',
      ...(options.headers || {})
    }
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    throw new Error(typeof data === 'object' ? JSON.stringify(data) : String(data));
  }
  return data;
}

function mapTxStatusToUi(status) {
  if (status === 'approved') return 'Thành công';
  if (status === 'rejected') return 'Từ chối';
  return 'Chờ duyệt';
}

function sanitizeUser(u) {
  if (!u) return null;
  const vip = calcVipInfo(u.total_deposited);
  return {
    username: u.username,
    fullName: u.full_name || u.username,
    phone: u.phone || '',
    avatarUrl: u.avatar_url || '',
    balance: Number(u.balance || 0),
    totalDeposited: Number(u.total_deposited || 0),
    role: vip.role,
    vipLevel: vip.level,
    discountPct: vip.discountPct,
    usedGiftcodes: Array.isArray(u.used_giftcodes) ? u.used_giftcodes : [],
    createdAt: u.created_at
  };
}

async function getUserByUsername(username) {
  const rows = await sbFetch(`users?username=eq.${encodeURIComponent(username)}&limit=1`);
  return rows?.[0] || null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const ADMIN_CHAT_ID = String(process.env.TELEGRAM_ADMIN_CHAT_ID || '7829265174');

  if (!BOT_TOKEN || !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(500).json({ ok: false, error: 'Thiếu biến môi trường Telegram hoặc Supabase trên Vercel.' });
  }

  const tgApi = (method, payload) =>
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then((r) => r.json());

  try {
    // ================= GET =================
    if (req.method === 'GET') {
      const { action, txId, username } = req.query || {};

      if (action === 'state') {
        const [priceRows, giftRows, stockRows] = await Promise.all([
          sbFetch('price_overrides?select=variant_id,price').catch(() => []),
          sbFetch('giftcodes?active=eq.true&select=code,amount,active,max_uses,used_count').catch(() => []),
          sbFetch('bot_state?key=eq.stock_overrides&limit=1').catch(() => [])
        ]);

        const priceOverrides = {};
        (priceRows || []).forEach((r) => {
          priceOverrides[r.variant_id] = Number(r.price);
        });

        const stockOverrides = (stockRows && stockRows[0] && stockRows[0].value) || {};

        const giftcodes = {};
        (giftRows || []).forEach((g) => {
          const max = Number(g.max_uses || 0);
          const used = Number(g.used_count || 0);
          if (max === 0 || used < max) {
            giftcodes[g.code] = { amount: Number(g.amount), active: g.active };
          }
        });

        let user = null;
        let deposits = [];
        let orders = [];

        if (username) {
          const uname = String(username).trim().toLowerCase();
          const uRow = await getUserByUsername(uname);
          if (uRow) {
            user = sanitizeUser(uRow);
            const [txRows, ordRows] = await Promise.all([
              sbFetch(`transactions?username=eq.${encodeURIComponent(uname)}&order=created_at.desc&limit=50`).catch(() => []),
              sbFetch(`orders?username=eq.${encodeURIComponent(uname)}&order=created_at.desc&limit=50`).catch(() => [])
            ]);
            deposits = (txRows || []).map((t) => ({
              txId: t.tx_id,
              username: t.username,
              fullName: t.full_name || user.fullName,
              amount: Number(t.amount),
              note: t.transfer_content || '',
              status: mapTxStatusToUi(t.status),
              createdAt: t.display_time || new Date(t.created_at).toLocaleString('vi-VN')
            }));
            orders = (ordRows || []).map((o) => ({
              orderId: o.order_id,
              username: o.username,
              userRank: o.user_rank,
              productName: o.product_name,
              variantName: o.variant_name,
              qty: Number(o.qty),
              total: Number(o.total),
              zalo: o.zalo,
              targetLink: o.target_link,
              note: o.note,
              status: o.status,
              createdAt: o.display_time || new Date(o.created_at).toLocaleString('vi-VN')
            }));
          }
        }

        return res.status(200).json({ ok: true, priceOverrides, stockOverrides, giftcodes, user, deposits, orders });
      }

      if (txId) {
        const rows = await sbFetch(`transactions?tx_id=eq.${encodeURIComponent(txId)}&limit=1`);
        const tx = rows?.[0];
        return res.status(200).json({ ok: true, txId, status: tx ? tx.status : 'pending' });
      }

      return res.status(400).json({ ok: false, error: 'Thiếu tham số' });
    }

    if (req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: 'Method not allowed' });
    }

    const body = req.body || {};

    // ================= TELEGRAM WEBHOOK: MESSAGE =================
    if (body.message) {
      const msg = body.message;
      const chatId = String(msg.chat?.id || '');
      const text = (msg.text || '').trim();

      if (chatId !== ADMIN_CHAT_ID) return res.status(200).json({ ok: true });

      // 1. Đang chờ nhập giá mới
      const pendingRows = await sbFetch(`bot_state?key=eq.pending_edit_${chatId}&limit=1`).catch(() => []);
      const pendingEdit = pendingRows?.[0]?.value || null;

      if (pendingEdit && /^\d+$/.test(text)) {
        const newPrice = parseInt(text, 10);
        await sbFetch('price_overrides', {
          method: 'POST',
          prefer: 'resolution=merge-duplicates,return=representation',
          body: JSON.stringify({
            variant_id: pendingEdit.variantId,
            price: newPrice,
            updated_at: new Date().toISOString()
          })
        });
        await sbFetch(`bot_state?key=eq.pending_edit_${chatId}`, { method: 'DELETE' });

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `✅ Đã cập nhật giá mới cho <b>${pendingEdit.variantName}</b>: <b>${formatVnd(newPrice)}</b>.`,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      // 2. Đang chờ nhập dữ liệu từ Menu nút bấm (cộng tiền / trừ tiền / tạo code / đổi pass)
      const pendingActRows = await sbFetch(`bot_state?key=eq.pending_action_${chatId}&limit=1`).catch(() => []);
      const pendingAction = pendingActRows?.[0]?.value || null;

      if (pendingAction && !text.startsWith('/')) {
        await sbFetch(`bot_state?key=eq.pending_action_${chatId}`, { method: 'DELETE' });
        const parts = text.trim().split(/\s+/);

        if (pendingAction.type === 'congtien') {
          const username = (parts[0] || '').toLowerCase();
          const amount = parseInt(parts[1], 10);
          if (!username || !amount || amount <= 0) {
            await tgApi('sendMessage', { chat_id: chatId, text: '❌ Sai định dạng. Ví dụ đúng: <code>trunghai 50000</code>', parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const user = await getUserByUsername(username);
          if (!user) {
            await tgApi('sendMessage', { chat_id: chatId, text: `❌ Không tìm thấy tài khoản <b>@${username}</b>.`, parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const newBalance = Number(user.balance || 0) + amount;
          const newTotalDep = Number(user.total_deposited || 0) + amount;
          const vip = calcVipInfo(newTotalDep);
          await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
            method: 'PATCH',
            body: JSON.stringify({ balance: newBalance, total_deposited: newTotalDep, role: vip.role, vip_level: vip.level })
          });
          await sbFetch('transactions', {
            method: 'POST',
            body: JSON.stringify({
              tx_id: 'ADJ' + Date.now().toString().slice(-7),
              username,
              full_name: user.full_name,
              amount,
              transfer_content: 'Admin cộng tiền thủ công',
              status: 'approved',
              display_time: nowVn()
            })
          });
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `✅ Đã cộng <b>+${formatVnd(amount)}</b> cho <b>@${username}</b>.\nSố dư mới: <b>${formatVnd(newBalance)}</b> (${vip.role}).`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        if (pendingAction.type === 'trutien') {
          const username = (parts[0] || '').toLowerCase();
          const amount = parseInt(parts[1], 10);
          if (!username || !amount || amount <= 0) {
            await tgApi('sendMessage', { chat_id: chatId, text: '❌ Sai định dạng. Ví dụ đúng: <code>trunghai 20000</code>', parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const user = await getUserByUsername(username);
          if (!user) {
            await tgApi('sendMessage', { chat_id: chatId, text: `❌ Không tìm thấy tài khoản <b>@${username}</b>.`, parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const newBalance = Math.max(0, Number(user.balance || 0) - amount);
          await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
            method: 'PATCH',
            body: JSON.stringify({ balance: newBalance })
          });
          await sbFetch('transactions', {
            method: 'POST',
            body: JSON.stringify({
              tx_id: 'SUB' + Date.now().toString().slice(-7),
              username,
              full_name: user.full_name,
              amount: -amount,
              transfer_content: 'Admin trừ tiền thủ công',
              status: 'approved',
              display_time: nowVn()
            })
          });
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `✅ Đã trừ <b>-${formatVnd(amount)}</b> của <b>@${username}</b>.\nSố dư còn lại: <b>${formatVnd(newBalance)}</b>.`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        if (pendingAction.type === 'taocode') {
          if (parts.length < 2) {
            await tgApi('sendMessage', { chat_id: chatId, text: '❌ Sai định dạng. Ví dụ: <code>SALE20 20% 50000 10</code> hoặc <code>CUN50K 50000 10</code>', parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const code = parts[0].toUpperCase();
          const rawVal = parts[1];
          const isPercent = rawVal.endsWith('%');
          let storedAmount = 0;
          let maxUses = 10;
          let replyText = '';
          if (isPercent) {
            const pct = Math.min(100, Math.max(1, parseInt(rawVal.replace('%', ''), 10) || 10));
            const maxDiscount = Math.max(1000, parseInt(parts[2], 10) || 50000);
            maxUses = Math.max(1, parseInt(parts[3], 10) || 10);
            storedAmount = -(pct * 1000000 + Math.floor(maxDiscount / 1000));
            replyText = `✅ <b>ĐÃ TẠO GIFTCODE GIẢM %</b>\n• Mã: <code>${code}</code>\n• Mức giảm: <b>${pct}%</b> (tối đa ${maxDiscount.toLocaleString('vi-VN')}đ)\n• Số lượt: <b>${maxUses} lượt</b>`;
          } else {
            storedAmount = Math.max(1000, parseInt(rawVal, 10) || 0);
            maxUses = Math.max(1, parseInt(parts[2], 10) || 10);
            replyText = `✅ <b>ĐÃ TẠO GIFTCODE CỘNG SỐ DƯ</b>\n• Mã: <code>${code}</code>\n• Giá trị: <b>+${storedAmount.toLocaleString('vi-VN')}đ</b>\n• Số lượt: <b>${maxUses} lượt</b>`;
          }
          await sbFetch(`giftcodes?code=eq.${encodeURIComponent(code)}`, { method: 'DELETE' });
          await sbFetch('giftcodes', {
            method: 'POST',
            body: JSON.stringify({ code, amount: storedAmount, max_uses: maxUses, used_count: 0, active: true })
          });
          await tgApi('sendMessage', { chat_id: chatId, text: replyText, parse_mode: 'HTML' });
          return res.status(200).json({ ok: true });
        }

        if (pendingAction.type === 'resetpass') {
          const username = (parts[0] || '').toLowerCase();
          const newPass = parts[1] || '';
          if (!username || newPass.length < 6) {
            await tgApi('sendMessage', { chat_id: chatId, text: '❌ Sai định dạng (mật khẩu >= 6 ký tự). Ví dụ: <code>trunghai 123456</code>', parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const user = await getUserByUsername(username);
          if (!user) {
            await tgApi('sendMessage', { chat_id: chatId, text: `❌ Không tìm thấy tài khoản <b>@${username}</b>.`, parse_mode: 'HTML' });
            return res.status(200).json({ ok: true });
          }
          const newHash = await hashPasswordServer(newPass);
          await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
            method: 'PATCH',
            body: JSON.stringify({ password_hash: newHash })
          });
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `✅ Đã đặt lại mật khẩu mới cho <b>@${username}</b> thành: <code>${newPass}</code>`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }
      }

      // 3. Lệnh /menu hiện bảng điều khiển nút bấm trực quan
      if (text === '/start' || text === '/help' || text === '/menu') {
        await sbFetch(`bot_state?key=eq.pending_edit_${chatId}`, { method: 'DELETE' }).catch(() => {});
        await sbFetch(`bot_state?key=eq.pending_action_${chatId}`, { method: 'DELETE' }).catch(() => {});
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: '<b>🎛️ BẢNG ĐIỀU KHIỂN QUẢN LÝ CÚN STORE</b>\nChọn chức năng cần thao tác bên dưới:',
          parse_mode: 'HTML',
          reply_markup: {
            inline_keyboard: [
              [
                { text: '📊 Doanh thu', callback_data: 'menu:doanhthu' },
                { text: '💰 Sửa giá', callback_data: 'menu:suagia' }
              ],
              [
                { text: '🔴 Báo hết hàng', callback_data: 'menu:hethang' },
                { text: '🟢 Mở còn hàng', callback_data: 'menu:conhang' }
              ],
              [
                { text: '➕ Cộng tiền', callback_data: 'menu:congtien' },
                { text: '➖ Trừ tiền', callback_data: 'menu:trutien' }
              ],
              [
                { text: '🎟️ Tạo Giftcode', callback_data: 'menu:taocode' },
                { text: '🗑️ Xóa Giftcode', callback_data: 'menu:xoagiftcode' }
              ],
              [
                { text: '🔑 Đổi mật khẩu khách', callback_data: 'menu:resetpass' }
              ]
            ]
          }
        });
        return res.status(200).json({ ok: true });
      }

      if (text === '/doanhthu') {
        const [users, txs, orders] = await Promise.all([
          sbFetch('users?select=username'),
          sbFetch('transactions?status=eq.approved&select=amount,transfer_content'),
          sbFetch('orders?select=total,status')
        ]);

        const totalUsers = (users || []).length;
        const totalDeposited = (txs || [])
          .filter((t) => Number(t.amount) > 0 && !String(t.transfer_content || '').startsWith('GIFTCODE') && !String(t.transfer_content || '').startsWith('Hoàn tiền'))
          .reduce((s, t) => s + Number(t.amount), 0);

        const totalOrderRevenue = (orders || [])
          .filter((o) => !String(o.status || '').includes('Đã hủy'))
          .reduce((s, o) => s + Number(o.total || 0), 0);

        const pendingOrders = (orders || []).filter((o) => String(o.status || '').includes('Đang xử lý') || String(o.status || '').includes('Đang chạy')).length;
        const doneOrders = (orders || []).filter((o) => String(o.status || '').includes('Hoàn thành')).length;

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: [
            '<b>📊 BÁO CÁO THỐNG KÊ CÚN STORE</b>',
            '',
            `• Tổng thành viên: <b>${totalUsers}</b> khách`,
            `• Tổng tiền khách đã nạp: <b>${formatVnd(totalDeposited)}</b>`,
            `• Doanh thu đơn hàng: <b>${formatVnd(totalOrderRevenue)}</b>`,
            `• Đơn đang chờ giao/chạy: <b>${pendingOrders}</b> đơn`,
            `• Đơn đã hoàn thành: <b>${doneOrders}</b> đơn`
          ].join('\n'),
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/hethang') || text.startsWith('/conhang')) {
        const parts = text.trim().split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const isOut = cmd === '/hethang';
        const mode = isOut ? 'out' : 'in';
        const targetId = (parts[1] || '').trim().toLowerCase();

        if (targetId) {
          let foundItem = null;
          for (const cat of CATALOG_SUMMARY) {
            const match = cat.items.find((i) => i.id.toLowerCase() === targetId);
            if (match) {
              foundItem = match;
              break;
            }
          }

          const stockRows = await sbFetch('bot_state?key=eq.stock_overrides&limit=1').catch(() => []);
          const stockOverrides = Object.assign({}, stockRows?.[0]?.value || {});
          stockOverrides[targetId] = isOut;

          await sbFetch('bot_state', {
            method: 'POST',
            prefer: 'resolution=merge-duplicates,return=representation',
            body: JSON.stringify({
              key: 'stock_overrides',
              value: stockOverrides
            })
          });

          const label = foundItem ? `${foundItem.name} (<code>${targetId}</code>)` : `<code>${targetId}</code>`;
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: isOut
              ? `🔴 Đã chuyển ${label} sang trạng thái <b>HẾT HÀNG</b>.`
              : `🟢 Đã mở lại ${label} sang trạng thái <b>CÒN HÀNG</b>.`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const keyboard = CATALOG_SUMMARY.map((cat) => [
          { text: cat.name, callback_data: `stockcat:${mode}:${cat.id}` }
        ]);
        keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: isOut
            ? '🔴 <b>CHỌN DANH MỤC ĐỂ BÁO HẾT HÀNG:</b>'
            : '🟢 <b>CHỌN DANH MỤC ĐỂ MỞ CÒN HÀNG:</b>',
          parse_mode: 'HTML',
          reply_markup: { inline_keyboard: keyboard }
        });
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/taocode')) {
        const parts = text.trim().split(/\s+/);
        if (parts.length < 3) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text:
              '<b>Cú pháp tạo Giftcode:</b>\n' +
              '• Giảm theo %: <code>/taocode SALE20 20% 50000 10</code> (Mã | % giảm | Giảm tối đa | Lượt)\n' +
              '• Cộng số dư: <code>/taocode CUN50K 50000 10</code> (Mã | Số tiền | Lượt)',
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const code = parts[1].toUpperCase();
        const rawVal = parts[2];
        const isPercent = rawVal.endsWith('%');

        let storedAmount = 0;
        let maxUses = 10;
        let replyText = '';

        if (isPercent) {
          const pct = Math.min(100, Math.max(1, parseInt(rawVal.replace('%', ''), 10) || 10));
          const maxDiscount = Math.max(1000, parseInt(parts[3], 10) || 50000);
          maxUses = Math.max(1, parseInt(parts[4], 10) || 10);
          storedAmount = -(pct * 1000000 + Math.floor(maxDiscount / 1000));
          replyText =
            `✅ <b>ĐÃ TẠO GIFTCODE GIẢM %</b>\n` +
            `• Mã: <code>${code}</code>\n` +
            `• Mức giảm: <b>${pct}%</b> (tối đa ${maxDiscount.toLocaleString('vi-VN')}đ)\n` +
            `• Số lượt: <b>${maxUses} lượt</b>`;
        } else {
          storedAmount = Math.max(1000, parseInt(rawVal, 10) || 0);
          maxUses = Math.max(1, parseInt(parts[3], 10) || 10);
          replyText =
            `✅ <b>ĐÃ TẠO GIFTCODE CỘNG SỐ DƯ</b>\n` +
            `• Mã: <code>${code}</code>\n` +
            `• Giá trị: <b>+${storedAmount.toLocaleString('vi-VN')}đ</b>\n` +
            `• Số lượt: <b>${maxUses} lượt</b>`;
        }

        await sbFetch(`giftcodes?code=eq.${encodeURIComponent(code)}`, { method: 'DELETE' });
        await sbFetch('giftcodes', {
          method: 'POST',
          body: JSON.stringify({
            code,
            amount: storedAmount,
            max_uses: maxUses,
            used_count: 0,
            active: true
          })
        });

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: replyText,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      if (text === '/suagia') {
        await sbFetch(`bot_state?key=eq.pending_edit_${chatId}`, { method: 'DELETE' }).catch(() => {});
        const keyboard = CATALOG_SUMMARY.map((cat) => [
          { text: cat.name, callback_data: `editcat:${cat.id}` }
        ]);
        keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: '<b>💰 CHỌN DANH MỤC CẦN SỬA GIÁ:</b>',
          parse_mode: 'HTML',
          reply_markup: { inline_keyboard: keyboard }
        });
        return res.status(200).json({ ok: true });
      }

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

        const user = await getUserByUsername(username);
        if (!user) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `Không tìm thấy tài khoản <b>@${username}</b>.`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const newBalance = Number(user.balance || 0) + amount;
        const newTotalDep = Number(user.total_deposited || 0) + amount;
        const vip = calcVipInfo(newTotalDep);

        await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            balance: newBalance,
            total_deposited: newTotalDep,
            role: vip.role,
            vip_level: vip.level
          })
        });

        await sbFetch('transactions', {
          method: 'POST',
          body: JSON.stringify({
            tx_id: 'ADJ' + Date.now().toString().slice(-7),
            username,
            full_name: user.full_name,
            amount,
            transfer_content: 'Admin cộng tiền thủ công',
            status: 'approved',
            display_time: nowVn()
          })
        });

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `Đã cộng <b>+${formatVnd(amount)}</b> cho <b>@${username}</b>.\nSố dư mới: <b>${formatVnd(newBalance)}</b> (${vip.role}).`,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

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

        const user = await getUserByUsername(username);
        if (!user) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `Không tìm thấy tài khoản <b>@${username}</b>.`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const newBalance = Math.max(0, Number(user.balance || 0) - amount);
        await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
          method: 'PATCH',
          body: JSON.stringify({ balance: newBalance })
        });

        await sbFetch('transactions', {
          method: 'POST',
          body: JSON.stringify({
            tx_id: 'SUB' + Date.now().toString().slice(-7),
            username,
            full_name: user.full_name,
            amount: -amount,
            transfer_content: 'Admin trừ tiền thủ công',
            status: 'approved',
            display_time: nowVn()
          })
        });

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `Đã trừ <b>-${formatVnd(amount)}</b> của <b>@${username}</b>.\nSố dư còn lại: <b>${formatVnd(newBalance)}</b>.`,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/giftcode')) {
        const parts = text.split(/\s+/);
        const code = (parts[1] || '').toUpperCase();
        const amount = parseInt(parts[2], 10);
        const maxUses = parseInt(parts[3], 10) || 0;
        if (!code || !amount || amount <= 0) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: 'Cú pháp: <code>/giftcode CUNSTORE20K 20000 [số_lượt]</code>\nVí dụ: <code>/giftcode KHAI_TRUONG 10000 20</code> (bỏ trống số lượt = không giới hạn).',
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        await sbFetch('giftcodes', {
          method: 'POST',
          prefer: 'resolution=merge-duplicates,return=representation',
          body: JSON.stringify({
            code,
            amount,
            active: true,
            max_uses: maxUses > 0 ? maxUses : 0,
            used_count: 0
          })
        });

        const limitText = maxUses > 0 ? ` (Giới hạn <b>${maxUses}</b> lượt dùng)` : ' (Không giới hạn lượt)';
        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `Đã kích hoạt Giftcode <code>${code}</code> trị giá <b>${formatVnd(amount)}</b>${limitText}.`,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/xoagiftcode')) {
        const parts = text.split(/\s+/);
        const code = (parts[1] || '').toUpperCase();
        if (!code) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: 'Cú pháp đúng: <code>/xoagiftcode CUNSTORE20K</code>',
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const deleted = await sbFetch(`giftcodes?code=eq.${encodeURIComponent(code)}`, {
          method: 'DELETE'
        });

        if (!deleted || deleted.length === 0) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `Không tìm thấy Giftcode <code>${code}</code> trong hệ thống.`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `Đã xóa vĩnh viễn Giftcode <code>${code}</code> khỏi Cún Store.`,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      if (text.startsWith('/resetpass')) {
        const parts = text.split(/\s+/);
        const username = (parts[1] || '').toLowerCase();
        const newPass = parts[2] || '';
        if (!username || newPass.length < 6) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: 'Cú pháp đúng (mật khẩu >= 6 ký tự): <code>/resetpass ten_dang_nhap 123456</code>',
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const user = await getUserByUsername(username);
        if (!user) {
          await tgApi('sendMessage', {
            chat_id: chatId,
            text: `Không tìm thấy tài khoản <b>@${username}</b>.`,
            parse_mode: 'HTML'
          });
          return res.status(200).json({ ok: true });
        }

        const newHash = await hashPasswordServer(newPass);
        await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
          method: 'PATCH',
          body: JSON.stringify({ password_hash: newHash })
        });

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `Đã đặt lại mật khẩu mới cho <b>@${username}</b> thành: <code>${newPass}</code>`,
          parse_mode: 'HTML'
        });
        return res.status(200).json({ ok: true });
      }

      return res.status(200).json({ ok: true });
    }

    // ================= TELEGRAM WEBHOOK: CALLBACK QUERY =================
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

      // Xử lý bảng nút bấm /menu
      if (action === 'menu' || action === 'delgift') {
        const chatId = String(cq.message.chat.id);
        const mainKeyboard = [
          [
            { text: '📊 Doanh thu', callback_data: 'menu:doanhthu' },
            { text: '💰 Sửa giá', callback_data: 'menu:suagia' }
          ],
          [
            { text: '🔴 Báo hết hàng', callback_data: 'menu:hethang' },
            { text: '🟢 Mở còn hàng', callback_data: 'menu:conhang' }
          ],
          [
            { text: '➕ Cộng tiền', callback_data: 'menu:congtien' },
            { text: '➖ Trừ tiền', callback_data: 'menu:trutien' }
          ],
          [
            { text: '🎟️ Tạo Giftcode', callback_data: 'menu:taocode' },
            { text: '🗑️ Xóa Giftcode', callback_data: 'menu:xoagiftcode' }
          ],
          [
            { text: '🔑 Đổi mật khẩu khách', callback_data: 'menu:resetpass' }
          ]
        ];

        if (action === 'delgift' && arg1) {
          await sbFetch(`giftcodes?code=eq.${encodeURIComponent(arg1)}`, { method: 'DELETE' });
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: `Đã xóa mã ${arg1}` });
        } else {
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id });
        }

        if (arg1 === 'back') {
          await sbFetch(`bot_state?key=eq.pending_action_${chatId}`, { method: 'DELETE' }).catch(() => {});
          await tgApi('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            text: '<b>🎛️ BẢNG ĐIỀU KHIỂN QUẢN LÝ CÚN STORE</b>\nChọn chức năng cần thao tác bên dưới:',
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: mainKeyboard }
          });
          return res.status(200).json({ ok: true });
        }

        if (arg1 === 'doanhthu') {
          const [users, txs, orders] = await Promise.all([
            sbFetch('users?select=username'),
            sbFetch('transactions?status=eq.approved&select=amount,transfer_content'),
            sbFetch('orders?select=total,status')
          ]);
          const totalUsers = (users || []).length;
          const totalDeposited = (txs || [])
            .filter((t) => Number(t.amount) > 0 && !String(t.transfer_content || '').startsWith('GIFTCODE') && !String(t.transfer_content || '').startsWith('Hoàn tiền'))
            .reduce((s, t) => s + Number(t.amount), 0);
          const totalOrderRevenue = (orders || [])
            .filter((o) => !String(o.status || '').includes('Đã hủy'))
            .reduce((s, o) => s + Number(o.total || 0), 0);
          const pendingOrders = (orders || []).filter((o) => String(o.status || '').includes('Đang xử lý') || String(o.status || '').includes('Đang chạy')).length;
          const doneOrders = (orders || []).filter((o) => String(o.status || '').includes('Hoàn thành')).length;

          await tgApi('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            text: [
              '<b>📊 BÁO CÁO THỐNG KÊ CÚN STORE</b>',
              '',
              `• Tổng thành viên: <b>${totalUsers}</b> khách`,
              `• Tổng tiền khách đã nạp: <b>${formatVnd(totalDeposited)}</b>`,
              `• Doanh thu đơn hàng: <b>${formatVnd(totalOrderRevenue)}</b>`,
              `• Đơn đang chờ giao/chạy: <b>${pendingOrders}</b> đơn`,
              `• Đơn đã hoàn thành: <b>${doneOrders}</b> đơn`
            ].join('\n'),
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: [[{ text: '« Quay lại Menu', callback_data: 'menu:back' }]] }
          });
          return res.status(200).json({ ok: true });
        }

        if (arg1 === 'suagia') {
          const keyboard = CATALOG_SUMMARY.map((cat) => [{ text: cat.name, callback_data: `editcat:${cat.id}` }]);
          keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);
          await tgApi('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            text: '<b>💰 CHỌN DANH MỤC CẦN SỬA GIÁ:</b>',
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: keyboard }
          });
          return res.status(200).json({ ok: true });
        }

        if (arg1 === 'hethang' || arg1 === 'conhang') {
          const mode = arg1 === 'hethang' ? 'out' : 'in';
          const keyboard = CATALOG_SUMMARY.map((cat) => [{ text: cat.name, callback_data: `stockcat:${mode}:${cat.id}` }]);
          keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);
          await tgApi('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            text: mode === 'out' ? '🔴 <b>CHỌN DANH MỤC ĐỂ BÁO HẾT HÀNG:</b>' : '🟢 <b>CHỌN DANH MỤC ĐỂ MỞ CÒN HÀNG:</b>',
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: keyboard }
          });
          return res.status(200).json({ ok: true });
        }

        if (arg1 === 'xoagiftcode' || action === 'delgift') {
          const activeGifts = await sbFetch('giftcodes?active=eq.true&select=code,amount');
          const keyboard = (activeGifts || []).map((g) => {
            const amt = Number(g.amount || 0);
            const desc = amt < 0 ? `Giảm ${Math.floor(Math.abs(amt) / 1000000)}%` : formatVnd(amt);
            return [{ text: `🗑️ Xóa ${g.code} (${desc})`, callback_data: `delgift:${g.code}` }];
          });
          keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);
          await tgApi('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            text: (activeGifts && activeGifts.length)
              ? '<b>🗑️ BẤM VÀO GIFTCODE MUỐN XÓA VĨNH VIỄN:</b>'
              : 'Hiện không có Giftcode nào đang hoạt động.',
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: keyboard }
          });
          return res.status(200).json({ ok: true });
        }

        const prompts = {
          congtien: '➕ <b>CỘNG TIỀN KHÁCH HÀNG</b>\nHãy nhắn: <code>username số_tiền</code>\nVí dụ: <code>trunghai 50000</code>',
          trutien: '➖ <b>TRỪ TIỀN KHÁCH HÀNG</b>\nHãy nhắn: <code>username số_tiền</code>\nVí dụ: <code>trunghai 20000</code>',
          taocode: '🎟️ <b>TẠO GIFTCODE MỚI</b>\n• Giảm %: <code>SALE20 20% 50000 10</code> (Mã | % | Tối đa | Lượt)\n• Cộng tiền: <code>CUN50K 50000 10</code> (Mã | Tiền | Lượt)',
          resetpass: '🔑 <b>ĐỔI MẬT KHẨU KHÁCH</b>\nHãy nhắn: <code>username mật_khẩu_mới</code>\nVí dụ: <code>trunghai 123456</code>'
        };

        if (prompts[arg1]) {
          await sbFetch('bot_state', {
            method: 'POST',
            prefer: 'resolution=merge-duplicates,return=representation',
            body: JSON.stringify({ key: `pending_action_${chatId}`, value: { type: arg1 } })
          });
          await tgApi('editMessageText', {
            chat_id: chatId,
            message_id: cq.message.message_id,
            text: prompts[arg1],
            parse_mode: 'HTML',
            reply_markup: { inline_keyboard: [[{ text: '« Hủy & Quay lại Menu', callback_data: 'menu:back' }]] }
          });
          return res.status(200).json({ ok: true });
        }
      }

      // Bấm nút chọn gói Còn hàng / Hết hàng
      if (action === 'stockcat' || action === 'stockset') {
        const mode = arg1;
        const catId = arg2;
        const itemId = (cq.data || '').split(':')[3] || '';
        const cat = CATALOG_SUMMARY.find((c) => c.id === catId);
        if (!cat) return res.status(200).json({ ok: true });

        const stockRows = await sbFetch('bot_state?key=eq.stock_overrides&limit=1').catch(() => []);
        const stockOverrides = Object.assign({}, stockRows?.[0]?.value || {});

        let toastMsg = '';
        if (action === 'stockset' && itemId) {
          const isOut = mode === 'out';
          stockOverrides[itemId] = isOut;
          await sbFetch('bot_state', {
            method: 'POST',
            prefer: 'resolution=merge-duplicates,return=representation',
            body: JSON.stringify({
              key: 'stock_overrides',
              value: stockOverrides
            })
          });
          const targetObj = cat.items.find((i) => i.id === itemId);
          toastMsg = `${isOut ? '🔴 Đã báo Hết hàng:' : '🟢 Đã mở Còn hàng:'} ${targetObj ? targetObj.name : itemId}`;
        }

        const keyboard = cat.items.map((item) => {
          const isCurrentlyOut = stockOverrides[item.id] !== undefined
            ? Boolean(stockOverrides[item.id])
            : item.id === 'ai-claude-pro';
          const badge = isCurrentlyOut ? '🔴 HẾT HÀNG' : '🟢 Còn hàng';
          return [{
            text: `${badge} — ${item.name}`,
            callback_data: `stockset:${mode}:${cat.id}:${item.id}`
          }];
        });
        keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);

        await tgApi('editMessageText', {
          chat_id: cq.message.chat.id,
          message_id: cq.message.message_id,
          text: `${mode === 'out' ? '🔴' : '🟢'} <b>${cat.name}</b> — Bấm vào gói để đổi trạng thái:`,
          parse_mode: 'HTML',
          reply_markup: { inline_keyboard: keyboard }
        });
        await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: toastMsg });
        return res.status(200).json({ ok: true });
      }

      // Sửa giá danh mục & gói
      if (action === 'editcat') {
        const cat = CATALOG_SUMMARY.find((c) => c.id === arg1);
        if (!cat) return res.status(200).json({ ok: true });

        const priceRows = await sbFetch('price_overrides?select=variant_id,price');
        const overrides = {};
        (priceRows || []).forEach((r) => { overrides[r.variant_id] = Number(r.price); });

        const keyboard = cat.items.map((item) => {
          const curPrice = overrides[item.id] ?? item.price;
          return [{
            text: `${item.name} — ${formatVnd(curPrice)}`,
            callback_data: `edititem:${cat.id}:${item.id}`
          }];
        });
        keyboard.push([{ text: '« Quay lại Menu', callback_data: 'menu:back' }]);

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

      if (action === 'edititem') {
        const cat = CATALOG_SUMMARY.find((c) => c.id === arg1);
        const item = cat?.items.find((i) => i.id === arg2);
        if (!item) return res.status(200).json({ ok: true });

        const chatId = String(cq.message.chat.id);
        await sbFetch('bot_state', {
          method: 'POST',
          prefer: 'resolution=merge-duplicates,return=representation',
          body: JSON.stringify({
            key: `pending_edit_${chatId}`,
            value: { variantId: item.id, variantName: item.name }
          })
        });

        await tgApi('sendMessage', {
          chat_id: chatId,
          text: `Đang sửa giá: <b>${item.name}</b>\nHãy nhắn số tiền mới (chỉ nhập số, ví dụ: <code>45000</code>):`,
          parse_mode: 'HTML'
        });
        await tgApi('answerCallbackQuery', { callback_query_id: cq.id });
        return res.status(200).json({ ok: true });
      }

      // Duyệt / Từ chối nạp tiền
      if (action === 'approve' || action === 'reject') {
        const txId = arg1;
        const rows = await sbFetch(`transactions?tx_id=eq.${encodeURIComponent(txId)}&limit=1`);
        const tx = rows?.[0];

        if (!tx) {
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: `Không tìm thấy mã GD ${txId}.`, show_alert: true });
          return res.status(200).json({ ok: true });
        }
        if (tx.status !== 'pending') {
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: `Giao dịch ${txId} đã xử lý trước đó.` });
          return res.status(200).json({ ok: true });
        }

        const newStatus = action === 'approve' ? 'approved' : 'rejected';
        await sbFetch(`transactions?tx_id=eq.${encodeURIComponent(txId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: newStatus })
        });

        if (newStatus === 'approved' && tx.username) {
          const user = await getUserByUsername(tx.username);
          if (user) {
            const newBalance = Number(user.balance || 0) + Number(tx.amount || 0);
            const newTotalDep = Number(user.total_deposited || 0) + Number(tx.amount || 0);
            const vip = calcVipInfo(newTotalDep);
            await sbFetch(`users?username=eq.${encodeURIComponent(tx.username)}`, {
              method: 'PATCH',
              body: JSON.stringify({
                balance: newBalance,
                total_deposited: newTotalDep,
                role: vip.role,
                vip_level: vip.level
              })
            });
          }
        }

        const statusLabel = newStatus === 'approved' ? 'ĐÃ DUYỆT CỘNG TIỀN' : 'ĐÃ TỪ CHỐI';
        await tgApi('editMessageText', {
          chat_id: cq.message.chat.id,
          message_id: cq.message.message_id,
          text: `${cq.message.text}\n\nTrạng thái: <b>${statusLabel}</b>`,
          parse_mode: 'HTML'
        });
        await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: statusLabel });
        return res.status(200).json({ ok: true });
      }

      // Hoàn thành hoặc Hủy & Hoàn tiền đơn hàng
      if (action === 'order_done' || action === 'order_refund') {
        const orderId = arg1;
        const rows = await sbFetch(`orders?order_id=eq.${encodeURIComponent(orderId)}&limit=1`);
        const ord = rows?.[0];

        if (!ord) {
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: `Không tìm thấy đơn ${orderId}.`, show_alert: true });
          return res.status(200).json({ ok: true });
        }
        if (String(ord.status).includes('Hoàn thành') || String(ord.status).includes('Đã hủy')) {
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: `Đơn ${orderId} đã xử lý rồi.` });
          return res.status(200).json({ ok: true });
        }

        if (action === 'order_done') {
          await sbFetch(`orders?order_id=eq.${encodeURIComponent(orderId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: 'Hoàn thành' })
          });

          await tgApi('editMessageText', {
            chat_id: cq.message.chat.id,
            message_id: cq.message.message_id,
            text: `${cq.message.text}\n\nTrạng thái: <b>ĐÃ GIAO HÀNG (HOÀN THÀNH)</b>`,
            parse_mode: 'HTML'
          });
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: 'Đã cập nhật: Hoàn thành' });
          return res.status(200).json({ ok: true });
        }

        if (action === 'order_refund') {
          const refundAmount = Number(ord.total || 0);
          await sbFetch(`orders?order_id=eq.${encodeURIComponent(orderId)}`, {
            method: 'PATCH',
            body: JSON.stringify({ status: 'Đã hủy & Hoàn tiền' })
          });

          const user = await getUserByUsername(ord.username);
          if (user && refundAmount > 0) {
            const newBalance = Number(user.balance || 0) + refundAmount;
            await sbFetch(`users?username=eq.${encodeURIComponent(ord.username)}`, {
              method: 'PATCH',
              body: JSON.stringify({ balance: newBalance })
            });

            await sbFetch('transactions', {
              method: 'POST',
              body: JSON.stringify({
                tx_id: 'RF' + Date.now().toString().slice(-7),
                username: ord.username,
                full_name: user.full_name,
                amount: refundAmount,
                transfer_content: `Hoàn tiền đơn ${orderId}`,
                status: 'approved',
                display_time: nowVn()
              })
            });
          }

          await tgApi('editMessageText', {
            chat_id: cq.message.chat.id,
            message_id: cq.message.message_id,
            text: `${cq.message.text}\n\nTrạng thái: <b>ĐÃ HỦY & HOÀN ${formatVnd(refundAmount)}</b>`,
            parse_mode: 'HTML'
          });
          await tgApi('answerCallbackQuery', { callback_query_id: cq.id, text: `Đã hoàn ${formatVnd(refundAmount)} cho khách` });
          return res.status(200).json({ ok: true });
        }
      }

      return res.status(200).json({ ok: true });
    }

    // ================= WEB API: REGISTER =================
    if (body.type === 'register') {
      const username = String(body.username || '').trim().toLowerCase();
      const fullName = String(body.fullName || '').trim();
      const phone = String(body.phone || '').trim();
      const passwordHash = String(body.passwordHash || '');

      if (!username || !passwordHash || !fullName) {
        return res.status(400).json({ ok: false, error: 'Thiếu thông tin đăng ký.' });
      }

      const existUser = await getUserByUsername(username);
      if (existUser) {
        return res.status(400).json({ ok: false, error: 'Tên đăng nhập đã tồn tại.' });
      }

      if (phone) {
        const phoneRows = await sbFetch(`users?phone=eq.${encodeURIComponent(phone)}&limit=1`);
        if (phoneRows?.length) {
          return res.status(400).json({ ok: false, error: 'Số điện thoại Zalo này đã được sử dụng.' });
        }
      }

      const created = await sbFetch('users', {
        method: 'POST',
        body: JSON.stringify({
          username,
          password_hash: passwordHash,
          full_name: fullName,
          phone,
          balance: 0,
          total_deposited: 0,
          role: 'Tập sự',
          vip_level: 0,
          used_giftcodes: []
        })
      });

      return res.status(200).json({ ok: true, user: sanitizeUser(created[0]) });
    }

    // ================= WEB API: LOGIN =================
    if (body.type === 'login') {
      const identifier = String(body.identifier || '').trim().toLowerCase();
      const passwordHash = String(body.passwordHash || '');

      let user = await getUserByUsername(identifier);
      if (!user && /^0\d{9,10}$/.test(identifier)) {
        const byPhone = await sbFetch(`users?phone=eq.${encodeURIComponent(identifier)}&limit=1`);
        user = byPhone?.[0] || null;
      }

      if (!user) {
        return res.status(404).json({ ok: false, error: 'Tài khoản không tồn tại.' });
      }
      if (user.password_hash !== passwordHash) {
        return res.status(401).json({ ok: false, error: 'Mật khẩu không chính xác.' });
      }

      return res.status(200).json({ ok: true, user: sanitizeUser(user) });
    }

    // ================= WEB API: UPDATE AVATAR =================
    if (body.type === 'update_avatar') {
      const username = String(body.username || '').trim().toLowerCase();
      const avatarUrl = String(body.avatarUrl || '');
      if (!username || !avatarUrl) {
        return res.status(400).json({ ok: false, error: 'Thiếu dữ liệu ảnh đại diện.' });
      }
      if (avatarUrl.length > 350000) {
        return res.status(400).json({ ok: false, error: 'Ảnh quá lớn, vui lòng chọn ảnh nhẹ hơn.' });
      }

      const updated = await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
        method: 'PATCH',
        body: JSON.stringify({ avatar_url: avatarUrl })
      });

      if (!updated || !updated.length) {
        return res.status(404).json({ ok: false, error: 'Không tìm thấy tài khoản.' });
      }
      return res.status(200).json({ ok: true, user: sanitizeUser(updated[0]) });
    }

    // ================= WEB API: REDEEM GIFTCODE =================
    if (body.type === 'redeem_giftcode') {
      const username = String(body.username || '').trim().toLowerCase();
      const code = String(body.code || '').trim().toUpperCase();

      const [user, giftRows] = await Promise.all([
        getUserByUsername(username),
        sbFetch(`giftcodes?code=eq.${encodeURIComponent(code)}&limit=1`)
      ]);

      if (!user) return res.status(404).json({ ok: false, error: 'Không tìm thấy tài khoản.' });
      const gift = giftRows?.[0];
      if (!gift || !gift.active) {
        return res.status(400).json({ ok: false, error: 'Giftcode không tồn tại hoặc đã hết hạn.' });
      }

      const maxUses = Number(gift.max_uses || 0);
      const usedCount = Number(gift.used_count || 0);
      if (maxUses > 0 && usedCount >= maxUses) {
        return res.status(400).json({ ok: false, error: 'Giftcode này đã hết lượt sử dụng.' });
      }

      const used = Array.isArray(user.used_giftcodes) ? user.used_giftcodes : [];
      if (used.includes(code)) {
        return res.status(400).json({ ok: false, error: 'Bạn đã sử dụng Giftcode này rồi.' });
      }

      const rawGiftAmount = Number(gift.amount || 0);
      if (rawGiftAmount < 0) {
        const absVal = Math.abs(rawGiftAmount);
        const percent = absVal >= 1000000 ? Math.floor(absVal / 1000000) : Math.min(100, absVal);
        const maxDiscount = absVal >= 1000000 ? (absVal % 1000000) * 1000 : 50000;
        return res.status(200).json({
          ok: true,
          type: 'percent',
          code,
          percent,
          maxDiscount
        });
      }

      const amount = Number(gift.amount || 0);
      const newBalance = Number(user.balance || 0) + amount;
      const newUsed = [...used, code];
      const nextUsedCount = usedCount + 1;
      const stillActive = maxUses === 0 || nextUsedCount < maxUses;

      const updated = await sbFetch(`users?username=eq.${encodeURIComponent(username)}`, {
        method: 'PATCH',
        body: JSON.stringify({ balance: newBalance, used_giftcodes: newUsed })
      });

      await sbFetch(`giftcodes?code=eq.${encodeURIComponent(code)}`, {
        method: 'PATCH',
        body: JSON.stringify({ used_count: nextUsedCount, active: stillActive })
      });

      await sbFetch('transactions', {
        method: 'POST',
        body: JSON.stringify({
          tx_id: 'GC' + Date.now().toString().slice(-6),
          username,
          full_name: user.full_name,
          amount,
          transfer_content: `GIFTCODE ${code}`,
          status: 'approved',
          display_time: nowVn()
        })
      });

      return res.status(200).json({ ok: true, amount, user: sanitizeUser(updated[0]) });
    }

    // ================= WEB API: DEPOSIT =================
    if (body.type === 'deposit') {
      const { txId, username, fullName, amount, note, createdAt } = body;
      const uname = String(username || '').trim().toLowerCase();
      const numAmount = Number(amount || 0);

      if (!txId || !uname || numAmount < 10000) {
        return res.status(400).json({ ok: false, error: 'Số tiền nạp tối thiểu 10.000đ' });
      }

      await sbFetch('transactions', {
        method: 'POST',
        body: JSON.stringify({
          tx_id: txId,
          username: uname,
          full_name: fullName || uname,
          amount: numAmount,
          transfer_content: note || '',
          status: 'pending',
          display_time: createdAt || nowVn()
        })
      });

      const formattedAmount = formatVnd(numAmount);
      const text = [
        '<b>CÚN STORE — YÊU CẦU NẠP TIỀN</b>',
        `Mã GD: <code>${txId}</code>`,
        `Khách hàng: <b>${fullName || uname}</b> (@${uname})`,
        `Số tiền: <b>${formattedAmount}</b>`,
        `Nội dung CK: <code>${note}</code>`,
        `Thời gian: ${createdAt || nowVn()}`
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

    // ================= WEB API: ORDER =================
    if (body.type === 'order') {
      const { orderId, username, productName, variantName, variantId, qty, total, voucherCode, zalo, targetLink, note, createdAt } = body;
      const uname = String(username || '').trim().toLowerCase();
      const rawTotal = Number(total || 0);
      const cleanVoucher = String(voucherCode || '').trim().toUpperCase();

      if (variantId) {
        const sRows = await sbFetch('bot_state?key=eq.stock_overrides&limit=1').catch(() => []);
        const sMap = (sRows && sRows[0] && sRows[0].value) || {};
        if (sMap[variantId] === true) {
          return res.status(400).json({ ok: false, error: 'Gói dịch vụ này vừa hết hàng, vui lòng chọn gói khác.' });
        }
      }

      const user = await getUserByUsername(uname);
      if (!user) return res.status(404).json({ ok: false, error: 'Tài khoản không tồn tại.' });

      const vip = calcVipInfo(user.total_deposited);
      const afterVip = Math.max(0, Math.round(rawTotal * (100 - vip.discountPct) / 100));

      let voucherDisc = 0;
      let validVoucherRow = null;
      if (cleanVoucher) {
        const vRows = await sbFetch(`giftcodes?code=eq.${encodeURIComponent(cleanVoucher)}&limit=1`);
        const vGift = vRows && vRows[0];
        const usedList = Array.isArray(user.used_giftcodes) ? user.used_giftcodes : [];
        if (vGift && vGift.active && Number(vGift.amount) < 0 && !usedList.includes(cleanVoucher)) {
          const mUses = Number(vGift.max_uses || 0);
          const uCount = Number(vGift.used_count || 0);
          if (mUses === 0 || uCount < mUses) {
            const absVal = Math.abs(Number(vGift.amount));
            const pct = absVal >= 1000000 ? Math.floor(absVal / 1000000) : Math.min(100, absVal);
            const maxD = absVal >= 1000000 ? (absVal % 1000000) * 1000 : 50000;
            const rawDisc = Math.floor((afterVip * pct) / 100);
            voucherDisc = Math.min(afterVip, Math.min(rawDisc, maxD));
            validVoucherRow = vGift;
          }
        }
      }

      const finalTotal = Math.max(0, afterVip - voucherDisc);

      if (Number(user.balance || 0) < finalTotal) {
        return res.status(400).json({ ok: false, error: 'Số dư tài khoản không đủ.' });
      }

      const newBalance = Number(user.balance) - finalTotal;
      const userPatch = { balance: newBalance };
      if (validVoucherRow && voucherDisc > 0) {
        const prevUsed = Array.isArray(user.used_giftcodes) ? user.used_giftcodes : [];
        userPatch.used_giftcodes = [...prevUsed, cleanVoucher];
      }

      const updatedUser = await sbFetch(`users?username=eq.${encodeURIComponent(uname)}`, {
        method: 'PATCH',
        body: JSON.stringify(userPatch)
      });

      if (validVoucherRow && voucherDisc > 0) {
        const nextCount = Number(validVoucherRow.used_count || 0) + 1;
        const mUses = Number(validVoucherRow.max_uses || 0);
        await sbFetch(`giftcodes?code=eq.${encodeURIComponent(cleanVoucher)}`, {
          method: 'PATCH',
          body: JSON.stringify({
            used_count: nextCount,
            active: mUses === 0 || nextCount < mUses
          })
        });
      }

      const finalNote = voucherDisc > 0
        ? `${note || ''} [Mã ${cleanVoucher}: -${voucherDisc.toLocaleString('vi-VN')}đ]`.trim()
        : (note || '');

      const orderStatus = targetLink ? 'Đang chạy Buff' : 'Đang xử lý - Chờ Admin giao';
      await sbFetch('orders', {
        method: 'POST',
        body: JSON.stringify({
          order_id: orderId,
          username: uname,
          user_rank: vip.role,
          product_name: productName,
          variant_name: variantName,
          qty: Number(qty || 1),
          total: finalTotal,
          zalo: zalo || '',
          target_link: targetLink || '',
          note: finalNote,
          status: orderStatus,
          display_time: createdAt || nowVn()
        })
      });

      await sbFetch('transactions', {
        method: 'POST',
        body: JSON.stringify({
          tx_id: orderId,
          username: uname,
          full_name: user.full_name,
          amount: -finalTotal,
          transfer_content: `Mua ${variantName} (x${qty})`,
          status: 'approved',
          display_time: createdAt || nowVn()
        })
      });

      const discountLine = vip.discountPct > 0
        ? `Ưu đãi hạng <b>${vip.role}</b> (-${vip.discountPct}%): Giá gốc ${formatVnd(rawTotal)} → <b>${formatVnd(finalTotal)}</b>`
        : `Tổng thanh toán: <b>${formatVnd(finalTotal)}</b>`;

      const text = [
        '<b>CÚN STORE — ĐƠN HÀNG MỚI</b>',
        `Mã ĐH: <code>${orderId}</code>`,
        `Khách hàng: @${uname} (${vip.role})`,
        `Dịch vụ: <b>${productName}</b> — ${variantName}`,
        `Số lượng: ${qty}`,
        discountLine,
        targetLink ? `Link cần buff: ${targetLink}` : '',
        `Zalo liên hệ: <code>${zalo}</code>`,
        note ? `Ghi chú: ${note}` : ''
      ].filter(Boolean).join('\n');

      await tgApi('sendMessage', {
        chat_id: ADMIN_CHAT_ID,
        text,
        parse_mode: 'HTML',
        reply_markup: {
          inline_keyboard: [[
            { text: 'Đã giao hàng', callback_data: `order_done:${orderId}` },
            { text: 'Hủy & Hoàn tiền', callback_data: `order_refund:${orderId}` }
          ]]
        }
      });

      return res.status(200).json({ ok: true, orderId, finalTotal, user: sanitizeUser(updatedUser[0]) });
    }

    return res.status(400).json({ ok: false, error: 'Loại yêu cầu không hợp lệ' });
  } catch (err) {
    console.error('API Error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Lỗi máy chủ' });
  }
}
