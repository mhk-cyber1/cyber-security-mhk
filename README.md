# CYBER SECURITY MHK

**SECURE THE DIGITAL WORLD.**

منصة تعليمية للأمن السيبراني بالعربي والإنجليزي، بأسلوب مراكز العمليات الأمنية (SOC).
A bilingual (Arabic / English) cyber security learning platform in a SOC style.

---

## بالعربي

### صفحات الموقع
كل موضوع صار بصفحة مستقلة، وفوق كل صفحة قائمة رئيسية فيها ثلاث مجموعات منسدلة: **تعلّم** و**تدرّب** و**استكشف**.

| الصفحة | الملف | المحتوى |
|---|---|---|
| الرئيسية | `index.html` | واجهة متحركة، بطاقة "تقدّمك" لمتابعة آخر درس، دليل لكل الصفحات، مسار تعلّم من 8 خطوات |
| المبادئ الأساسية | `fundamentals.html` | **موضوع كامل بالعربي والإنجليزي**: مثلث CIA، الخطر، الضوابط، Zero Trust، سلسلة القتل، دراسة حالة Equifax، أطر NIST و ISO، أسئلة "اختبر نفسك" ومصادر |
| الاختراق الأخلاقي | `ethical-hacking.html` | **موضوع كامل**: القانون والإذن، مراحل اختبار الاختراق، الاستطلاع والفحص، CVSS، التقرير، الإفصاح المسؤول، دراسة حالة Hack the Pentagon، ومراحل تفاعلية |
| الأكاديمية | `academy.html` | ثمانية كورسات و54 درساً بالعربي والإنجليزي في مشغّل دروس (شرح، نقاط أساسية، رابط للموضوع الكامل)، وثلاثة مسارات تعلّم (الأساسيات، الفريق الأزرق، الفريق الأحمر) مع تتبع التقدم |
| القاموس | `glossary.html` | 136 مصطلحاً في 8 تصنيفات، مصطلح اليوم، بحث ورابط قابل للمشاركة (`?q=`)، وروابط للدروس |
| مختبر الأمان | `security-lab.html` | **موضوع كامل** عن المصادقة وكلمات المرور والتشفير والتصيّد، مع فاحص كلمات المرور، مختبر التشفير، ولعبة كشف التصيّد (16 رسالة: بريد، ورسائل SMS، ومحادثات بأسلوب واتساب) |
| تحديات CTF | `ctf.html` | **موضوع كامل** عن مسابقات CTF (الأنواع، الترميزات، توقيعات الملفات، القواعد، أماكن التدريب) مع 18 تحدياً بثلاثة مستويات (مبتدئ، متوسط، متقدم)، ولكل تحدٍّ طريقة حل تنفتح بعد التقاط العلم |
| الاختبارات والشهادات | `quizzes.html` | 10 أسئلة لكل كورس (80 سؤالاً)، اختبار شامل من 20 سؤالاً، مراجعة الأخطاء، إحصائيات، وتحميل الشهادة |
| الأدوات | `tools.html` | **موضوع كامل** عن عائلات الأدوات، المختبر الآمن، Nmap و Wireshark و Burp، الأدوات الدفاعية والتحقق من التنزيلات، مع مكتبة أدوات قابلة للبحث |
| مختبر الشبكات | `network-lab.html` | **موضوع كامل** عن النماذج والعناوين والتقسيم والبروتوكولات والهجمات، مع مخطط شبكة تفاعلي وحاسبة الشبكات الفرعية |
| مركز SOC | `soc.html` | **موضوع كامل** عن عمل مركز العمليات الأمنية والسجلات والفرز والاستجابة للحوادث، مع لوحة مراقبة حية وطرفية تعليمية |
| من نحن | `about.html` | الرسالة، قسم المؤسس (محمد حامد)، كيف نبني المحتوى، الأسئلة الشائعة، وقنوات التواصل |
| شروط الاستخدام | `terms.html` | الاستخدام الأخلاقي والقانوني، التقدّم والخصوصية، الشهادات، إخلاء الضمان، الملكية |
| سياسة الإفصاح عن الثغرات | `security-policy.html` | النطاق، طريقة الإبلاغ الخاص عبر GitHub، ماذا يحدث بعد البلاغ، الحماية للبحث بحسن نية |
| 404 | `404.html` | تظهر عند فتح رابط غير موجود |
| بدون إنترنت | `offline.html` | تظهر عند فتح صفحة لم تُحفظ بعد والجهاز غير متصل |

