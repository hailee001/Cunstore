const webpush = require('web-push');

if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:admin@cunstore.vn',
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

// Lưu tạm danh sách subscription trên memory instance (hoặc đồng bộ vào Supabase/KV hiện có)
global.__CUNSTORE_PUSH_SUBS = global.__CUNSTORE_PUSH_SUBS || {};

async function sendPushToUser(username, payload) {
  if (!process.env.VAPID_PUBLIC_KEY || !process.env.VAPID_PRIVATE_KEY) return false;
  const key = String(username || '').toLowerCase();
  const sub = global.__CUNSTORE_PUSH_SUBS[key];
  if (!sub) return false;
  try {
    await webpush.sendNotification(sub, JSON.stringify(payload));
    return true;
  } catch (e) {
    if (e && (e.statusCode === 404 || e.statusCode === 410)) {
      delete global.__CUNSTORE_PUSH_SUBS[key];
    }
    return false;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    return res.status(200).json({
      publicKey: process.env.VAPID_PUBLIC_KEY || ''
    });
  }

  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    if (body.action === 'subscribe' && body.username && body.subscription) {
      global.__CUNSTORE_PUSH_SUBS[String(body.username).toLowerCase()] = body.subscription;
      return res.status(200).json({ ok: true });
    }
    if (body.action === 'notify' && body.username) {
      const sent = await sendPushToUser(body.username, {
        title: body.title || 'Cún Store',
        body: body.body || 'Bạn có cập nhật mới từ Cún Store!',
        url: body.url || '/'
      });
      return res.status(200).json({ ok: true, sent: sent });
    }
  }

  return res.status(400).json({ error: 'Invalid request' });
};

module.exports.sendPushToUser = sendPushToUser;