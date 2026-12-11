# VacuNova — changyutgichlar internet-do‘koni

Premium ko‘rinishdagi, HTML5 + CSS3 + Vanilla JavaScript asosidagi ko‘p sahifali demo do‘kon. `assets/images/products/` ichida yuborilgan arxivdan olingan 39 ta original rasm mavjud.

## Ishga tushirish
1. ZIP faylni oching.
2. VS Code’da `VacuNova` papkasini oching.
3. `index.html` faylini Live Server bilan oching. Savatcha, sevimlilar, taqqoslash va ko‘rinish sozlamalari brauzer `localStorage` orqali ishlaydi.
4. Telegram buyurtma integratsiyasini tekshirish uchun loyihani Vercel yoki Netlify’ga deploy qiling va server environment variables kiriting.

> Muhim: katalogdagi narxlar namunaviy. Mahsulot nomlari rasmlarga qarab berilgan tavsifiy nomlardir. Rasmda ko‘rinmaydigan quvvat, filtr, kafolat kabi texnik ma’lumotlar tasdiqlangan fakt sifatida keltirilmagan. Saytdagi sharhlar ham namuna ekanligi ko‘rsatilgan.

## Sahifalar
`index.html`, `catalog.html`, `categories.html`, `product.html`, `deals.html`, `cart.html`, `wishlist.html`, `compare.html`, `checkout.html`, `success.html`, `about.html`, `contact.html`, `faq.html`, `delivery.html`, `warranty.html`, `login.html`, `register.html`, `profile.html`, `orders.html`, `404.html`.

## Asosiy funksiyalar
- 39 ta mahsulot, qidiruv, kategoriya filtri va saralash.
- Savatcha, miqdor boshqaruvi, sevimlilar va 4 tagacha mahsulotni taqqoslash.
- Dark/Light rejim va UZ/RU/EN interfeys tanlovi.
- Checkout validatsiyasi va buyurtmalar tarixini brauzerda ko‘rish.
- Telegram server integratsiyasi uchun Vercel API va Netlify Function.

## Telegram bot sozlash

1. Telegram’da BotFather orqali bot yarating va bot tokenini oling.
2. Buyurtmalar boradigan chat yoki guruh ID sini aniqlang. Bot guruhga qo‘shilgan va xabar yuborish huquqiga ega bo‘lsin.
3. Hosting sozlamalarida quyidagi Environment Variables ni qo‘shing:
   - `TELEGRAM_BOT_TOKEN` — bot tokeni
   - `TELEGRAM_CHAT_ID` — chat ID
4. Vercel’da loyiha root papkasi `VacuNova` bo‘lsin. API endpoint: `/api/order`.
5. Netlify’da `netlify.toml` funksiyalar papkasini va `/api/order` redirectini sozlaydi. Environment Variables ni Site configuration → Environment variables bo‘limiga kiriting.
6. Deploydan keyin checkout orqali sinov buyurtmasi yuboring. Telegram konfiguratsiyasi bo‘lmasa, server xatolik qaytaradi va sayt muvaffaqiyatli yuborildi deb ko‘rsatmaydi.

## GitHub va Vercel
1. GitHub’da yangi repository yarating.
2. `VacuNova` papkasi ichidagi fayllarni repository’ga yuklang.
3. Vercel’da Add New → Project orqali repository’ni import qiling.
4. Framework preset: Other. Build command talab qilinmaydi.
5. Environment Variables’ni kiriting va Deploy qiling.

## Netlify
1. GitHub repository’ni Netlify’ga import qiling.
2. Build command bo‘sh qoldiring, publish directory `.`.
3. `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` ni environment variables sifatida qo‘shing.
4. Deploy qiling.

## Mahsulotlarni o‘zgartirish
- Mahsulot nomi, kategoriya, narx, tavsif va xususiyatlar: `js/products.js`.
- Mahsulot rasmlari: `assets/images/products/product-01.jpg` dan `product-39.jpg` gacha.
- Ranglar va dizayn: `css/style.css` ichidagi `:root` o‘zgaruvchilari.
- Mobil moslashuv: `css/responsive.css`.
- Navbar, tarjima matnlari va UI logikasi: `js/app.js`.
- Aloqa sahifasidagi namunaviy kontaktlarni `js/app.js` ichidagi `contact` kontentidan o‘zgartiring.

## Xavfsizlik va cheklovlar
- Telegram token faqat server environment variables’da turadi; frontend’ga qo‘yilmaydi.
- Ro‘yxatdan o‘tish/kirish hozircha demo. U haqiqiy autentifikatsiya emas; parol serverda xavfsiz saqlanmaydi va demo rejimda login ma’lumoti saqlash uchun mo‘ljallanmagan.
- Savatcha va buyurtma tarixi brauzerning localStorage’ida saqlanadi. Bu server bazasi yoki boshqa qurilmalarga sinxronlash emas.
- To‘lov provayderi, real ombor qoldig‘i, mijoz akkauntlari va administrator paneli ulanmagan.
- Narx va mavjudlikni haqiqiy savdo boshlanishidan oldin tekshirib, yangilang.

## Texnik eslatma
Loyiha statik sahifalar va bitta umumiy JavaScript modulidan foydalanadi. `product.html?id=12` mahsulot tafsilotlarini ochadi. `catalog.html?category=Uy%20uchun` kategoriya filtri bilan ochiladi.