**الظهور في Google والمشاركة والتطبيق:** أمر البناء يكتب أيضاً `sitemap.xml` و `robots.txt` و `manifest.webmanifest` و `sw.js`. كل صفحة فيها رابط أساسي (canonical) وبطاقة مشاركة بصورتها الخاصة: لكل صفحة صورة بالعربي وصورة بالإنجليزي في `assets/share/` (عنوانها ووصفها وأيقونتها)، والصفحة الرئيسية بصورة `assets/og-image.png`. إذا غيّرت عنوان صفحة أو وصفها، شغّل `node tools/share-images.js` ثم أمر البناء (الاختبارات تنبهك إذا نسيت)، والموقع يُثبَّت على الموبايل كتطبيق (أيقونات `assets/icons/`)، والصفحات التي فتحتها تشتغل بدون إنترنت. لا تعدّل `sw.js` مباشرة: مصدره `src/sw.js`.

**الصفحات العربية:** كل صفحة إلها نسختين حقيقيتين: الإنجليزية بالمجلد الرئيسي (`ctf.html`) والعربية بمجلد `ar/` (`ar/ctf.html`)، والنص العربي مكتوب داخل الملف نفسه حتى يقرأه Google. زر اللغة رابط للنسخة الثانية ويحفظ اختيار الزائر، والمتصفح العربي يفتح النسخة العربية تلقائياً إذا الزائر ما اختار لغة. صفحة `404.html` وحدة للغتين.

**الكاتب والتواصل:** اسم الكاتب (`AUTHOR`) وقنوات التواصل (`CONTACT`) بأعلى `tools/build.js`. الاسم يظهر بقسم المؤسس، وبسطر "إعداد" بكل موضوع، وبأسفل كل صفحة، وبالبيانات المنظّمة (JSON-LD) لمحركات البحث. التواصل المباشر عبر تيليجرام (`CONTACT.telegram`، اليوزر بدون @) وواتساب (`CONTACT.whatsapp`، الرقم الدولي أرقام فقط مثل 9647xx)، ويظهران ببطاقات بقسم التواصل وبأيقونات بأسفل كل صفحة. الأسئلة العلنية عبر طلبات GitHub، والبلاغات الأمنية بشكل خاص عبر سياسة الإفصاح. بريد الموقع الرسمي (`CONTACT.email`) يظهر ببطاقة بقسم التواصل وبأيقونة بأسفل كل صفحة وبالبيانات المنظّمة، وبسياسة الإفصاح كطريقة إبلاغ لمن ما عنده حساب GitHub. **فعّل الإبلاغ الخاص بالمستودع:** Settings ← Code security ← Private vulnerability reporting ← Enable.

**النسخة الاحتياطية للتقدّم:** التقدّم محفوظ في المتصفح فقط، لذلك يقدر المتعلّم ينزّل ملف نسخة احتياطية ويسترجعه على أي جهاز (رابط "نسخة احتياطية لتقدّمك" أسفل كل صفحة، وبطاقة التقدّم في الرئيسية). الاسترجاع يفحص الملف ويدمجه مع الموجود بدون ما يحذف شي.

صفحات المواضيع فيها: فهرس جانبي يتبع القراءة، شريط تقدّم القراءة، وقت القراءة، أقسام "تعمّق أكثر" اختيارية، وأسئلة سريعة في النهاية.

