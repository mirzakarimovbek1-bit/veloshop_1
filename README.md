# VELOSHOP

HTML/CSS/vanilla JS internet-do'kon + Vercel Serverless Function (`/api/order`) orqali Telegram botga buyurtma yuborish.

## Tarkibi
- 168 ta velosiped, 12 kategoriya (`js/products.js`), 3 til (uz/en/ru), kun/tun rejimi, savatcha (localStorage), carousel, filter/qidiruv/saralash, demo ro'yxatdan o'tish.
- **Rasmlar:** har bir mahsulotga kategoriyasiga mos velosiped rasmi (SVG) kod orqali yaratiladi — tashqi havola yo'q, shuning uchun rasm hech qachon "sinmaydi". Haqiqiy foto qo'shish: rasmni `assets/images/` ga qo'ying va `js/products.js` boshidagi `PHOTOS` ga yozing, masalan `{ 'mtb-1': 'assets/images/mtb-1.jpg' }`. Foto yuklanmasa avtomatik SVG ko'rsatiladi.
- **Katalog — demo.** Brend va model kombinatsiyalari namunaviy; haqiqiy nom, narx va ombor miqdorini `products.js` da almashtiring. Server narxni shu fayldan oladi (`api/order.js` uni `require` qiladi), shuning uchun frontend va backend doim bir xil.

## Deploy (bosqichma-bosqich)
1. github.com da yangi repository oching (masalan `veloshop`).
2. Loyihani yuklang: `git init && git add . && git commit -m "init" && git branch -M main && git remote add origin <REPO_URL> && git push -u origin main`
3. vercel.com ga GitHub orqali kiring.
4. **Add New → Project** → `veloshop` repository'ni tanlang (Import).
5. Framework: **Other**, boshqa sozlamalarni o'zgartirmang → **Deploy**.
6. Vercel → Project → **Settings → Environment Variables**.
7. `TELEGRAM_BOT_TOKEN` = @BotFather bergan token.
8. `TELEGRAM_CHAT_ID` = admin yoki guruh ID (guruh ID odatda `-100...` bilan boshlanadi).
9. Har ikkalasi uchun **Production, Preview, Development** belgilang.
10. **Save**, so'ng **Deployments → ⋯ → Redeploy**.
11. Saytda mahsulot tanlab test buyurtma yuboring.

Token faqat Vercel'da turadi; frontend kodida yo'q. `.env` GitHub'ga yuklanmaydi (`.gitignore`).

## Telegram'ni sozlash va test
1. @BotFather → `/newbot` → token oling.
2. Botga `/start` yozing (guruh bo'lsa, botni guruhga qo'shing).
3. Chat ID: `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching va `chat.id` ni oling.
4. Test: saytda savatchaga mahsulot qo'shing → "Buyurtmani rasmiylashtirish" → forma → tasdiqlash. Botga xabar kelishi va saytda yashil xabar chiqishi kerak.
5. Xatolar: `500` — o'zgaruvchilar kiritilmagan; `502` — token/chat ID noto'g'ri yoki bot chatga yozolmaydi; `429` — rate limit (10 daqiqada 5 buyurtma).
6. Lokal test: `npm i -g vercel`, `.env.example` dan `.env.local` yarating, `vercel dev`.

## Autentifikatsiya haqida
`js/auth.js` — **faqat demo**: ma'lumotlar shu brauzerning localStorage'ida, serverga bormaydi. Haqiqiy akkauntlar uchun Supabase Auth, Firebase Auth yoki Auth.js kabi backend yechimidan foydalaning (parollar serverda hash qilinadi, sessiya httpOnly cookie orqali).

## Rate limiting haqida
`api/order.js` dagi limit xotirada saqlanadi (serverless instansiyalar orasida bo'lishilmaydi). Jiddiy himoya uchun Upstash Redis yoki Vercel WAF qo'shing.
