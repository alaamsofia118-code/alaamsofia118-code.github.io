# دليل رفع الموقع مجاناً وظهوره على جوجل (Google Search)

مجلد الموقع الكامل جاهز في:
`/home/antigravity/social-boost-site/`

---

## الخطوة 1: رفع الموقع على الإنترنت مجاناً (أسهل طريقة — 2 دقيقة)

### الخيار الأسهل: Netlify Drop (بدون برمجة)
1. افتح الموقع: https://app.netlify.com/drop
2. سجّل حساباً مجانياً.
3. اسحب مجلد `social-boost-site` بالكامل وأفلته في الصفحة.
4. سيعطيك Netlify رابطاً مباشراً جاهزاً فوراً (مثل `https://md-social.netlify.app`) يعمل على الجوال والكمبيوتر مع شهادة أمان HTTPS.

### خيارات مجانية أخرى
- **GitHub Pages**: ارفع ملفات المجلد على مستودع GitHub ثم فعّل **Settings → Pages**.
- **Cloudflare Pages** أو **Vercel**: ارفع المجلد وسيُنشأ لك رابط سريع ومجاني.

---

## الخطوة 2: تسجيل الموقع ليظهر في بحث جوجل (Google Search Console)

1. افتح: https://search.google.com/search-console
2. اختر **Add property** (إضافة موقع) وأدخل رابط موقعك (مثلاً `https://md-social.netlify.app`) تحت خيار **URL prefix**.
3. اختر طريقة التحقق **HTML tag**:
   - انسخ وسم `<meta name="google-site-verification" content="..." />`
   - ألصقه داخل `<head>` في ملف `index.html` ثم أعد رفع المجلد.
   - اضغط **Verify**.
4. عدّل السطر في ملفَي `robots.txt` و `sitemap.xml` واستبدل `YOUR-DOMAIN.com` برابط موقعك الفعلي.
5. من القائمة الجانبية في Google Search Console افتح **Sitemaps** وأضف `sitemap.xml`.
6. افتح **URL Inspection** وضع رابط صفحتك الرئيسية ثم اضغط **Request Indexing** (طلب الفهرسة).

---

## كيف تعدّل الأسعار أو تضيف خدمات جديدة؟
افتح ملف `app.js` وعدّل قائمة `SERVICES` في أعلى الملف (الاسم، الوصف، السعر لكل 1000، الحد الأدنى والأقصى، والمدة المتوقعة).

## بيانات التواصل الحالية داخل الموقع
- **رقم التحويل:** `01226508762`
- **حساب تليجرام:** `@MD_2_0_0_9` (`https://t.me/MD_2_0_0_9`)
