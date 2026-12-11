module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      reply: 'Cún AI đang bảo trì kết nối máy chủ. Bạn có thể chọn trực tiếp gói dịch vụ bên ngoài hoặc nhắn Zalo Admin để được hỗ trợ ngay nhé!'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const message = String(body.message || '').trim().slice(0, 600);
    const catalog = String(body.catalog || '').slice(0, 7000);
    const userContext = String(body.userContext || '').slice(0, 1800);
    const rawHistory = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!message) {
      return res.status(400).json({ error: 'Thiếu nội dung tin nhắn' });
    }

    const systemPrompt =
      'Bạn là Cún AI — trợ lý CSKH và tư vấn chốt đơn thông minh của Cún Store.\n' +
      'Lĩnh vực kinh doanh:\n' +
      '1. Nâng cấp tài khoản chính chủ: YouTube Premium, Netflix, Spotify, Discord Nitro, ChatGPT Plus...\n' +
      '2. Dịch vụ Buff tương tác MXH: Tăng Like, Follow, View cho TikTok, Facebook, Instagram.\n' +
      '3. Chính sách hạng VIP (tính theo tổng nạp): Tập sự (0%), VIP 1 (từ 100k - có ưu đãi giảm giá), VIP 2 (từ 500k - có quà tặng Zalo từ Admin), VIP 3 (1 triệu), VIP 4 (1.5 triệu), VIP 5 (2 triệu). Thanh toán tự động bằng số dư tài khoản sau khi nạp.\n\n' +
      'Phong cách trả lời:\n' +
      '- Ngắn gọn (3-5 câu), tự nhiên, nhiệt tình như nhân viên CSKH người Việt, báo đúng giá từ danh mục.\n' +
      '- Nếu dịch vụ nào ghi trạng thái "Sắp ra mắt", hãy báo khách gói đó đang chuẩn bị mở và gợi ý gói tương tự đang hoạt động.\n\n' +
      'Quy tắc chốt đơn (BẮT BUỘC ĐÚNG ĐỊNH DẠNG):\n' +
      '- Khi tư vấn hoặc khách muốn đặt 1 gói Nâng cấp tài khoản có trong danh mục, chèn đúng 1 thẻ ở cuối câu: [OPEN:product_id] (ví dụ: [OPEN:youtube-premium]).\n' +
      '- Khi tư vấn hoặc khách muốn đặt 1 gói Buff MXH đang hoạt động (KHÔNG phải Sắp ra mắt), chèn đúng 1 thẻ ở cuối câu: [BUFF:platform:item_id] (ví dụ: [BUFF:tiktok:tt-like]).\n' +
      '- Chỉ chèn tối đa 1 thẻ mỗi câu trả lời. Không tự bịa ID ngoài danh mục.\n\n' +
      '=== DANH MỤC SẢN PHẨM & BẢNG GIÁ BUFF ===\n' + catalog + '\n\n' +
      '=== THÔNG TIN KHÁCH HÀNG HIỆN TẠI ===\n' + (userContext || 'Khách chưa đăng nhập.');

    const contents = [];
    for (let i = 0; i < rawHistory.length; i += 1) {
      const h = rawHistory[i];
      if (!h || !h.text) continue;
      const role = h.role === 'model' ? 'model' : 'user';
      if (contents.length === 0 && role !== 'user') continue;
      contents.push({
        role: role,
        parts: [{ text: String(h.text).slice(0, 600) }]
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: contents,
          generationConfig: { temperature: 0.45, maxOutputTokens: 400 }
        })
      }
    );

    const data = await response.json();
    const candidate = data && data.candidates && data.candidates[0];
    const part = candidate && candidate.content && candidate.content.parts && candidate.content.parts[0];
    const reply = (part && part.text) || 'Mình chưa rõ ý bạn lắm, bạn cần nâng cấp tài khoản hay Buff tương tác nền tảng nào để mình báo giá chi tiết nhé?';

    return res.status(200).json({ reply: reply });
  } catch (err) {
    return res.status(200).json({
      reply: 'Kết nối AI hơi chập chờn, bạn thử gửi lại hoặc liên hệ Zalo Admin góc dưới màn hình nhé!'
    });
  }
};