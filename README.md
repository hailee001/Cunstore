# Cún Store — Tài khoản chính chủ & Buff MXH

Website bán tài khoản số chính chủ (Discord Nitro, Spotify, YouTube Premium, Netflix 4K, Locket Gold, Canva Pro, CapCut Pro, ChatGPT Plus, Google AI Pro, App chỉnh ảnh) và dịch vụ Buff Mạng Xã Hội (TikTok, Facebook, Instagram).

## Tính năng nổi bật

- **Giao diện Sáng / Tối** chuyển đổi mượt mà, hiển thị đầy đủ trên cả điện thoại và laptop.
- **Hệ thống tài khoản & Role VIP**: Mặc định `Tập sự`, tự động nâng hạng theo tổng tiền nạp (`VIP 1` từ 100k tham gia giảm giá, `VIP 2` từ 500k, `VIP 3` từ 1tr, `VIP 4` từ 1.5tr, `VIP 5` từ 2tr liên hệ Zalo Admin nhận quà).
- **Nạp tiền VietQR & Bot Telegram ẩn Token**: Thông báo duyệt nạp tiền trực tiếp về Telegram Admin qua Serverless Function `api/telegram.js`.
- **Lệnh quản trị Bot Telegram**:
  - `/suagia`: Mở bảng giá chọn danh mục & gói để sửa giá trực tiếp, tự đồng bộ lên web.
  - `/congtien <username> <số_tiền>`: Cộng tiền thủ công cho khách hàng.
  - `/trutien <username> <số_tiền>`: Trừ tiền thủ công của khách hàng.
  - `/giftcode <MÃ> <số_tiền>`: Tạo mã Giftcode mới và đẩy lên web hoạt động.

## Đẩy code lên GitHub & Deploy Vercel

```bash
git init
git add .
git commit -m "Update Cun Store"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

Sau khi import vào Vercel, thêm 2 Environment Variables:
- `TELEGRAM_BOT_TOKEN` = Token bot Telegram của bạn
- `TELEGRAM_ADMIN_CHAT_ID` = `7829265174`

Đăng ký Webhook để Bot nhận lệnh và nút bấm:
`https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://<ten-mien-vercel>.vercel.app/api/telegram`
