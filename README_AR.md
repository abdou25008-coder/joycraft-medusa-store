# متجر JoyCraft الإلكتروني (مبني على Medusa.js v2)

## مكونات المشروع

- `backend/` — نواة المتجر الرسمية من `medusajs/medusa-starter-default` (Medusa v2.18.0)، مع:
  - `src/scripts/seed-joycraft.ts` — سكريبت تهيئة كامل بهوية JoyCraft، فئات الحيوانات الأليفة الست، 6 منتجات رئيسية بالمتغيرات والأسعار والمخزون، ومناطق الشحن (North America + International) ومفتاح Publishable API Key.
  - `Dockerfile` — صورة إنتاجية جاهزة للنشر على Render أو Railway أو Docker.
- `storefront/public/` — واجهة المتجر السريعة المتكاملة بهوية JoyCraft:
  - دعم ثنائي اللغة **إنجليزي (الافتراضي للجمهور الأمريكي) / عربي (RTL)** بزر واحد.
  - كتالوج منتجات متوافق مع Medusa v2 Store API (`window.JOYCRAFT_CONFIG.MEDUSA_BACKEND_URL`).
  - بحث فوري، تصفية حسب الفئة، قائمة ترتيب مخصصة بدون `<select>`، نافذة معاينة المنتج واختيار الخيارات، سلة تسوق جانبية مع شريط الشحن المجاني ($50+).
- ملفات النشر الدائم:
  - `docker-compose.yml` — تشغيل محلي/VPS متكامل (PostgreSQL + Redis + Medusa Backend + Storefront).
  - `render.yaml` — نشر الباك إند وقاعدة بيانات PostgreSQL على Render.
  - `railway.json` — نشر الباك إند عبر Docker على Railway.
  - `storefront/public/_headers` — رؤوس أمان جاهزة لـ Cloudflare Pages / Netlify.
  - `.env.example` — قالب المتغيرات البيئية.

## خطوات النشر الدائم (مجاني بالكامل)

1. **رفع المشروع إلى GitHub** (بعد تثبيت إضافة GitHub وربط الحساب).
2. **نشر الواجهة (Storefront)** مجاناً على **Cloudflare Pages** أو **Netlify** مع تعيين مجلد النشر إلى `storefront/public`.
3. **نشر الباك إند (Medusa v2) + PostgreSQL** باستخدام `render.yaml` (على Render) أو `railway.json` (على Railway)، أو باستخدام Neon PostgreSQL المجاني.
4. **تشغيل التهيئة مرة واحدة** بعد التشغيل الأول للباك إند:
   ```bash
   npm run seed:joycraft
   ```
5. **ربط الواجهة بالباك إند** بضبط `MEDUSA_BACKEND_URL` و `MEDUSA_PUBLISHABLE_KEY` داخل `storefront/public/js/data.js`.