### تعديل الصفحات
الهيدر والفوتر والقائمة مكتوبة **مرة وحدة** داخل `tools/build.js`، ومحتوى كل صفحة داخل `src/pages/`.
بعد أي تعديل شغّل هذا الأمر حتى تنبني الصفحات من جديد:
```bash
node tools/build.js
```
**الأيقونات:** الصفحات تحمّل نسخة صغيرة من Bootstrap Icons بيها بس الأيقونات المستخدمة (`assets/icon-font/`). إذا استخدمت أيقونة جديدة، أمر البناء يوقف ويكلك، فشغّل `python tools/subset-icons.py` (يحتاج `pip install fonttools brotli`) وبعدها أمر البناء.

لإضافة موضوع جديد: انسخ `src/pages/fundamentals.html` كقالب، وأضف الصفحة إلى `PAGES` و `GROUPS` و `PAGE_META` في `tools/build.js`، ثم شغّل أمر البناء.

### الاختبارات التلقائية
الأمر التالي يفحص الموقع كله بحوالي دقيقة، **وما يحتاج تنصيب أي مكتبة**:
```bash
npm test
```
- **`tests/build.test.js`:** الصفحات المبنية مطابقة لمصدرها، وكل صفحة (عربي وإنجليزي) آمنة وكاملة: سياسة CSP، بدون سكربت داخلي، روابط وملفات موجودة، اللغة والاتجاه، رابط النسخة الثانية، والترجمة كاملة. ويحل كل تحديات CTF بنفسه ليتأكد أن كل علم يمكن الوصول إليه، وأن التلميحات وطرق الحل لا تكشف العلم.
- **`tests/server.test.js`:** الخادم: رؤوس الحماية، منع الملفات الخاصة، حماية CSRF، الحسابات والجلسات، تنظيف بيانات التقدم، وتحديد المحاولات.
- **`tests/browser.test.js`:** يفتح الموقع بمتصفح Chrome مخفي: كل الصفحات بدون أخطاء، تبديل اللغة، شاشة البداية، المخططات، تحديات CTF ومستوياتها، رسائل التصيّد النصية، عرض صفحات المواضيع على شاشة هاتف بعرض 375 بكسل، النسخ الاحتياطي، والعمل بدون إنترنت. يحتاج Chrome أو Edge؛ إذا ما موجود يتخطّى هذا الجزء (أو حدّد مكانه بالمتغير `CHROME_PATH`).
- **`tests/quality.test.js`:** بوابة الجودة قبل النشر. **سهولة الوصول (WCAG 2.2 AA):** كل صفحة بالعربي والإنجليزي، بالثيم الغامق والفاتح: تباين النص، أسماء الأزرار والروابط والحقول لقارئ الشاشة، ترتيب العناوين، حجم الأزرار (24 بكسل على الأقل)، ورابط التخطي للمحتوى (الفحص نفسه في `tests/page-audit.js`). **السرعة:** حجم ما تحمّله كل صفحة بأول زيارة، وعدد الطلبات، وثبات الصفحة أثناء التحميل (CLS)، ووقت ظهور أكبر عنصر (LCP). إذا فشل أي فحص، ما ينشر الموقع.

كل تشغيل يستخدم خادماً خاصاً بيه وقاعدة بيانات فارغة بمجلد مؤقت، فما يلمس `server/data`. للفحص السريع بدون متصفح: `npm run test:quick`. وللتأكد إن الصفحات مبنية بعد آخر تعديل: `npm run check`.

