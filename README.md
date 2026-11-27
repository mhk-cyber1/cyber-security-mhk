# CYBER SECURITY MHK

**SECURE THE DIGITAL WORLD.**

منصة تعليمية للأمن السيبراني بالعربي والإنجليزي، بأسلوب مراكز العمليات الأمنية (SOC).
A bilingual (Arabic / English) cyber security learning platform in a SOC style.

---

## بالعربي

### شنو يحتوي الموقع
| القسم | الوصف |
|---|---|
| الرئيسية | خلفية شبكة متحركة، عدّادات، تأثيرات Glitch |
| المسارات والأدوات | ثمانية مجالات، أدوات أمنية مع فلترة وبحث |
| OWASP Top 10 وحماية الويب | شرح الثغرات وطرق الحماية |
| مختبر الشبكات | مخطط شبكة تفاعلي وتحليل الحزم |
| **مختبر الأمان** (جديد) | فاحص قوة كلمة المرور، مولّد كلمات مرور، مختبر تشفير (Caesar، Base64، Hex، SHA-256)، لعبة كشف التصيّد، تحديات CTF |
| الأكاديمية | ثمانية كورسات مع تتبع التقدم، **اختبار لكل كورس، وشهادة PNG** (جديد) |
| **القاموس** (جديد) | 42 مصطلحاً مع بحث وتصنيف |
| لوحة SOC | رسوم بيانية حية (Chart.js) |
| الطرفية | طرفية تفاعلية تعليمية |
| التواصل | نموذج تواصل يتحقق من المدخلات |
| **سياسة الخصوصية** (جديد) | تعرض ما يحفظه الموقع، مع زر لحذفه كله |
| **الوضع الفاتح** (جديد) | زر الشمس/القمر في الأعلى |

### طريقة الفتح (بدون أي شيء إضافي)
افتح ملف `index.html` بالضغط عليه مرتين. كل الملفات موجودة داخل المجلد (الخطوط، الأيقونات، المكتبات)، لذلك يشتغل **بدون إنترنت**.

