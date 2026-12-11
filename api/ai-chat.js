module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(200).json({
      reply: 'Cún AI chưa có GEMINI_API_KEY trên Vercel. Bạn nhắn Zalo Admin để được hỗ trợ ngay nhé!'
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
      '3. Chính sách hạng VIP (tính theo tổng nạp): Tập sự (0%), VIP 1 (từ 500k - ưu đãi giảm giá), VIP 2 (1 triệu - có quà tặng Zalo từ Admin), VIP 3 (1.5 triệu), VIP 4 (2 triệu), VIP 5 (3 triệu). Thanh toán tự động bằng số dư tài khoản sau khi nạp.\n\n' +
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

    const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite'];
    let data = null;
    let okResponse = false;

    for (let m = 0; m < modelsToTry.length; m += 1) {
      const modelName = modelsToTry[m];
      const response = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/' + modelName + ':generateContent?key=' + encodeURIComponent(apiKey),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: contents,
            generationConfig: {
              temperature: 0.45,
              maxOutputTokens: 1024
            }
          })
        }
      );
      data = await response.json();
      if (response.ok && data && !data.error) {
        okResponse = true;
        break;
      }
    }

    if (!okResponse) {
      const errMsg = (data && data.error && data.error.message) || 'Không thể kết nối model Gemini';
      return res.status(200).json({
        reply: 'Cún AI gặp lỗi từ Gemini API (' + errMsg + '). Bạn kiểm tra lại API Key nhé!'
      });
    }

    const candidate = data && data.candidates && data.candidates[0];
    const parts = candidate && candidate.content && candidate.content.parts;
    let reply = '';
    if (Array.isArray(parts)) {
      for (let j = 0; j < parts.length; j += 1) {
        if (parts[j] && parts[j].text) {
          reply += parts[j].text;
        }
      }
    }

    if (!reply.trim()) {
      reply = 'Mình chưa rõ ý bạn lắm, bạn cần nâng cấp tài khoản hay Buff tương tác nền tảng nào để mình báo giá chi tiết nhé?';
    }

    return res.status(200).json({ reply: reply.trim() });
  } catch (err) {
    return res.status(200).json({
      reply: 'Kết nối AI hơi chập chờn, bạn thử gửi lại hoặc liên hệ Zalo Admin góc dưới màn hình nhé!'
    });
  }
};