نفس الاختبارات تشتغل تلقائياً على GitHub بعد كل رفعة (ملف `.github/workflows/publish.yml`)، والموقع ما ينشر إلا إذا نجحت كلها. وبعد النشر يبلّغ **IndexNow** (Bing ومحركات ثانية) بالصفحات اللي انضافت أو تغيّرت أو انحذفت بس، حتى تتأرشف بسرعة: `tools/indexnow.js` يقارن كل صفحة بالنسخة الحية قبل النشر، ومفتاحه العلني بملف `<المفتاح>.txt` اللي يكتبه أمر البناء. إذا رفض المحرك الطلب يظهر الخطأ بخطوة IndexNow بدون ما يوقف النشر. (Google ما يستخدم IndexNow، يقرا `sitemap.xml`.)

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
3. افتح **Settings → Pages**. من **Source** اختر **GitHub Actions**.
4. ارفع ملفات المشروع كلها (إلا مجلد `server/data`) من **Add file → Upload files**. أما ملف `.github/workflows/publish.yml` فسوّه من **Add file → Create new file**: اكتب المسار كامل بخانة الاسم والصق محتواه، لأن رفع المجلدات اللي يبدي اسمها بنقطة ما يضبط.
5. بعد كل رفعة يشغّل GitHub كل الاختبارات (تبويب **Actions**، حوالي دقيقتين). **إذا نجحت ينشر الموقع، وإذا فشلت يبقى الموقع السابق شغّال** وتشوف بالتبويب أي اختبار وقع. ينشر بس ملفات الموقع، ومجلدات `server` و `src` و `tools` و `tests` تبقى بالمستودع.
6. الرابط يصير: `https://اسم-حسابك.github.io/cyber-security-mhk/`
7. (اختياري) حتى يظهر الموقع في Google أسرع: أضفه في **Google Search Console** وأرسل له رابط `sitemap.xml`. إذا غيّرت اسم الحساب أو المستودع، عدّل `SITE_URL` في `tools/build.js` وأعد البناء. رمز إثبات الملكية (طريقة HTML tag) موجود في `SITE_VERIFY` بـ `tools/build.js` ويوضع بالصفحة الرئيسية فقط؛ لا تحذفه حتى لا تضيع الملكية. و **Bing Webmaster Tools** يستورد الموقع من Search Console بدون رمز خاص.

**Netlify Drop** (أسرع طريقة): افتح app.netlify.com/drop واسحب المجلد كله إلى الصفحة.

> على الاستضافة الثابتة يشتغل الموقع كاملاً، لكن نموذج التواصل يختفي (تبقى قنوات GitHub) ولا توجد حسابات. الخادم يحتاج استضافة تشغّل Node.js، مثل Render أو Railway (فيها خطط مجانية محدودة). هناك اضبط أمر التشغيل على `npm start` والمتغير `TRUST_PROXY=1`.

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
- **تحديات CTF:** الأعلام مخزنة كبصمات SHA-256 فقط. التحديات بملف `assets/labs-data.js` (`CTF`)، ولكل تحدٍّ مستوى (`level` من 1 إلى 3) ومهارة (`skill`) ورابط درس (`learn`) وطريقة حل (`solve`). وجدول التحديات بصفحة ctf.html ينبني تلقائياً من هذه القائمة.
- **"أين يقع هذا الموضوع":** كل صفحة موضوع تبين شنو تغطي من امتحان CompTIA Security+ SY0-801 و OWASP Top 10:2025 و MITRE ATT&CK و NIST CSF 2.0. الربط بـ `TOPIC_MAP` بملف `tools/build.js`، وتمت مراجعته على القوائم الرسمية بديسمبر 2026.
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
- **GitHub Pages:** in a public repo, set **Settings → Pages → Source** to **GitHub Actions**, then upload the project (never `server/data`). Create `.github/workflows/publish.yml` with **Add file → Create new file**, since web uploads skip folders whose names start with a dot. On every upload the workflow runs `npm test` and publishes only if every test passes; a failed run keeps the last good version online, and the Actions tab shows which test failed. Only the public site is published: `server/`, `src/`, `tools/` and `tests/` stay in the repo.
- **Search engines:** submit `sitemap.xml` in Google Search Console. Crawlers only read `robots.txt` at a domain root, so on a GitHub Pages project site the sitemap must be submitted there. If the address changes, update `SITE_URL` in `tools/build.js` and rebuild. The ownership code (method "HTML tag") lives in `SITE_VERIFY` in `tools/build.js` and is placed on the home page only; keep it, or Search Console drops the ownership. Bing Webmaster Tools imports the site from Search Console and needs no tag of its own.
- **Netlify Drop:** drag the folder onto app.netlify.com/drop.
- **Server:** any Node.js host (for example Render or Railway). Use the start command `npm start` and set `TRUST_PROXY=1`.

