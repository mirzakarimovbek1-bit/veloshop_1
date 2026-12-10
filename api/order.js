'use strict';
const { products } = require('../js/products.js');
const BY_ID = Object.fromEntries(products.map(p => [p.id, p]));
const hits = new Map(); // oddiy rate limit (har bir IP uchun 10 daqiqada 5 ta buyurtma)
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const money = n => n.toLocaleString('en-US').replace(/,/g, ' ');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'Method not allowed' }); }
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return res.status(500).json({ ok: false, error: 'Server is not configured' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown', now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (arr.length >= 5) return res.status(429).json({ ok: false, error: 'Too many requests' });
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { return res.status(400).json({ ok: false, error: 'Invalid JSON' }); } }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'Empty body' });

  const name = String(b.name || '').trim(), address = String(b.address || '').trim(), comment = String(b.comment || '').trim();
  let digits = String(b.phone || '').replace(/\D/g, ''); if (digits.length === 9) digits = '998' + digits;
  if (name.length < 2 || name.length > 80) return res.status(400).json({ ok: false, error: 'Invalid name' });
  if (address.length < 5 || address.length > 200) return res.status(400).json({ ok: false, error: 'Invalid address' });
  if (!/^998\d{9}$/.test(digits)) return res.status(400).json({ ok: false, error: 'Invalid phone' });
  if (comment.length > 500) return res.status(400).json({ ok: false, error: 'Comment too long' });
  if (!Array.isArray(b.items) || b.items.length < 1 || b.items.length > 20) return res.status(400).json({ ok: false, error: 'Invalid items' });

  const merged = {};
  for (const it of b.items) {
    const q = Number(it && it.qty);
    if (!it || typeof it.id !== 'string' || !BY_ID[it.id] || !Number.isInteger(q) || q < 1 || q > 99) return res.status(400).json({ ok: false, error: 'Invalid item' });
    merged[it.id] = Math.min(99, (merged[it.id] || 0) + q);
  }
  let total = 0, lines = '';
  for (const id of Object.keys(merged)) {
    const p = BY_ID[id], q = merged[id], sum = p.price * q; total += sum; // narx faqat serverdagi katalogdan
    lines += `- ${esc(p.name)}\n  Soni: ${q}\n  Bir dona narxi: ${money(p.price)} so'm\n  Umumiy narxi: ${money(sum)} so'm\n`;
  }
  const ph = digits.replace(/^(\d{3})(\d{2})(\d{3})(\d{2})(\d{2})$/, '+$1 $2 $3 $4 $5');
  const text = `🛒 <b>YANGI VELOSHOP BUYURTMASI!</b>\n\n👤 Mijoz: ${esc(name)}\n📞 Telefon: ${ph}\n📍 Manzil: ${esc(address)}\n\n🚲 <b>BUYURTMA:</b>\n${lines}\n💰 <b>JAMI: ${money(total)} so'm</b>\n\n📝 Izoh: ${comment ? esc(comment) : '—'}`;

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true })
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: 'Telegram error' });
    return res.status(200).json({ ok: true, total });
  } catch (e) { return res.status(502).json({ ok: false, error: 'Telegram unreachable' }); }
};