### تشغيل الخادم الآمن (اختياري ومجاني)
الخادم يضيف ثلاث ميزات: نموذج تواصل حقيقي يحفظ الرسائل، حسابات مستخدمين، ومزامنة التقدم.
يحتاج فقط [Node.js](https://nodejs.org) بالإصدار 22.13 أو أحدث، **وما يحتاج تنصيب أي مكتبة**.

```bash
cd cyber-security-mhk
node server/server.js
```
بعدها افتح: http://localhost:3000

- **قراءة الرسائل:** `node server/list-messages.js`
- **مكان قاعدة البيانات:** `server/data/mhk.db`. لا ترفع هذا الملف إلى GitHub، فهو مضاف في `.gitignore`.

### النشر المجاني على الإنترنت
**GitHub Pages** (النسخة الثابتة، مجاناً):
1. سوّ حساب على github.com.
2. سوّ مستودع جديد عام (Public)، مثلاً `cyber-security-mhk`.
3. ارفع محتويات المجلد: `index.html` و `style.css` و `script.js` ومجلد `assets`. استخدم **Add file → Upload files**.
4. افتح **Settings → Pages**. من **Source** اختر `Deploy from a branch`، ثم `main` و `/ (root)`، ثم **Save**.
5. بعد دقيقة أو دقيقتين يصير الرابط: `https://اسم-حسابك.github.io/cyber-security-mhk/`

**Netlify Drop** (أسرع طريقة): افتح app.netlify.com/drop واسحب المجلد كله إلى الصفحة.

> على الاستضافة الثابتة يشتغل الموقع كاملاً، لكن نموذج التواصل يبقى تجريبياً ولا توجد حسابات. الخادم يحتاج استضافة تشغّل Node.js، مثل Render أو Railway (فيها خطط مجانية محدودة). هناك اضبط أمر التشغيل على `npm start` والمتغير `TRUST_PROXY=1`.

### فحص الجودة (Lighthouse)
1. افتح الموقع في Google Chrome.
2. اضغط `F12`، ثم افتح تبويب **Lighthouse**.
3. اختر **Navigation**، والجهاز Mobile أو Desktop، وفعّل الأقسام الأربعة.
4. اضغط **Analyze page load**.

> للحصول على نتيجة دقيقة، افحص الموقع عبر الخادم (http://localhost:3000) أو بعد النشر، وليس كملف مفتوح مباشرة، لأن الخادم يضغط الملفات ويرسل رؤوس الحماية.

### ميزات الحماية في الموقع نفسه
- **سياسة أمان المحتوى (CSP):** تمنع تشغيل أي سكربت من خارج الموقع، ولا يوجد أي سكربت مكتوب داخل HTML.
- **بدون اتصالات خارجية:** الخطوط والأيقونات و Chart.js محفوظة محلياً، فلا يوجد تتبع.
- **إدخال آمن:** كل النصوص تمر عبر `escapeHTML` قبل عرضها، للحماية من XSS.
- **تحديات CTF:** الأعلام مخزنة كبصمات SHA-256 فقط.
- **كلمات المرور المولّدة:** تُصنع بـ `crypto.getRandomValues`.
- **الخادم:**
  - كلمات المرور تُخزن بـ scrypt مع ملح عشوائي.
  - كوكي الجلسة بخاصيتي HttpOnly و SameSite=Strict، والقاعدة تحفظ بصمة الجلسة فقط.
  - حماية من CSRF: رأس مخصص، وفحص Origin، وفحص Fetch-Metadata.
  - تحديد عدد المحاولات (Rate limiting)، وحد 10KB لحجم الطلب.
  - استعلامات SQL مُجهّزة فقط، فلا يوجد حقن SQL.
  - حماية من Path Traversal.
  - رؤوس أمان كاملة: CSP و X-Frame-Options و nosniff و Referrer-Policy و Permissions-Policy و HSTS (على HTTPS).

---

## English

### Run it
- **Static:** double-click `index.html`. Everything is bundled, so it works offline.
- **Secure server (optional):** `node server/server.js` → http://localhost:3000. It needs Node.js 22.13+ and has zero npm dependencies.
  - Read the messages with `node server/list-messages.js`.
  - Environment variables: `PORT`, `HOST`, `TRUST_PROXY=1` (behind a hosting proxy only), and `MHK_DATA_DIR`.

### API (JSON, same-origin only)
| Method & path | Purpose |
|---|---|
| `GET /api/health` | server detection |
| `POST /api/contact` | save a contact message |
| `POST /api/register` · `POST /api/login` · `POST /api/logout` | accounts and sessions |
| `GET /api/me` · `DELETE /api/me` | current user, and delete the account with all its data |
| `PUT /api/progress` | save academy, quiz and CTF progress |

State-changing requests must send `X-MHK: 1` and `Content-Type: application/json`, and must come from the same origin.

### Free hosting
- **GitHub Pages:** upload `index.html`, `style.css`, `script.js` and `assets/` to a public repo, then open **Settings → Pages → Deploy from a branch → main / root**.
- **Netlify Drop:** drag the folder onto app.netlify.com/drop.
- **Server:** any Node.js host (for example Render or Railway). Use the start command `npm start` and set `TRUST_PROXY=1`.

### Lighthouse
Open Chrome DevTools (`F12`) → **Lighthouse** → **Analyze page load**. Audit the served version (localhost:3000 or the deployed URL), not `file://`.

### Project structure
```
index.html, style.css, script.js     core site
assets/data.js                       content and translations
assets/labs-data.js, labs.js/.css    Security Lab, quizzes, glossary, privacy, light theme
assets/server-sync.js                optional server mode (accounts, sync, contact)
assets/theme-init.js                 applies the saved theme before first paint
assets/vendor/                       self-hosted fonts, Bootstrap Icons, Chart.js (see LICENSES.md)
server/server.js                     zero-dependency secure Node server (node:sqlite)
server/list-messages.js              admin script that prints contact messages
```

### Licenses of bundled libraries
- Chart.js: MIT
- Bootstrap Icons: MIT
- Inter, Cairo, JetBrains Mono, Orbitron: SIL Open Font License 1.1

Full texts are in `assets/vendor/`.

All brands in the phishing game are fictional and use `.example` domains.