### Lighthouse
Open Chrome DevTools (`F12`) → **Lighthouse** → **Analyze page load**. Audit the served version (localhost:3000 or the deployed URL), not `file://`.

### Pages and build
Every topic has its own page, with a top menu of three dropdown groups (Learn, Practice, Explore), a breadcrumb and a page header.
The shared head, header, footer and dialogs live once in `tools/build.js`; each page's content lives in `src/pages/`.
After editing, rebuild the pages with `node tools/build.js` (or `npm run build`). The builder refuses to write inline scripts or `on*=` handlers, so the CSP stays strict.
Pages load `assets/icon-font/`, a copy of Bootstrap Icons with only the icons in use (17 KB instead of 130 KB). If a page or script uses a new icon, the build stops and says so: run `python tools/subset-icons.py` (needs `pip install fonttools brotli`), then build again.
Old one-page links such as `/#academy` still work: they redirect to the new page.

**Author and contact.** The author's name (`AUTHOR`) and the contact channels (`CONTACT`) are set once at the top of `tools/build.js`. The name appears in the founder section of `about.html`, in the byline of every topic and policy page, in the footer, in `<meta name="author">` and in the JSON-LD structured data (Organization, Person, Article). Direct messages go to Telegram (`CONTACT.telegram`, the username without @) and WhatsApp (`CONTACT.whatsapp`, the international number as digits only): each adds a card in the contact section and an icon in every footer, and the build stops if either is malformed. Public questions go to GitHub issues; security reports go privately through `security-policy.html` (enable **Settings → Code security → Private vulnerability reporting** on the repository). The site's own mailbox (`CONTACT.email`) adds an Email card, a footer icon, the Organization `email` in the structured data, and a way to report vulnerabilities in the policy for people without a GitHub account. On static hosting the contact form is hidden, because nothing could receive it; `server/server.js` turns it on.

Every page is built twice: English in the root (`ctf.html`) and Arabic in `ar/` (`ar/ctf.html`), with the text already in the HTML so search engines index both. Each page links its other version with `hreflang`, and `sitemap.xml` lists both. The language button is a link to the other version and saves the choice; a visitor with an Arabic browser who never chose opens the Arabic pages. `404.html` is a single page translated in the browser, and it uses the site's absolute path (`/cyber-security-mhk/…`, from `SITE_URL`) so it works at any depth; the Node server serves it with `/` instead.

### Tests
`npm test` checks the whole site in about a minute, with no npm packages (Node's own test runner):
- `tests/build.test.js`: the built pages match their sources, and every page in both languages is safe and complete (strict CSP, no inline scripts, links and files exist, lang/dir, language alternates, full translations, author and structured data, legal links). It also solves every CTF challenge from its own data, so each flag is reachable and no hint or walkthrough gives one away.
- `tests/server.test.js`: the server's security headers, private files, CSRF checks, accounts and sessions, progress cleaning and rate limits.
- `tests/browser.test.js`: the site in headless Chrome: every page without errors, language switching, the boot screen, charts, CTF flags and levels, SMS and chat messages in the phishing game, topic pages on a 375px phone screen, the contact form with the server, the founder bylines, the policy pages, progress backups and offline mode. It needs Chrome, Edge or Chromium (or `CHROME_PATH`); without one these tests are skipped.
- `tests/quality.test.js`: the quality gate before publishing. Accessibility (WCAG 2.2 AA) on every page in both languages and both themes: text contrast, names of buttons, links and fields, heading order, 24px targets, the skip link and more (the in-page audit is `tests/page-audit.js`; names come from Chrome's accessibility tree). Speed: what each page downloads on a first visit, its requests, layout shift (CLS) and largest contentful paint (LCP), against the limits in `BUDGET`.
- Share images: every indexed page has its own 1200 × 630 image per language in `assets/share/`, drawn by `node tools/share-images.js` (headless Chrome, `tools/share-card.html`) from the page's own title, description, section and icon. `tools/share-cards.json` keeps a fingerprint of each; the build tests fail when a title or description changed and the images were not drawn again.

Each run starts its own server with an empty database in the temp folder, so `server/data` is never touched. `npm run test:quick` skips the browser; `npm run check` only checks that the pages were rebuilt.
GitHub runs the same suite on every upload (`.github/workflows/publish.yml`) and publishes the site only when it passes. There, each failed test is listed by name on the run page (`tests/github-reporter.mjs`), and every wait on the browser has a time limit, so a stuck test fails within minutes instead of holding up the run. After publishing, the pages that were added, changed or removed (and only those) are sent to **IndexNow**, which shares them with Bing and the other participating engines: `tools/indexnow.js` compares every page in `sitemap.xml` with the live copy before the site is replaced, and the build writes the public key file `<key>.txt` next to `index.html` (the key is `KEY` in `tools/indexnow.js`). A refused request shows in the IndexNow job without failing the publish. Google does not use IndexNow; it reads `sitemap.xml`.

### Project structure
```
*.html (root)                        built pages: index, fundamentals, ethical-hacking, academy, glossary,
                                     security-lab, ctf, quizzes, tools, network-lab, soc, about, terms,
                                     security-policy, 404, offline
ar/*.html                            the same pages in Arabic (built; no 404)
sw.js, manifest.webmanifest         offline support and the installable app (generated; source: src/sw.js)
sitemap.xml, robots.txt             search engine files (generated)
<key>.txt                            IndexNow key file (generated from tools/indexnow.js)
src/pages/                           page content (edit these, then rebuild)
tools/build.js                       zero-dependency static page builder (--check: are the pages up to date?)
tests/                               automated tests (npm test): build, server, headless browser, accessibility and speed
tools/share-images.js                draws the share images in assets/share/ (template tools/share-card.html)
tools/indexnow.js                    after each publish: sends the added, changed and removed pages to IndexNow
.github/workflows/publish.yml        on GitHub: run the tests, publish to Pages only if they pass, then notify IndexNow
style.css, script.js                 core styles and scripts (menu, search, sections)
assets/pages.css, pages-data.js      multi-page layout, mega menu, topic template, page strings
assets/topic.js                      topic pages: table of contents, reading progress, self-check questions
assets/data.js                       content and translations
assets/academy-data.js               academy lesson notes and learning paths (academy, quizzes)
assets/labs-data.js, labs.js/.css    Security Lab, quizzes + final exam, glossary, home progress, privacy, progress backup, light theme
assets/server-sync.js                optional server mode (accounts, sync, contact)
assets/theme-init.js                 applies the saved theme before first paint and opens the visitor's language version
assets/og-image.png, assets/icons/   home page share image (1200 x 630) and app icons
assets/share/                        one share image per page and language (generated)
assets/vendor/                       self-hosted fonts, Bootstrap Icons, Chart.js (see LICENSES.md)
assets/icon-font/                    the Bootstrap Icons the site uses (generated by tools/subset-icons.py)
server/server.js                     zero-dependency secure Node server (node:sqlite)
server/list-messages.js              admin script that prints contact messages
```

### Licenses of bundled libraries
- Chart.js: MIT
- Bootstrap Icons: MIT
- Inter, Cairo, JetBrains Mono, Orbitron: SIL Open Font License 1.1

Full texts are in `assets/vendor/`.

All brands in the phishing game are fictional and use `.example` domains; phone numbers use the 555-01xx range kept for fiction. CTF challenges live in `CTF` in `assets/labs-data.js` (level 1–3, skill, lesson link, walkthrough); the challenge table on ctf.html is built from that list. Each topic page shows the Security+ SY0-801 domains, OWASP Top 10:2025 items, MITRE ATT&CK techniques and NIST CSF 2.0 functions it covers (`TOPIC_MAP` in `tools/build.js`).
