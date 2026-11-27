/* =========================================================
   CYBER SECURITY MHK — assets/labs-data.js
   Bilingual (EN / AR) content for the add-on features:
   Security Lab, quizzes, glossary, privacy policy, accounts.
   Loaded after data.js and before script.js: its UI strings
   are merged into the main dictionary so data-i18n works.
   All names, e-mail addresses and links in the phishing game
   are fictional and use the reserved ".example" domain.
   ========================================================= */
window.MHK_LABS_DATA = (function () {
  'use strict';

  /* ---------------------------------------------------------
     1. UI STRINGS
     --------------------------------------------------------- */
  const I18N = {
    en: {
      'nav.seclab': "Security Lab",
      'ui.theme': "Toggle light / dark mode",
      'ui.themeLabel': "Light mode",
      'ui.copy': "Copy",
      'ui.copied': "Copied to the clipboard",
      'ui.copyFail': "Copy is blocked here. The text is selected, so press Ctrl+C.",
      'toast.themeLight': "Light mode on",
      'toast.themeDark': "Dark mode on",
      'footer.privacy': "No cookies, no tracking, no external requests.",
      'search.lab': "Security Lab",
      'search.term': "Glossary",
      'search.challenge': "CTF",
      'contact.successServer': "Thank you! Your message was sent and saved securely on the server.",
      'contact.errServer': "The server could not be reached. Please try again in a moment.",

      'seclab.kicker': "05 // Practice Zone",
      'seclab.title': "Security Lab",
      'seclab.sub': "Hands-on tools and challenges that run entirely in your browser.",
      'seclab.tabs': "Security lab tools",

      'pw.tab': "Password Checker",
      'pw.title': "How strong is your password?",
      'pw.intro': "Type any password to see how long it would take to guess. The check happens only in this browser tab and nothing is saved.",
      'pw.label': "Password to test",
      'pw.placeholder': "Type a password to test…",
      'pw.show': "Show password",
      'pw.hide': "Hide password",
      'pw.entropy': "Estimated entropy",
      'pw.online': "Online attack (100 guesses / hour)",
      'pw.offline': "Offline attack (10 billion guesses / second)",
      'pw.bits': "bits",
      'pw.empty': "Start typing to see the analysis.",
      'pw.lvl0': "Very weak",
      'pw.lvl1': "Weak",
      'pw.lvl2': "Fair",
      'pw.lvl3': "Strong",
      'pw.lvl4': "Very strong",
      'pw.chkLength': "At least 12 characters",
      'pw.chkLower': "Lowercase letters (a–z)",
      'pw.chkUpper': "Uppercase letters (A–Z)",
      'pw.chkDigit': "Numbers (0–9)",
      'pw.chkSymbol': "Symbols (!@#$…)",
      'pw.chkCommon': "Not a commonly used password",
      'pw.chkPattern': "No obvious sequences or repeats",
      'pw.wCommon': "This is one of the most common passwords. Attackers try these first.",
      'pw.wCommonBase': "Built on a common word or password. Attackers try these with numbers and symbols added (Summer2024!, P@ssw0rd).",
      'pw.wSeq': "Contains a keyboard or alphabet sequence such as 1234 or qwerty.",
      'pw.wRepeat': "Contains repeated characters such as aaa or 111.",
      'pw.wYear': "Contains a year. Dates and birthdays are easy to guess.",
      'pw.wShort': "Shorter than 12 characters. Length is the strongest defence.",
      'pw.instant': "Instantly",
      'pw.forever': "Longer than the age of the universe",
      'pw.genTitle': "Strong password generator",
      'pw.length': "Length",
      'pw.optUpper': "Uppercase A–Z",
      'pw.optDigits': "Digits 0–9",
      'pw.optSymbols': "Symbols !@#$",
      'pw.generate': "Generate a new password",
      'pw.genNote': "Uses the browser's cryptographic random generator (crypto.getRandomValues).",

      'cx.tab': "Crypto Lab",
      'cx.title': "Encoding, encryption and hashing",
      'cx.intro': "Pick a method, type some text and watch how it changes. These three ideas are often confused.",
      'cx.modes': "Method",
      'cx.input': "Input",
      'cx.output': "Output",
      'cx.encrypt': "Encrypt",
      'cx.decrypt': "Decrypt",
      'cx.encode': "Encode",
      'cx.decode': "Decode",
      'cx.shift': "Shift (key)",
      'cx.bruteTitle': "Crack it: all 25 possible shifts",
      'cx.bruteHint': "With only 25 keys, an attacker simply tries them all. Can you spot the readable line?",
      'cx.avalancheTitle': "Avalanche effect",
      'cx.avalancheText': "Your text with only its last character changed gives a completely different hash:",
      'cx.bitsChanged': "bits changed out of 256",
      'cx.errBase64': "This is not valid Base64. It may contain characters outside A–Z, a–z, 0–9, + and /.",
      'cx.errHex': "This is not valid hex. Use pairs of 0–9 and a–f, for example 48 65 6c 6c 6f.",
      'cx.kind': "Type",
      'cx.reversible': "Reversible?",
      'cx.key': "Needs a key?",
      'cx.usedFor': "Used for",
      'cx.yes': "Yes",
      'cx.no': "No",

      'ph.tab': "Phishing Detective",
      'ph.title': "Phishing Detective",
      'ph.intro': "Read each message and decide: is it safe or a phishing attempt? All senders and links are fictional.",
      'ph.progress': "Message {i} of {n}",
      'ph.score': "Score",
      'ph.from': "From",
      'ph.subject': "Subject",
      'ph.linkTo': "The button really opens:",
      'ph.attachment': "Attachment",
      'ph.askLegit': "Looks safe",
      'ph.askPhish': "Phishing",
      'ph.correct': "Correct!",
      'ph.wrong': "Not quite.",
      'ph.isPhish': "This message is a phishing attempt.",
      'ph.isLegit': "This message is legitimate.",
      'ph.flags': "What to look for",
      'ph.next': "Next message",
      'ph.finish': "See my results",
      'ph.resultTitle': "Your results",
      'ph.resultText': "You judged {s} of {n} messages correctly.",
      'ph.tipsTitle': "Remember these five checks",
      'ph.restart': "Play again",

      'ctf.tab': "CTF Challenges",
      'ctf.title': "Capture the Flag",
      'ctf.intro': "Solve each puzzle to find a flag in the form MHK{...}. Flags are checked by comparing SHA-256 hashes, so the answers are not stored in the code.",
      'ctf.points': "pts",
      'ctf.solved': "Solved",
      'ctf.submit': "Submit",
      'ctf.flagLabel': "Flag",
      'ctf.hint': "Show a hint",
      'ctf.correct': "Correct flag! +{p} points",
      'ctf.wrong': "That is not the flag. Check the format MHK{...} and try again.",
      'ctf.score': "{s} / {t} points · {n} of {m} solved",
      'ctf.reset': "Reset progress",
      'ctf.resetConfirm': "Click again to reset",
      'ctf.resetDone': "CTF progress was reset",
      'ctf.allDone': "All flags captured. Excellent work!",

      'quiz.start': "Take the quiz",
      'quiz.note': "Every course has a short quiz. Score 80% or more to download a certificate of completion.",
      'quiz.kicker': "Course quiz",
      'quiz.progress': "Question {i} of {n}",
      'quiz.next': "Next question",
      'quiz.finish': "See my score",
      'quiz.correct': "Correct",
      'quiz.wrong': "Incorrect",
      'quiz.result': "You scored {s} / {n} ({p}%)",
      'quiz.pass': "Passed! You can now download your certificate.",
      'quiz.fail': "You need 80% to pass. Review the lessons and try again.",
      'quiz.retry': "Try again",
      'quiz.back': "Back to the course",
      'quiz.best': "Best score",
      'quiz.certName': "Your name as it should appear on the certificate",
      'quiz.certNamePh': "Full name",
      'quiz.certBtn': "Download certificate (PNG)",
      'quiz.certErr': "Please enter a name between 2 and 40 characters.",
      'quiz.certDone': "Certificate downloaded",
      'quiz.certNote': "Educational certificate from this learning platform. It is not an accredited qualification.",

      'cert.heading': "CERTIFICATE OF COMPLETION",
      'cert.presented': "This certifies that",
      'cert.completed': "has successfully completed the course",
      'cert.score': "Quiz score",
      'cert.date': "Date",
      'cert.id': "Certificate ID",
      'cert.footer': "Educational certificate issued by the CYBER SECURITY MHK learning platform. Not an accredited qualification.",

      'gl.kicker': "07 // Vocabulary",
      'gl.title': "Security Glossary",
      'gl.sub': "Key cybersecurity terms in English and Arabic, explained simply.",
      'gl.searchLabel': "Search the glossary",
      'gl.search': "Search terms in English or Arabic…",
      'gl.empty': "No terms match your search.",
      'gl.count': "terms",

      'privacy.link': "Privacy Policy",
      'privacy.kicker': "Your data, your control",
      'privacy.title': "Privacy Policy",
      'privacy.updated': "Last updated: 27 November 2026",
      'privacy.stored': "Saved in this browser right now",
      'privacy.none': "Nothing is saved yet.",
      'privacy.clear': "Delete everything this site saved on this device",
      'privacy.confirm': "Click again to confirm",
      'privacy.cleared': "All saved data was removed from this browser. Reloading…",

      'acc.open': "Account",
      'acc.kicker': "Secure server mode",
      'acc.title': "Your account",
      'acc.login': "Sign in",
      'acc.register': "Create account",
      'acc.name': "Name",
      'acc.email': "Email",
      'acc.password': "Password",
      'acc.passwordHint': "At least 10 characters. It is stored only as a salted scrypt hash.",
      'acc.welcome': "Signed in as {name}",
      'acc.synced': "Your academy progress, quiz scores and CTF flags are saved to your account.",
      'acc.logout': "Sign out",
      'acc.loggedOut': "You signed out",
      'acc.delete': "Delete my account and data",
      'acc.deleteConfirm': "Click again to delete permanently",
      'acc.deleted': "Your account and data were deleted",
      'acc.errCreds': "The email or password is incorrect.",
      'acc.errExists': "An account with this email already exists.",
      'acc.errRate': "Too many attempts. Please wait a few minutes and try again.",
      'acc.errName': "Please enter a name between 2 and 60 characters.",
      'acc.errEmail': "Please enter a valid email address.",
      'acc.errPassword': "The password must be at least 10 characters.",
      'acc.errGeneric': "Something went wrong. Please try again.",
      'acc.serverOn': "Secure server connected",
      'acc.signedIn': "Welcome, {name}"
    },
    ar: {
      'nav.seclab': "مختبر الأمان",
      'ui.theme': "التبديل بين الوضع الفاتح والداكن",
      'ui.themeLabel': "الوضع الفاتح",
      'ui.copy': "نسخ",
      'ui.copied': "تم النسخ إلى الحافظة",
      'ui.copyFail': "النسخ غير مسموح هنا. النص محدد، اضغط Ctrl+C.",
      'toast.themeLight': "تم تفعيل الوضع الفاتح",
      'toast.themeDark': "تم تفعيل الوضع الداكن",
      'footer.privacy': "بدون كوكيز، بدون تتبع، بدون أي اتصال خارجي.",
      'search.lab': "مختبر الأمان",
      'search.term': "القاموس",
      'search.challenge': "تحدي CTF",
      'contact.successServer': "شكراً لك! تم إرسال رسالتك وحفظها بأمان على الخادم.",
      'contact.errServer': "تعذّر الاتصال بالخادم. حاول مرة أخرى بعد قليل.",

      'seclab.kicker': "05 // منطقة التطبيق",
      'seclab.title': "مختبر الأمان",
      'seclab.sub': "أدوات وتحديات عملية تعمل بالكامل داخل متصفحك.",
      'seclab.tabs': "أدوات مختبر الأمان",

      'pw.tab': "فاحص كلمة المرور",
      'pw.title': "ما مدى قوة كلمة المرور؟",
      'pw.intro': "اكتب أي كلمة مرور لترى كم يحتاج المهاجم لتخمينها. الفحص يتم داخل هذا التبويب فقط ولا يُحفظ أي شيء.",
      'pw.label': "كلمة المرور المراد فحصها",
      'pw.placeholder': "اكتب كلمة مرور لفحصها…",
      'pw.show': "إظهار كلمة المرور",
      'pw.hide': "إخفاء كلمة المرور",
      'pw.entropy': "العشوائية التقديرية (Entropy)",
      'pw.online': "هجوم عبر الإنترنت (100 محاولة في الساعة)",
      'pw.offline': "هجوم دون اتصال (10 مليارات محاولة في الثانية)",
      'pw.bits': "بت",
      'pw.empty': "ابدأ الكتابة لرؤية التحليل.",
      'pw.lvl0': "ضعيفة جداً",
      'pw.lvl1': "ضعيفة",
      'pw.lvl2': "متوسطة",
      'pw.lvl3': "قوية",
      'pw.lvl4': "قوية جداً",
      'pw.chkLength': "12 حرفاً على الأقل",
      'pw.chkLower': "أحرف صغيرة (a–z)",
      'pw.chkUpper': "أحرف كبيرة (A–Z)",
      'pw.chkDigit': "أرقام (0–9)",
      'pw.chkSymbol': "رموز (!@#$…)",
      'pw.chkCommon': "ليست من كلمات المرور الشائعة",
      'pw.chkPattern': "بدون تسلسلات أو تكرار واضح",
      'pw.wCommon': "هذه من أكثر كلمات المرور شيوعاً، والمهاجمون يجربونها أولاً.",
      'pw.wCommonBase': "مبنية على كلمة أو كلمة مرور شائعة. المهاجمون يجربونها مع إضافة أرقام ورموز (Summer2024! أو P@ssw0rd).",
      'pw.wSeq': "تحتوي على تسلسل من لوحة المفاتيح أو الحروف مثل 1234 أو qwerty.",
      'pw.wRepeat': "تحتوي على أحرف مكررة مثل aaa أو 111.",
      'pw.wYear': "تحتوي على سنة. التواريخ وأعياد الميلاد سهلة التخمين.",
      'pw.wShort': "أقصر من 12 حرفاً. الطول هو أقوى حماية.",
      'pw.instant': "فوراً",
      'pw.forever': "أطول من عمر الكون",
      'pw.genTitle': "مولّد كلمات مرور قوية",
      'pw.length': "الطول",
      'pw.optUpper': "أحرف كبيرة A–Z",
      'pw.optDigits': "أرقام 0–9",
      'pw.optSymbols': "رموز !@#$",
      'pw.generate': "توليد كلمة مرور جديدة",
      'pw.genNote': "يستخدم مولّد الأرقام العشوائية المشفّر في المتصفح (crypto.getRandomValues).",

      'cx.tab': "مختبر التشفير",
      'cx.title': "الترميز والتشفير والتجزئة",
      'cx.intro': "اختر طريقة، واكتب نصاً، وشاهد كيف يتغير. هذه المفاهيم الثلاثة يخلط بينها كثيرون.",
      'cx.modes': "الطريقة",
      'cx.input': "المُدخل",
      'cx.output': "الناتج",
      'cx.encrypt': "تشفير",
      'cx.decrypt': "فك التشفير",
      'cx.encode': "ترميز",
      'cx.decode': "فك الترميز",
      'cx.shift': "الإزاحة (المفتاح)",
      'cx.bruteTitle': "اكسره: كل الإزاحات الـ 25 الممكنة",
      'cx.bruteHint': "بوجود 25 مفتاحاً فقط، يجربها المهاجم كلها. هل تجد السطر المقروء؟",
      'cx.avalancheTitle': "تأثير الانهيار (Avalanche)",
      'cx.avalancheText': "نصك بعد تغيير آخر حرف فقط ينتج بصمة مختلفة تماماً:",
      'cx.bitsChanged': "بت تغيّرت من أصل 256",
      'cx.errBase64': "هذا ليس Base64 صحيحاً. قد يحتوي على رموز غير A–Z و a–z و 0–9 و + و /.",
      'cx.errHex': "هذا ليس Hex صحيحاً. استخدم أزواجاً من 0–9 و a–f، مثل 48 65 6c 6c 6f.",
      'cx.kind': "النوع",
      'cx.reversible': "قابل للعكس؟",
      'cx.key': "يحتاج مفتاحاً؟",
      'cx.usedFor': "يُستخدم في",
      'cx.yes': "نعم",
      'cx.no': "لا",

      'ph.tab': "محقق التصيّد",
      'ph.title': "محقق التصيّد",
      'ph.intro': "اقرأ كل رسالة وقرر: هل هي آمنة أم محاولة تصيّد؟ كل المرسلين والروابط خيالية.",
      'ph.progress': "الرسالة {i} من {n}",
      'ph.score': "النتيجة",
      'ph.from': "من",
      'ph.subject': "الموضوع",
      'ph.linkTo': "الزر يفتح فعلياً:",
      'ph.attachment': "مرفق",
      'ph.askLegit': "تبدو آمنة",
      'ph.askPhish': "تصيّد",
      'ph.correct': "إجابة صحيحة!",
      'ph.wrong': "ليس تماماً.",
      'ph.isPhish': "هذه الرسالة محاولة تصيّد.",
      'ph.isLegit': "هذه الرسالة سليمة.",
      'ph.flags': "ما الذي يجب ملاحظته",
      'ph.next': "الرسالة التالية",
      'ph.finish': "عرض نتيجتي",
      'ph.resultTitle': "نتيجتك",
      'ph.resultText': "حكمت بشكل صحيح على {s} من {n} رسائل.",
      'ph.tipsTitle': "تذكّر هذه الفحوصات الخمسة",
      'ph.restart': "العب مرة أخرى",

      'ctf.tab': "تحديات CTF",
      'ctf.title': "التقط العلم (CTF)",
      'ctf.intro': "حل كل لغز لتجد علماً بالشكل MHK{...}. يتم التحقق بمقارنة بصمات SHA-256، لذلك الأجوبة غير مخزّنة في الكود.",
      'ctf.points': "نقطة",
      'ctf.solved': "تم الحل",
      'ctf.submit': "إرسال",
      'ctf.flagLabel': "العلم",
      'ctf.hint': "أظهر تلميحاً",
      'ctf.correct': "علم صحيح! +{p} نقطة",
      'ctf.wrong': "هذا ليس العلم. تأكد من الشكل MHK{...} وحاول مرة أخرى.",
      'ctf.score': "{s} / {t} نقطة · {n} من {m} محلولة",
      'ctf.reset': "إعادة ضبط التقدم",
      'ctf.resetConfirm': "اضغط مرة أخرى للتأكيد",
      'ctf.resetDone': "تمت إعادة ضبط تقدم CTF",
      'ctf.allDone': "التقطت كل الأعلام. عمل ممتاز!",

      'quiz.start': "ابدأ الاختبار",
      'quiz.note': "لكل دورة اختبار قصير. احصل على 80% أو أكثر لتحميل شهادة إتمام.",
      'quiz.kicker': "اختبار الدورة",
      'quiz.progress': "السؤال {i} من {n}",
      'quiz.next': "السؤال التالي",
      'quiz.finish': "عرض نتيجتي",
      'quiz.correct': "صحيح",
      'quiz.wrong': "خطأ",
      'quiz.result': "نتيجتك {s} / {n} ({p}%)",
      'quiz.pass': "نجحت! يمكنك الآن تحميل شهادتك.",
      'quiz.fail': "تحتاج 80% للنجاح. راجع الدروس وحاول مرة أخرى.",
      'quiz.retry': "حاول مرة أخرى",
      'quiz.back': "العودة إلى الدورة",
      'quiz.best': "أفضل نتيجة",
      'quiz.certName': "اسمك كما تريده أن يظهر على الشهادة",
      'quiz.certNamePh': "الاسم الكامل",
      'quiz.certBtn': "تحميل الشهادة (PNG)",
      'quiz.certErr': "يرجى إدخال اسم بين 2 و 40 حرفاً.",
      'quiz.certDone': "تم تحميل الشهادة",
      'quiz.certNote': "شهادة تعليمية من هذه المنصة، وليست مؤهلاً معتمداً.",

      'cert.heading': "شهادة إتمام",
      'cert.presented': "تشهد المنصة بأن",
      'cert.completed': "قد أتمّ بنجاح دورة",
      'cert.score': "نتيجة الاختبار",
      'cert.date': "التاريخ",
      'cert.id': "رقم الشهادة",
      'cert.footer': "شهادة تعليمية صادرة عن منصة CYBER SECURITY MHK التعليمية، وليست مؤهلاً معتمداً.",

      'gl.kicker': "07 // المصطلحات",
      'gl.title': "قاموس الأمن السيبراني",
      'gl.sub': "أهم مصطلحات الأمن السيبراني بالعربية والإنجليزية، بشرح مبسّط.",
      'gl.searchLabel': "ابحث في القاموس",
      'gl.search': "ابحث عن مصطلح بالعربية أو الإنجليزية…",
      'gl.empty': "لا توجد مصطلحات مطابقة لبحثك.",
      'gl.count': "مصطلح",

      'privacy.link': "سياسة الخصوصية",
      'privacy.kicker': "بياناتك تحت سيطرتك",
      'privacy.title': "سياسة الخصوصية",
      'privacy.updated': "آخر تحديث: 27 نوفمبر 2026",
      'privacy.stored': "المحفوظ في هذا المتصفح حالياً",
      'privacy.none': "لا يوجد شيء محفوظ بعد.",
      'privacy.clear': "احذف كل ما حفظه الموقع على هذا الجهاز",
      'privacy.confirm': "اضغط مرة أخرى للتأكيد",
      'privacy.cleared': "تم حذف كل البيانات المحفوظة من هذا المتصفح. جارٍ إعادة التحميل…",

      'acc.open': "الحساب",
      'acc.kicker': "وضع الخادم الآمن",
      'acc.title': "حسابك",
      'acc.login': "تسجيل الدخول",
      'acc.register': "إنشاء حساب",
      'acc.name': "الاسم",
      'acc.email': "البريد الإلكتروني",
      'acc.password': "كلمة المرور",
      'acc.passwordHint': "10 أحرف على الأقل. تُخزَّن فقط كبصمة scrypt مع ملح عشوائي.",
      'acc.welcome': "مسجّل الدخول باسم {name}",
      'acc.synced': "تقدمك في الأكاديمية ونتائج الاختبارات وأعلام CTF محفوظة في حسابك.",
      'acc.logout': "تسجيل الخروج",
      'acc.loggedOut': "تم تسجيل الخروج",
      'acc.delete': "احذف حسابي وبياناتي",
      'acc.deleteConfirm': "اضغط مرة أخرى للحذف النهائي",
      'acc.deleted': "تم حذف حسابك وبياناتك",
      'acc.errCreds': "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      'acc.errExists': "يوجد حساب بهذا البريد الإلكتروني مسبقاً.",
      'acc.errRate': "محاولات كثيرة. انتظر بضع دقائق ثم حاول مجدداً.",
      'acc.errName': "يرجى إدخال اسم بين 2 و 60 حرفاً.",
      'acc.errEmail': "يرجى إدخال بريد إلكتروني صحيح.",
      'acc.errPassword': "يجب أن تكون كلمة المرور 10 أحرف على الأقل.",
      'acc.errGeneric': "حدث خطأ. حاول مرة أخرى.",
      'acc.serverOn': "الخادم الآمن متصل",
      'acc.signedIn': "أهلاً، {name}"
    }
  };

  /* ---------------------------------------------------------
     2. PASSWORD CHECKER
     --------------------------------------------------------- */
  /* A small sample of the most common leaked passwords (lower case) */
  const COMMON_PASSWORDS = [
    '123456', 'password', '123456789', '12345678', '12345', 'qwerty', '111111', '1234567', '123123', 'abc123',
    'password1', '1234', 'iloveyou', '000000', 'qwerty123', '1q2w3e4r', 'admin', 'letmein', 'welcome', 'monkey',
    'dragon', 'football', 'baseball', 'sunshine', 'princess', 'master', 'shadow', 'superman', 'michael', 'qwertyuiop',
    '654321', '666666', '121212', '7777777', '987654321', '1qaz2wsx', 'zaq12wsx', 'passw0rd', 'p@ssw0rd', 'admin123',
    'root', 'toor', 'login', 'starwars', 'hello', 'freedom', 'whatever', 'trustno1', 'batman', 'charlie',
    'loveme', 'flower', 'password123', 'qazwsx', 'asdfgh', 'asdfghjkl', 'zxcvbnm', '112233', '159753', '147258369',
    '123qwe', 'aa123456', '1234567890', '0987654321', 'secret', 'changeme', 'default', 'guest', 'test', 'test123',
    'user', 'pass', 'love', 'mustang', 'jordan', 'hunter', 'soccer', 'killer', 'summer', 'winter',
    'computer', 'internet', 'samsung', 'google', 'iphone', 'android', 'mohammed', 'ahmed', 'iraq', 'baghdad',
    '11223344', '102030', '999999', '555555', '888888', '123321', 'a123456', 'qwe123', '1q2w3e', 'abcd1234',
    'welcome1', '1234qwer', 'qwerty1', 'password!', 'admin@123', 'pakistan', 'india', 'football1', 'liverpool', 'chelsea'
  ];

  /* Arabic plural forms: [one, two, 3–10, 11+] */
  const TIME_UNITS = [
    { secs: 1, en: ['second', 'seconds'], ar: ['ثانية واحدة', 'ثانيتان', 'ثوانٍ', 'ثانية'] },
    { secs: 60, en: ['minute', 'minutes'], ar: ['دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'] },
    { secs: 3600, en: ['hour', 'hours'], ar: ['ساعة واحدة', 'ساعتان', 'ساعات', 'ساعة'] },
    { secs: 86400, en: ['day', 'days'], ar: ['يوم واحد', 'يومان', 'أيام', 'يوماً'] },
    { secs: 31557600, en: ['year', 'years'], ar: ['سنة واحدة', 'سنتان', 'سنوات', 'سنة'] },
    { secs: 3155760000, en: ['century', 'centuries'], ar: ['قرن واحد', 'قرنان', 'قرون', 'قرناً'] }
  ];

  /* ---------------------------------------------------------
     3. CRYPTO LAB — what each method is
     --------------------------------------------------------- */
  const CRYPTO_INFO = {
    caesar: {
      icon: 'bi-arrow-repeat',
      name: { en: 'Caesar cipher', ar: 'شيفرة قيصر' },
      kind: { en: 'Encryption (classical)', ar: 'تشفير (كلاسيكي)' },
      reversible: { en: 'Yes, with the key', ar: 'نعم، بالمفتاح' },
      key: { en: 'Yes: a shift from 1 to 25', ar: 'نعم: إزاحة من 1 إلى 25' },
      use: { en: 'History and teaching only', ar: 'التاريخ والتعليم فقط' },
      text: {
        en: 'Every letter moves a fixed number of places in the alphabet. Julius Caesar used a shift of 3. With only 25 possible keys it is broken instantly, so it teaches the idea of a key but must never protect real data.',
        ar: 'كل حرف يُزاح عدداً ثابتاً من المواقع في الأبجدية، وكان يوليوس قيصر يستخدم الإزاحة 3. بوجود 25 مفتاحاً فقط يُكسر فوراً، لذلك يعلّمك فكرة المفتاح لكنه لا يحمي أي بيانات حقيقية.'
      }
    },
    base64: {
      icon: 'bi-file-binary',
      name: { en: 'Base64', ar: 'Base64' },
      kind: { en: 'Encoding', ar: 'ترميز' },
      reversible: { en: 'Yes, by anyone', ar: 'نعم، لأي شخص' },
      key: { en: 'No', ar: 'لا' },
      use: { en: 'Sending binary data as text: e-mail attachments, data URLs, tokens', ar: 'إرسال البيانات الثنائية كنص: مرفقات البريد، روابط data، الرموز' },
      text: {
        en: 'Base64 rewrites any bytes using 64 safe characters. It is NOT encryption: there is no key and anyone can decode it in a second. Never use it to hide passwords.',
        ar: 'يعيد Base64 كتابة أي بايتات باستخدام 64 رمزاً آمناً. وهو ليس تشفيراً: لا يوجد مفتاح ويمكن لأي شخص فكّه في ثانية. لا تستخدمه أبداً لإخفاء كلمات المرور.'
      }
    },
    hex: {
      icon: 'bi-hash',
      name: { en: 'Hexadecimal', ar: 'النظام الست عشري (Hex)' },
      kind: { en: 'Encoding', ar: 'ترميز' },
      reversible: { en: 'Yes, by anyone', ar: 'نعم، لأي شخص' },
      key: { en: 'No', ar: 'لا' },
      use: { en: 'Showing raw bytes: hashes, packets, memory dumps', ar: 'عرض البايتات الخام: البصمات، الحزم، تفريغ الذاكرة' },
      text: {
        en: 'Hex writes each byte as two characters from 0–9 and a–f. Analysts read hex all the time in Wireshark, forensic tools and hash values.',
        ar: 'يكتب Hex كل بايت كحرفين من 0–9 و a–f. يقرأ المحللون Hex باستمرار في Wireshark وأدوات التحقيق الجنائي وقيم البصمات.'
      }
    },
    sha256: {
      icon: 'bi-fingerprint',
      name: { en: 'SHA-256', ar: 'SHA-256' },
      kind: { en: 'Hashing', ar: 'تجزئة (Hashing)' },
      reversible: { en: 'No, it is one-way', ar: 'لا، باتجاه واحد' },
      key: { en: 'No', ar: 'لا' },
      use: { en: 'Integrity checks, digital signatures, password storage (with a salt and a slow algorithm)', ar: 'التحقق من سلامة الملفات، التواقيع الرقمية، تخزين كلمات المرور (مع ملح وخوارزمية بطيئة)' },
      text: {
        en: 'A hash is a fixed-length fingerprint of the data. The same input always gives the same hash, a tiny change gives a completely different one, and it cannot be turned back into the input.',
        ar: 'البصمة (Hash) بصمة ثابتة الطول للبيانات. نفس المدخل يعطي دائماً نفس البصمة، وأي تغيير صغير يعطي بصمة مختلفة تماماً، ولا يمكن إرجاعها إلى المدخل الأصلي.'
      }
    }
  };

  /* ---------------------------------------------------------
     4. PHISHING DETECTIVE (fictional messages)
     --------------------------------------------------------- */
  const PHISHING = [
    {
      phish: true,
      fromName: 'NovaBank Security', fromAddr: 'security@novabank-verify.example',
      subject: { en: 'URGENT: Your account will be suspended in 24 hours', ar: 'عاجل: سيتم إيقاف حسابك خلال 24 ساعة' },
      body: {
        en: ['Dear customer,', 'We detected unusual activity on your account. To avoid permanent suspension you must confirm your identity within 24 hours.', 'Click the button below and enter your card number and online banking password.'],
        ar: ['عزيزي العميل،', 'اكتشفنا نشاطاً غير معتاد في حسابك. لتجنب الإيقاف الدائم يجب تأكيد هويتك خلال 24 ساعة.', 'اضغط الزر أدناه وأدخل رقم بطاقتك وكلمة مرور الخدمات المصرفية.']
      },
      button: { en: 'Verify my account', ar: 'تأكيد حسابي' },
      link: 'http://novabank-verify.example/secure-login',
      flags: {
        en: ['Urgency and threats ("24 hours", "permanent suspension") to rush you.', 'The sender domain is novabank-verify.example, not the bank\'s real domain.', 'A real bank never asks for your card number and password by e-mail.', 'Generic greeting "Dear customer" instead of your name.', 'The link uses http:// without encryption.'],
        ar: ['استعجال وتهديد ("24 ساعة"، "إيقاف دائم") لدفعك للتسرع.', 'نطاق المرسل novabank-verify.example وليس نطاق البنك الحقيقي.', 'البنك الحقيقي لا يطلب رقم بطاقتك وكلمة المرور عبر البريد أبداً.', 'تحية عامة "عزيزي العميل" بدلاً من اسمك.', 'الرابط يستخدم http:// بدون تشفير.']
      }
    },
    {
      phish: false,
      fromName: 'ParcelGo', fromAddr: 'notifications@parcelgo.example',
      subject: { en: 'Your parcel PG-48210 is out for delivery', ar: 'طردك PG-48210 في طريقه إليك' },
      body: {
        en: ['Hi Sara,', 'Your order from TechStore will be delivered today between 2 pm and 5 pm.', 'You can follow the courier on our website. We will never ask you to pay or enter a password by e-mail.'],
        ar: ['مرحباً سارة،', 'سيتم توصيل طلبك من TechStore اليوم بين الساعة 2 و 5 مساءً.', 'يمكنك تتبع المندوب على موقعنا. لن نطلب منك أبداً الدفع أو إدخال كلمة مرور عبر البريد.']
      },
      button: { en: 'Track parcel', ar: 'تتبع الطرد' },
      link: 'https://parcelgo.example/track/PG-48210',
      flags: {
        en: ['The sender and the link use the same official domain parcelgo.example.', 'It uses your name and a real order you were expecting.', 'No urgency, no payment and no password request.', 'Good habit: you can still open the courier\'s app or website yourself instead of clicking.'],
        ar: ['المرسل والرابط يستخدمان نفس النطاق الرسمي parcelgo.example.', 'تستخدم اسمك وطلباً حقيقياً كنت تنتظره.', 'لا استعجال ولا دفع ولا طلب كلمة مرور.', 'عادة جيدة: يمكنك فتح تطبيق شركة التوصيل أو موقعها بنفسك بدل الضغط على الرابط.']
      }
    },
    {
      phish: true,
      fromName: 'IT Helpdesk', fromAddr: 'it-support@mhk-helpdesk.example',
      subject: { en: 'Your password expires today', ar: 'كلمة المرور الخاصة بك تنتهي اليوم' },
      body: {
        en: ['Hello,', 'Your university e-mail password expires today. To keep your mailbox, reply to this message with your current password or use the link below.'],
        ar: ['مرحباً،', 'تنتهي كلمة مرور بريدك الجامعي اليوم. للاحتفاظ بصندوق بريدك، رد على هذه الرسالة بكلمة المرور الحالية أو استخدم الرابط أدناه.']
      },
      button: { en: 'Keep my password', ar: 'الاحتفاظ بكلمة المرور' },
      link: 'https://mhk-helpdesk.example/reset?user=you',
      flags: {
        en: ['IT departments never ask for your current password.', 'The helpdesk uses an outside domain, not the university\'s own.', 'Deadline pressure: "expires today".', 'If in doubt, call the helpdesk using a number you already know.'],
        ar: ['أقسام تقنية المعلومات لا تطلب كلمة مرورك الحالية أبداً.', 'مكتب الدعم يستخدم نطاقاً خارجياً وليس نطاق الجامعة.', 'ضغط بموعد نهائي: "تنتهي اليوم".', 'عند الشك، اتصل بالدعم على رقم تعرفه مسبقاً.']
      }
    },
    {
      phish: true,
      fromName: 'Ahmed (CEO)', fromAddr: 'ceo.office.private@fastmail-box.example',
      subject: { en: 'Quick favour, keep it confidential', ar: 'خدمة سريعة، اجعلها سرية' },
      body: {
        en: ['I am in a meeting and can\'t talk. I need you to buy 5 gift cards for a client today.', 'Send me the card codes by e-mail as soon as possible and don\'t tell anyone yet. I will pay you back.'],
        ar: ['أنا في اجتماع ولا أستطيع التحدث. أحتاج منك شراء 5 بطاقات هدايا لعميل اليوم.', 'أرسل لي أرقام البطاقات عبر البريد بأسرع وقت ولا تخبر أحداً الآن. سأعيد لك المبلغ.']
      },
      attachment: null,
      flags: {
        en: ['Classic "CEO fraud" (business e-mail compromise).', 'A personal address instead of the company domain.', 'Secrecy and urgency: "don\'t tell anyone", "as soon as possible".', 'Gift cards are an untraceable payment method that scammers love.', 'Verify through another channel, for example a phone call.'],
        ar: ['احتيال "المدير التنفيذي" الكلاسيكي (اختراق بريد الأعمال).', 'عنوان شخصي بدلاً من نطاق الشركة.', 'سرية واستعجال: "لا تخبر أحداً"، "بأسرع وقت".', 'بطاقات الهدايا طريقة دفع لا يمكن تتبعها ويحبها المحتالون.', 'تحقّق عبر قناة أخرى، مثل مكالمة هاتفية.']
      }
    },
    {
      phish: false,
      fromName: 'CloudDrive', fromAddr: 'no-reply@clouddrive.example',
      subject: { en: 'New sign-in to your account on Windows', ar: 'تسجيل دخول جديد إلى حسابك من ويندوز' },
      body: {
        en: ['Hi Omar,', 'Your account was just used to sign in on a Windows computer in Baghdad.', 'If this was you, there is nothing to do. If not, open the CloudDrive app or type clouddrive.example yourself and change your password.'],
        ar: ['مرحباً عمر،', 'تم استخدام حسابك للتو لتسجيل الدخول من حاسوب ويندوز في بغداد.', 'إذا كنت أنت، فلا داعي لأي إجراء. وإن لم تكن أنت، افتح تطبيق CloudDrive أو اكتب clouddrive.example بنفسك وغيّر كلمة المرور.']
      },
      flags: {
        en: ['Sent from the service\'s real domain clouddrive.example.', 'It contains no link or button to click at all.', 'It tells you to go to the website yourself, which is exactly the safe advice.', 'Alerts like this are a normal security feature.'],
        ar: ['مرسلة من النطاق الحقيقي للخدمة clouddrive.example.', 'لا تحتوي على أي رابط أو زر للضغط.', 'تطلب منك الذهاب إلى الموقع بنفسك، وهذه بالضبط النصيحة الآمنة.', 'مثل هذه التنبيهات ميزة أمان طبيعية.']
      }
    },
    {
      phish: true,
      fromName: 'Lucky Draw Team', fromAddr: 'winner@lucky-draw-prizes.example',
      subject: { en: 'Congratulations! You won a new laptop', ar: 'مبروك! ربحت حاسوباً محمولاً جديداً' },
      body: {
        en: ['You have been selected as our weekly winner!', 'To receive your prize, just pay a small shipping fee of $2.99 with your card on our claim page in the next hour.'],
        ar: ['تم اختيارك كفائز هذا الأسبوع!', 'لاستلام جائزتك، ادفع فقط رسوم شحن بسيطة 2.99 دولار ببطاقتك في صفحة الاستلام خلال الساعة القادمة.']
      },
      button: { en: 'Claim my prize', ar: 'استلم جائزتي' },
      link: 'http://claim-prize-now.example/pay',
      flags: {
        en: ['Too good to be true: you never entered any draw.', 'Asks for card details to pay a "small fee".', 'A time limit of one hour to stop you thinking.', 'The link goes to a different domain from the sender.'],
        ar: ['أجمل من أن تكون حقيقية: لم تشارك في أي سحب.', 'تطلب بيانات البطاقة لدفع "رسوم بسيطة".', 'مهلة ساعة واحدة لمنعك من التفكير.', 'الرابط يذهب إلى نطاق مختلف عن نطاق المرسل.']
      }
    },
    {
      phish: true,
      fromName: 'Accounts Department', fromAddr: 'billing@supplier-invoices.example',
      subject: { en: 'Overdue invoice #4471, payment required', ar: 'فاتورة متأخرة رقم 4471، الدفع مطلوب' },
      body: {
        en: ['Please find the overdue invoice attached. Open it today to avoid a late fee.'],
        ar: ['تجد الفاتورة المتأخرة في المرفق. افتحها اليوم لتجنب غرامة التأخير.']
      },
      attachment: 'Invoice_4471.pdf.exe',
      flags: {
        en: ['The attachment has a double extension: it is a program (.exe), not a PDF.', 'You were not expecting an invoice from this supplier.', 'A late-fee threat to make you open it quickly.', 'Opening the file could install malware or ransomware.'],
        ar: ['المرفق له امتداد مزدوج: هو برنامج (.exe) وليس ملف PDF.', 'لم تكن تنتظر فاتورة من هذا المورد.', 'تهديد بغرامة تأخير لدفعك لفتحه بسرعة.', 'فتح الملف قد يثبّت برمجية خبيثة أو برنامج فدية.']
      }
    },
    {
      phish: false,
      fromName: 'Student Affairs', fromAddr: 'affairs@university.example',
      subject: { en: 'Final exam timetable published', ar: 'نشر جدول الامتحانات النهائية' },
      body: {
        en: ['Dear students,', 'The final exam timetable is now available on the student portal as usual, and a printed copy is on the department notice board.', 'Good luck with your exams.'],
        ar: ['أعزاءنا الطلبة،', 'جدول الامتحانات النهائية متاح الآن على بوابة الطالب كالمعتاد، ونسخة مطبوعة على لوحة إعلانات القسم.', 'بالتوفيق في امتحاناتكم.']
      },
      button: { en: 'Open the timetable', ar: 'فتح الجدول' },
      link: 'https://portal.university.example/timetable',
      flags: {
        en: ['The sender and link both belong to the university\'s own domain.', 'The message is expected and gives the same information offline (notice board).', 'No urgency, no attachment and no request for a password or payment.'],
        ar: ['المرسل والرابط كلاهما يتبعان نطاق الجامعة نفسه.', 'الرسالة متوقعة وتعطي نفس المعلومة بطريقة أخرى (لوحة الإعلانات).', 'لا استعجال ولا مرفق ولا طلب كلمة مرور أو دفع.']
      }
    }
  ];

  const PHISH_TIPS = {
    en: ['Check the real sender address, not just the display name.', 'Look at where a link really goes before clicking.', 'Be suspicious of urgency, threats and prizes.', 'Never send passwords, codes or card numbers by e-mail.', 'When in doubt, contact the organisation through its official app or number.'],
    ar: ['تحقق من عنوان المرسل الحقيقي وليس الاسم الظاهر فقط.', 'انظر إلى أين يذهب الرابط فعلاً قبل الضغط.', 'كن حذراً من الاستعجال والتهديد والجوائز.', 'لا ترسل كلمات المرور أو الرموز أو أرقام البطاقات عبر البريد أبداً.', 'عند الشك، تواصل مع الجهة عبر تطبيقها أو رقمها الرسمي.']
  };

  /* ---------------------------------------------------------
     5. CTF CHALLENGES — flags are stored only as SHA-256 hashes
     --------------------------------------------------------- */
  const CTF = [
    {
      id: 'b64', points: 50, icon: 'bi-file-binary',
      cat: { en: 'Encoding', ar: 'ترميز' },
      title: { en: 'Not So Secret', ar: 'سر غير سري' },
      task: { en: 'An intern "encrypted" a flag like this. Recover it:', ar: 'قام متدرب "بتشفير" علم بهذا الشكل. استرجعه:' },
      data: 'TUhLe2Jhc2U2NF9pc19ub3RfZW5jcnlwdGlvbn0=',
      hint: { en: 'The = at the end is a classic sign of Base64. Try Crypto Lab → Base64 → Decode.', ar: 'علامة = في النهاية دليل معروف على Base64. جرّب مختبر التشفير ← Base64 ← فك الترميز.' },
      hash: '8af95922cd4fe6bea99800f6b534b99fcb87de1864a6cd5dac4fa28dea74c88c'
    },
    {
      id: 'caesar', points: 100, icon: 'bi-arrow-repeat',
      cat: { en: 'Cryptography', ar: 'تشفير' },
      title: { en: 'Caesar\'s Secret', ar: 'سر قيصر' },
      task: { en: 'This message was encrypted the way Julius Caesar did it:', ar: 'شُفّرت هذه الرسالة بطريقة يوليوس قيصر:' },
      data: 'PKN{fdhvdu_vkliw_wkuhh}',
      hint: { en: 'Caesar shifted every letter by 3. Use Crypto Lab → Caesar → Decrypt with shift 3, or read the brute-force table.', ar: 'كان قيصر يزيح كل حرف بمقدار 3. استخدم مختبر التشفير ← قيصر ← فك التشفير بإزاحة 3، أو اقرأ جدول الكسر.' },
      hash: 'f48caea71b557c5fd1e8324059bedbb5b6edbeadd1c4d7d0dee0429607def52f'
    },
    {
      id: 'hex', points: 75, icon: 'bi-hash',
      cat: { en: 'Encoding', ar: 'ترميز' },
      title: { en: 'Hex Dump', ar: 'تفريغ Hex' },
      task: { en: 'A packet capture contained these bytes:', ar: 'احتوى ملف التقاط حزم على هذه البايتات:' },
      data: '4d 48 4b 7b 68 65 78 5f 69 73 5f 62 61 73 65 31 36 7d',
      hint: { en: 'Each pair is one byte written in base 16. Use Crypto Lab → Hex → Decode.', ar: 'كل زوج هو بايت واحد مكتوب بالنظام الست عشري. استخدم مختبر التشفير ← Hex ← فك الترميز.' },
      hash: '94252e858132428a5871130b6671fdf98d7abdbfeb13c4b6eceddf82fe31be06'
    },
    {
      id: 'port', points: 75, icon: 'bi-door-open',
      cat: { en: 'Networking', ar: 'شبكات' },
      title: { en: 'Secure Door', ar: 'الباب الآمن' },
      task: { en: 'Which TCP port does HTTPS use by default? Submit it as MHK{number}.', ar: 'ما منفذ TCP الافتراضي لبروتوكول HTTPS؟ أرسله بالشكل MHK{الرقم}.' },
      hint: { en: 'Look at the Network Lab, under Ports, or run "cat ports.txt" in the Terminal Simulator.', ar: 'انظر في مختبر الشبكات تحت المنافذ، أو نفّذ الأمر "cat ports.txt" في محاكي الطرفية.' },
      hash: 'f1110ad0ff98e2846bbea6638e0dbb8b38286b1e7ac605f17c4786332d245bf5'
    },
    {
      id: 'source', points: 100, icon: 'bi-code-slash',
      cat: { en: 'Web', ar: 'ويب' },
      title: { en: 'Hidden in the Source', ar: 'مخفي في الكود' },
      task: { en: 'A developer left a note inside this page\'s HTML, right next to the CTF section. Find it.', ar: 'ترك مطوّر ملاحظة داخل كود HTML لهذه الصفحة بجانب قسم CTF مباشرة. جدها.' },
      hint: { en: 'Press Ctrl+U to view the page source (or F12 → Elements) and search for "CTF". Look for an HTML comment.', ar: 'اضغط Ctrl+U لعرض كود الصفحة (أو F12 ← Elements) وابحث عن "CTF". ابحث عن تعليق HTML.' },
      hash: 'b8cac3fe50e5a6fea4d202891a9ea2eceaa5e654d378bdd6f00b6b97646c2175'
    },
    {
      id: 'log', points: 150, icon: 'bi-journal-code',
      cat: { en: 'Blue Team', ar: 'الفريق الأزرق' },
      title: { en: 'Log Detective', ar: 'محقق السجلات' },
      task: { en: 'Which IP address brute-forced the admin account and then logged in successfully? Submit it as MHK{ip}.', ar: 'أي عنوان IP نفّذ هجوم تخمين على حساب admin ثم سجّل الدخول بنجاح؟ أرسله بالشكل MHK{ip}.' },
      data: [
        'Nov 27 02:14:01 srv sshd: Failed password for admin from 198.51.100.23',
        'Nov 27 02:14:05 srv sshd: Accepted password for alice from 192.0.2.44',
        'Nov 27 02:15:12 srv sshd: Failed password for admin from 203.0.113.77',
        'Nov 27 02:15:13 srv sshd: Failed password for admin from 203.0.113.77',
        'Nov 27 02:15:14 srv sshd: Failed password for admin from 203.0.113.77',
        'Nov 27 02:15:15 srv sshd: Failed password for admin from 203.0.113.77',
        'Nov 27 02:15:17 srv sshd: Accepted password for admin from 203.0.113.77',
        'Nov 27 02:16:40 srv sshd: Failed password for root from 198.51.100.23'
      ].join('\n'),
      hint: { en: 'Look for several "Failed" lines from the same address, followed by "Accepted" for admin.', ar: 'ابحث عن عدة أسطر "Failed" من نفس العنوان، يليها "Accepted" لحساب admin.' },
      hash: '3ec1da440558ecf707b61b5cf876b42864ec61e650ed5b4a971aece3516dbd22'
    }
  ];

  /* ---------------------------------------------------------
     6. COURSE QUIZZES (5 questions per course, answer = index)
     --------------------------------------------------------- */
  const q = (en, ar, optsEn, optsAr, answer, expEn, expAr) => ({ q: { en, ar }, options: { en: optsEn, ar: optsAr }, answer, explain: { en: expEn, ar: expAr } });

  const QUIZZES = {
    fundamentals: [
      q('What does the CIA triad stand for?', 'إلامَ يرمز مثلث CIA؟',
        ['Confidentiality, Integrity, Availability', 'Control, Identity, Access', 'Cyber, Internet, Antivirus', 'Confidentiality, Identity, Authorization'],
        ['السرية، السلامة، التوفر', 'التحكم، الهوية، الوصول', 'السيبراني، الإنترنت، مكافح الفيروسات', 'السرية، الهوية، التفويض'],
        0, 'The three core goals of security: keep data secret, correct and available.', 'الأهداف الثلاثة الأساسية للأمن: إبقاء البيانات سرية وصحيحة ومتاحة.'),
      q('Which one is multi-factor authentication?', 'أيٌّ مما يلي يُعد مصادقة متعددة العوامل؟',
        ['A password and a code from an authenticator app', 'Two different passwords', 'A very long password', 'A password and a security question'],
        ['كلمة مرور ورمز من تطبيق مصادقة', 'كلمتا مرور مختلفتان', 'كلمة مرور طويلة جداً', 'كلمة مرور وسؤال أمان'],
        0, 'MFA combines different factor types: something you know plus something you have.', 'المصادقة المتعددة تجمع أنواعاً مختلفة: شيء تعرفه مع شيء تملكه.'),
      q('The principle of least privilege means…', 'مبدأ أقل الصلاحيات يعني…',
        ['Each user gets only the access they need', 'Admins get access to everything', 'Everyone gets the same access', 'Nobody can log in on weekends'],
        ['يحصل كل مستخدم على الصلاحيات التي يحتاجها فقط', 'يحصل المدراء على كل الصلاحيات', 'يحصل الجميع على نفس الصلاحيات', 'لا يمكن لأحد تسجيل الدخول في العطلة'],
        0, 'Fewer permissions mean less damage if an account is compromised.', 'صلاحيات أقل تعني ضرراً أقل إذا اختُرق الحساب.'),
      q('A vulnerability is…', 'الثغرة الأمنية هي…',
        ['A weakness that can be exploited', 'An attacker', 'A security tool', 'A type of backup'],
        ['نقطة ضعف يمكن استغلالها', 'مهاجم', 'أداة أمنية', 'نوع من النسخ الاحتياطي'],
        0, 'A threat exploits a vulnerability; risk is the chance and impact of that happening.', 'التهديد يستغل الثغرة؛ والخطر هو احتمال حدوث ذلك وتأثيره.'),
      q('Why are software updates important for security?', 'لماذا تُعد تحديثات البرامج مهمة للأمن؟',
        ['They fix known vulnerabilities', 'They make the screen brighter', 'They speed up the internet', 'They delete all files'],
        ['لأنها تصلح ثغرات معروفة', 'لأنها تجعل الشاشة أكثر سطوعاً', 'لأنها تسرّع الإنترنت', 'لأنها تحذف كل الملفات'],
        0, 'Attackers quickly target published vulnerabilities on unpatched systems.', 'يستهدف المهاجمون بسرعة الثغرات المنشورة في الأنظمة غير المحدّثة.')
    ],
    networking: [
      q('What is the default port for HTTPS?', 'ما المنفذ الافتراضي لـ HTTPS؟',
        ['443', '80', '22', '53'], ['443', '80', '22', '53'],
        0, 'HTTP uses 80, SSH 22, DNS 53 and HTTPS 443.', 'يستخدم HTTP المنفذ 80، و SSH المنفذ 22، و DNS المنفذ 53، و HTTPS المنفذ 443.'),
      q('What does DNS do?', 'ماذا يفعل نظام DNS؟',
        ['Translates domain names into IP addresses', 'Encrypts all traffic', 'Assigns MAC addresses', 'Blocks malware'],
        ['يترجم أسماء النطاقات إلى عناوين IP', 'يشفّر كل حركة المرور', 'يوزّع عناوين MAC', 'يحظر البرمجيات الخبيثة'],
        0, 'DNS works like the internet\'s phone book.', 'يعمل DNS مثل دليل هاتف للإنترنت.'),
      q('Which protocol guarantees delivery and order of data?', 'أي بروتوكول يضمن وصول البيانات وترتيبها؟',
        ['TCP', 'UDP', 'ICMP', 'ARP'], ['TCP', 'UDP', 'ICMP', 'ARP'],
        0, 'TCP is connection-oriented and reliable; UDP is faster but best-effort.', 'TCP موجّه بالاتصال وموثوق؛ و UDP أسرع لكن بدون ضمان.'),
      q('Which device filters traffic using security rules?', 'أي جهاز يرشّح حركة المرور باستخدام قواعد أمنية؟',
        ['Firewall', 'Switch', 'Access point', 'Modem'], ['جدار الحماية', 'المبدّل', 'نقطة الوصول', 'المودم'],
        0, 'A firewall allows or blocks traffic based on rules.', 'جدار الحماية يسمح بحركة المرور أو يمنعها بناءً على قواعد.'),
      q('Which IP address is private (RFC 1918)?', 'أي عنوان IP يُعد خاصاً (RFC 1918)؟',
        ['192.168.1.10', '8.8.8.8', '1.1.1.1', '142.250.1.1'], ['192.168.1.10', '8.8.8.8', '1.1.1.1', '142.250.1.1'],
        0, 'Private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.', 'النطاقات الخاصة هي 10.0.0.0/8 و 172.16.0.0/12 و 192.168.0.0/16.')
    ],
    linux: [
      q('Which command lists the files in a directory?', 'أي أمر يعرض الملفات في مجلد؟',
        ['ls', 'cd', 'pwd', 'rm'], ['ls', 'cd', 'pwd', 'rm'],
        0, 'cd changes directory, pwd prints it and rm deletes files.', 'الأمر cd يغيّر المجلد، و pwd يطبع مساره، و rm يحذف الملفات.'),
      q('What does chmod 600 secret.txt do?', 'ماذا يفعل الأمر chmod 600 secret.txt؟',
        ['Only the owner can read and write the file', 'Everyone can read the file', 'Only the owner can run the file', 'It deletes the file'],
        ['المالك فقط يستطيع قراءة الملف والكتابة فيه', 'الجميع يستطيع قراءة الملف', 'المالك فقط يستطيع تشغيل الملف', 'يحذف الملف'],
        0, '6 = read + write for the owner, 0 for the group and 0 for others.', '6 = قراءة + كتابة للمالك، و 0 للمجموعة، و 0 للآخرين.'),
      q('Which user has full control of a Linux system?', 'أي مستخدم يملك تحكماً كاملاً بنظام لينكس؟',
        ['root', 'guest', 'nobody', 'www-data'], ['root', 'guest', 'nobody', 'www-data'],
        0, 'root is the superuser. Use sudo for single admin commands instead of staying root.', 'المستخدم root هو المستخدم الخارق. استخدم sudo لأوامر الإدارة بدل البقاء كمستخدم root.'),
      q('Where are password hashes stored on modern Linux?', 'أين تُخزّن بصمات كلمات المرور في لينكس الحديث؟',
        ['/etc/shadow', '/etc/hosts', '/home/passwords', '/var/www'], ['/etc/shadow', '/etc/hosts', '/home/passwords', '/var/www'],
        0, '/etc/shadow is readable only by root; /etc/passwd holds account info.', 'الملف /etc/shadow يقرؤه root فقط؛ و /etc/passwd يحتوي معلومات الحسابات.'),
      q('Which command shows the current directory?', 'أي أمر يعرض المجلد الحالي؟',
        ['pwd', 'whoami', 'ls -l', 'cat'], ['pwd', 'whoami', 'ls -l', 'cat'],
        0, 'pwd means "print working directory".', 'الأمر pwd يعني "اطبع مجلد العمل الحالي".')
    ],
    python: [
      q('Which Python module computes hashes such as SHA-256?', 'أي وحدة بايثون تحسب البصمات مثل SHA-256؟',
        ['hashlib', 'random', 'math', 'os'], ['hashlib', 'random', 'math', 'os'],
        0, 'hashlib.sha256(b"data").hexdigest() returns the hash.', 'الدالة hashlib.sha256(b"data").hexdigest() تعيد البصمة.'),
      q('Which module should generate security tokens?', 'أي وحدة يجب استخدامها لتوليد رموز أمنية؟',
        ['secrets', 'random', 'time', 'string'], ['secrets', 'random', 'time', 'string'],
        0, 'random is predictable; secrets uses a cryptographically secure generator.', 'الوحدة random قابلة للتوقع؛ أما secrets فتستخدم مولّداً آمناً تشفيرياً.'),
      q('What does the socket module let you do?', 'ماذا تتيح لك وحدة socket؟',
        ['Open network connections', 'Encrypt files', 'Draw windows', 'Edit images'],
        ['فتح اتصالات شبكية', 'تشفير الملفات', 'رسم النوافذ', 'تعديل الصور'],
        0, 'Sockets are the base of network tools such as simple port scanners.', 'المقابس أساس أدوات الشبكات مثل فاحصات المنافذ البسيطة.'),
      q('What is the right way to store user passwords?', 'ما الطريقة الصحيحة لتخزين كلمات مرور المستخدمين؟',
        ['A slow salted hash such as bcrypt, scrypt or Argon2', 'Plain text', 'Base64', 'MD5 without a salt'],
        ['بصمة بطيئة مع ملح مثل bcrypt أو scrypt أو Argon2', 'نص عادي', 'Base64', 'MD5 بدون ملح'],
        0, 'Slow salted hashes make stolen password databases very hard to crack.', 'البصمات البطيئة مع الملح تجعل كسر قواعد كلمات المرور المسروقة صعباً جداً.'),
      q('How should a program treat input from users?', 'كيف يجب أن يتعامل البرنامج مع مدخلات المستخدمين؟',
        ['Validate it before using it', 'Trust it', 'Run it with eval()', 'Store it without checks'],
        ['يتحقق منها قبل استخدامها', 'يثق بها', 'يشغّلها بـ eval()', 'يخزّنها بدون فحص'],
        0, 'Unvalidated input is the root of injection attacks.', 'المدخلات غير المتحقق منها هي أصل هجمات الحقن.')
    ],
    web: [
      q('What is the best defence against SQL injection?', 'ما أفضل حماية من حقن SQL؟',
        ['Parameterized queries (prepared statements)', 'Hiding error messages', 'Longer passwords', 'Using HTTPS'],
        ['الاستعلامات ذات المعاملات (Prepared statements)', 'إخفاء رسائل الخطأ', 'كلمات مرور أطول', 'استخدام HTTPS'],
        0, 'Parameters keep data separate from the SQL code.', 'المعاملات تفصل البيانات عن كود SQL.'),
      q('Cross-site scripting (XSS) lets an attacker…', 'هجوم XSS يسمح للمهاجم بـ…',
        ['Run scripts in other users\' browsers', 'Crash the server', 'Guess Wi-Fi passwords', 'Change DNS servers'],
        ['تشغيل سكربتات في متصفحات المستخدمين الآخرين', 'إيقاف الخادم', 'تخمين كلمات مرور الواي فاي', 'تغيير خوادم DNS'],
        0, 'Escape output and use a Content-Security-Policy to prevent XSS.', 'هرّب المخرجات واستخدم سياسة أمان المحتوى (CSP) لمنع XSS.'),
      q('What does the HttpOnly cookie flag do?', 'ماذا تفعل خاصية HttpOnly في الكوكيز؟',
        ['Stops JavaScript from reading the cookie', 'Encrypts the cookie', 'Makes the cookie permanent', 'Sends it only over HTTP'],
        ['تمنع JavaScript من قراءة الكوكي', 'تشفّر الكوكي', 'تجعل الكوكي دائماً', 'ترسلها عبر HTTP فقط'],
        0, 'It protects session cookies from being stolen through XSS.', 'تحمي كوكيز الجلسة من السرقة عبر XSS.'),
      q('Which risk was #1 in the OWASP Top 10 (2021)?', 'أي خطر كان رقم 1 في قائمة OWASP Top 10 لعام 2021؟',
        ['Broken Access Control', 'Injection', 'Server-Side Request Forgery', 'Security Logging Failures'],
        ['خلل التحكم في الوصول', 'الحقن', 'تزوير الطلبات من جهة الخادم', 'إخفاقات التسجيل الأمني'],
        0, 'Broken Access Control moved from #5 to #1 in 2021.', 'انتقل خلل التحكم في الوصول من المرتبة 5 إلى 1 في 2021.'),
      q('What is a Content-Security-Policy (CSP) used for?', 'لماذا تُستخدم سياسة أمان المحتوى (CSP)؟',
        ['Controlling which scripts and resources a page may load', 'Compressing pages', 'Storing sessions', 'Speeding up DNS'],
        ['التحكم بالسكربتات والموارد التي يمكن للصفحة تحميلها', 'ضغط الصفحات', 'تخزين الجلسات', 'تسريع DNS'],
        0, 'This website itself uses a CSP that allows only its own files.', 'هذا الموقع نفسه يستخدم CSP تسمح بملفاته فقط.')
    ],
    hacking: [
      q('What must you have before a penetration test?', 'ما الذي يجب أن تملكه قبل اختبار الاختراق؟',
        ['Written permission and an agreed scope', 'The fastest tools', 'A VPN', 'Kali Linux'],
        ['إذن مكتوب ونطاق متفق عليه', 'أسرع الأدوات', 'شبكة VPN', 'نظام كالي لينكس'],
        0, 'Testing without permission is illegal, whatever the intention.', 'الاختبار بدون إذن غير قانوني مهما كانت النية.'),
      q('What is usually the first phase of a penetration test?', 'ما المرحلة الأولى عادةً في اختبار الاختراق؟',
        ['Reconnaissance', 'Exploitation', 'Reporting', 'Privilege escalation'],
        ['الاستطلاع وجمع المعلومات', 'الاستغلال', 'كتابة التقرير', 'رفع الصلاحيات'],
        0, 'You first learn about the target, then scan, exploit and report.', 'تتعرف أولاً على الهدف، ثم تفحص، ثم تستغل، ثم تكتب التقرير.'),
      q('Nmap is mainly used for…', 'تُستخدم أداة Nmap أساساً في…',
        ['Network and port scanning', 'Cracking passwords', 'Editing photos', 'Writing reports'],
        ['فحص الشبكات والمنافذ', 'كسر كلمات المرور', 'تعديل الصور', 'كتابة التقارير'],
        0, 'Nmap discovers hosts, open ports and running services.', 'تكتشف Nmap الأجهزة والمنافذ المفتوحة والخدمات العاملة.'),
      q('Responsible disclosure means…', 'الإفصاح المسؤول يعني…',
        ['Reporting a flaw privately and giving time to fix it', 'Posting it online immediately', 'Selling it', 'Ignoring it'],
        ['الإبلاغ عن الثغرة بشكل خاص وإعطاء وقت لإصلاحها', 'نشرها فوراً على الإنترنت', 'بيعها', 'تجاهلها'],
        0, 'It protects users while the vendor prepares a fix.', 'يحمي المستخدمين بينما تجهّز الجهة المطوّرة الإصلاح.'),
      q('What is the difference between a red team and a blue team?', 'ما الفرق بين الفريق الأحمر والفريق الأزرق؟',
        ['Red simulates attackers, blue defends', 'Red defends, blue attacks', 'Both only write reports', 'There is no difference'],
        ['الأحمر يحاكي المهاجمين، والأزرق يدافع', 'الأحمر يدافع، والأزرق يهاجم', 'كلاهما يكتب التقارير فقط', 'لا يوجد فرق'],
        0, 'A purple team combines both to improve defences together.', 'الفريق البنفسجي يجمع الاثنين لتحسين الدفاعات معاً.')
    ],
    forensics: [
      q('What does a chain of custody record?', 'ماذا يوثّق سجل حفظ الأدلة (Chain of custody)؟',
        ['Who handled the evidence, when and why', 'The price of the evidence', 'The attacker\'s name', 'Only the final report'],
        ['من تعامل مع الدليل، ومتى، ولماذا', 'سعر الدليل', 'اسم المهاجم', 'التقرير النهائي فقط'],
        0, 'Without it, evidence may not be accepted in court.', 'بدونه قد لا يُقبل الدليل في المحكمة.'),
      q('Why do investigators hash evidence with SHA-256?', 'لماذا يحسب المحققون بصمة SHA-256 للأدلة؟',
        ['To prove it has not changed', 'To make it smaller', 'To encrypt it', 'To delete it safely'],
        ['لإثبات أنه لم يتغير', 'لتصغير حجمه', 'لتشفيره', 'لحذفه بأمان'],
        0, 'Any change to the data produces a different hash.', 'أي تغيير في البيانات ينتج بصمة مختلفة.'),
      q('By the order of volatility, what should be collected first?', 'حسب ترتيب التطاير، ماذا يجب جمعه أولاً؟',
        ['Memory (RAM)', 'The hard disk', 'Old backups', 'Printed documents'],
        ['الذاكرة العشوائية (RAM)', 'القرص الصلب', 'النسخ الاحتياطية القديمة', 'المستندات المطبوعة'],
        0, 'RAM is lost when the computer is switched off.', 'تضيع محتويات الذاكرة عند إطفاء الحاسوب.'),
      q('What is a write blocker for?', 'ما فائدة مانع الكتابة (Write blocker)؟',
        ['Preventing any change to the original drive', 'Speeding up copying', 'Encrypting the drive', 'Hiding files'],
        ['منع أي تغيير على القرص الأصلي', 'تسريع النسخ', 'تشفير القرص', 'إخفاء الملفات'],
        0, 'Investigators work on a verified copy, never the original.', 'يعمل المحققون على نسخة متحقق منها وليس على الأصل.'),
      q('Why are logs so valuable in an investigation?', 'لماذا تُعد السجلات مهمة جداً في التحقيق؟',
        ['They record events with timestamps', 'They make the system faster', 'They store passwords', 'They block attacks'],
        ['لأنها تسجّل الأحداث مع أوقاتها', 'لأنها تسرّع النظام', 'لأنها تخزن كلمات المرور', 'لأنها تمنع الهجمات'],
        0, 'Timestamps let you rebuild the timeline of an incident.', 'الأوقات تتيح إعادة بناء التسلسل الزمني للحادثة.')
    ],
    soc: [
      q('What does SIEM stand for?', 'إلامَ يرمز SIEM؟',
        ['Security Information and Event Management', 'System Internet Encryption Module', 'Secure Internal E-mail Monitor', 'Server Integrity and Error Manager'],
        ['إدارة المعلومات والأحداث الأمنية', 'وحدة تشفير إنترنت النظام', 'مراقب البريد الداخلي الآمن', 'مدير سلامة الخادم والأخطاء'],
        0, 'A SIEM collects and correlates logs from many systems.', 'يجمع نظام SIEM السجلات من أنظمة كثيرة ويربط بينها.'),
      q('A false positive is…', 'الإنذار الكاذب (False positive) هو…',
        ['An alert for activity that is actually harmless', 'A real attack nobody noticed', 'A broken sensor', 'A successful backup'],
        ['تنبيه لنشاط غير ضار في الحقيقة', 'هجوم حقيقي لم يلاحظه أحد', 'مستشعر معطّل', 'نسخة احتياطية ناجحة'],
        0, 'A real attack that is missed is a false negative.', 'الهجوم الحقيقي الذي لم يُكتشف يسمى سلبياً كاذباً.'),
      q('Many failed logins followed by one success from the same IP suggest…', 'محاولات دخول فاشلة كثيرة يليها نجاح من نفس العنوان تشير إلى…',
        ['A brute-force attack', 'A software update', 'A DNS problem', 'A normal backup'],
        ['هجوم تخمين (Brute force)', 'تحديث برمجي', 'مشكلة في DNS', 'نسخ احتياطي عادي'],
        0, 'You practise exactly this in the "Log Detective" CTF challenge.', 'تتدرب على هذا بالضبط في تحدي CTF "محقق السجلات".'),
      q('What is the first phase of incident response (NIST)?', 'ما المرحلة الأولى في الاستجابة للحوادث حسب NIST؟',
        ['Preparation', 'Containment', 'Eradication', 'Recovery'],
        ['التحضير', 'الاحتواء', 'الاستئصال', 'التعافي'],
        0, 'Preparation → Detection & Analysis → Containment, Eradication & Recovery → Lessons learned.', 'التحضير ← الاكتشاف والتحليل ← الاحتواء والاستئصال والتعافي ← الدروس المستفادة.'),
      q('What does MTTD measure?', 'ماذا يقيس مؤشر MTTD؟',
        ['Mean time to detect a threat', 'Maximum traffic to download', 'Monthly total of threats deleted', 'Minimum time to deploy'],
        ['متوسط الوقت لاكتشاف التهديد', 'أقصى حركة مرور للتحميل', 'المجموع الشهري للتهديدات المحذوفة', 'أقل وقت للنشر'],
        0, 'A lower MTTD means attackers have less time inside the network.', 'كلما قل MTTD قل الوقت الذي يقضيه المهاجم داخل الشبكة.')
    ]
  };

  /* ---------------------------------------------------------
     7. GLOSSARY
     --------------------------------------------------------- */
  const GLOSSARY_CATS = {
    basics: { en: 'Basics', ar: 'أساسيات' },
    attacks: { en: 'Attacks', ar: 'هجمات' },
    defense: { en: 'Defence', ar: 'دفاع' },
    network: { en: 'Network', ar: 'شبكات' },
    crypto: { en: 'Cryptography', ar: 'تشفير' }
  };

  const g = (cat, en, ar, defEn, defAr) => ({ cat, en, ar, def: { en: defEn, ar: defAr } });
  const GLOSSARY = [
    g('basics', 'CIA Triad', 'مثلث CIA', 'Confidentiality, Integrity and Availability: the three goals of information security.', 'السرية والسلامة والتوفر: الأهداف الثلاثة لأمن المعلومات.'),
    g('basics', 'Vulnerability', 'ثغرة', 'A weakness in a system that an attacker could exploit.', 'نقطة ضعف في النظام يمكن للمهاجم استغلالها.'),
    g('basics', 'Threat', 'تهديد', 'Anything that could cause harm, such as an attacker, malware or a natural disaster.', 'أي شيء قد يسبب ضرراً، مثل مهاجم أو برمجية خبيثة أو كارثة طبيعية.'),
    g('basics', 'Risk', 'خطر', 'The likelihood of a threat exploiting a vulnerability, combined with its impact.', 'احتمال استغلال تهديد لثغرة مع حجم التأثير الناتج.'),
    g('basics', 'Exploit', 'استغلال', 'Code or a technique that takes advantage of a vulnerability.', 'كود أو تقنية تستفيد من ثغرة.'),
    g('basics', 'Zero-day', 'ثغرة يوم الصفر', 'A vulnerability unknown to the vendor, so no fix exists yet.', 'ثغرة غير معروفة للجهة المطورة، فلا يوجد لها إصلاح بعد.'),
    g('basics', 'Attack surface', 'سطح الهجوم', 'All the points where an attacker could try to get in.', 'كل النقاط التي قد يحاول المهاجم الدخول منها.'),
    g('basics', 'Least privilege', 'أقل الصلاحيات', 'Giving every user and program only the access it really needs.', 'منح كل مستخدم وبرنامج الصلاحيات التي يحتاجها فعلاً فقط.'),
    g('attacks', 'Phishing', 'التصيّد الاحتيالي', 'Fake messages that trick people into revealing data or clicking malicious links.', 'رسائل مزيفة تخدع الناس لكشف بياناتهم أو الضغط على روابط خبيثة.'),
    g('attacks', 'Malware', 'برمجية خبيثة', 'Any software designed to harm, such as viruses, worms, trojans and spyware.', 'أي برنامج مصمم للضرر، مثل الفيروسات والديدان وأحصنة طروادة وبرامج التجسس.'),
    g('attacks', 'Ransomware', 'برنامج الفدية', 'Malware that encrypts files and demands payment to unlock them.', 'برمجية خبيثة تشفّر الملفات وتطلب فدية لفكّها.'),
    g('attacks', 'Social engineering', 'الهندسة الاجتماعية', 'Manipulating people, rather than computers, into breaking security.', 'التلاعب بالناس بدلاً من الحواسيب لدفعهم إلى كسر الأمان.'),
    g('attacks', 'Brute force', 'هجوم التخمين', 'Trying many passwords or keys until one works.', 'تجربة كلمات مرور أو مفاتيح كثيرة حتى تنجح إحداها.'),
    g('attacks', 'SQL injection', 'حقن SQL', 'Inserting SQL code into an input so the database runs the attacker\'s commands.', 'إدخال كود SQL في حقل إدخال لتنفّذ قاعدة البيانات أوامر المهاجم.'),
    g('attacks', 'Cross-site scripting (XSS)', 'البرمجة عبر المواقع (XSS)', 'Injecting scripts into a web page that then run in other users\' browsers.', 'حقن سكربتات في صفحة ويب لتعمل في متصفحات المستخدمين الآخرين.'),
    g('attacks', 'DDoS', 'حجب الخدمة الموزّع', 'Flooding a service with traffic from many devices so real users cannot reach it.', 'إغراق خدمة بحركة مرور من أجهزة كثيرة حتى لا يصل إليها المستخدمون الحقيقيون.'),
    g('attacks', 'Man-in-the-middle', 'هجوم الوسيط', 'Secretly intercepting or changing communication between two parties.', 'اعتراض الاتصال بين طرفين أو تغييره سراً.'),
    g('attacks', 'Spoofing', 'الانتحال', 'Faking an identity, such as an e-mail sender, IP or website.', 'تزييف هوية، مثل مرسل بريد أو عنوان IP أو موقع ويب.'),
    g('attacks', 'Trojan', 'حصان طروادة', 'Malware disguised as a useful program.', 'برمجية خبيثة متنكرة في شكل برنامج مفيد.'),
    g('defense', 'Firewall', 'جدار الحماية', 'A system that allows or blocks network traffic according to rules.', 'نظام يسمح بحركة الشبكة أو يمنعها حسب قواعد محددة.'),
    g('defense', 'IDS / IPS', 'أنظمة كشف ومنع التسلل', 'Systems that detect (IDS) or also block (IPS) suspicious activity.', 'أنظمة تكتشف (IDS) أو تكتشف وتمنع (IPS) النشاط المشبوه.'),
    g('defense', 'SIEM', 'نظام SIEM', 'A platform that collects and correlates logs to detect security incidents.', 'منصة تجمع السجلات وتربط بينها لاكتشاف الحوادث الأمنية.'),
    g('defense', 'SOC', 'مركز العمليات الأمنية', 'A team that monitors, detects and responds to threats around the clock.', 'فريق يراقب التهديدات ويكتشفها ويستجيب لها على مدار الساعة.'),
    g('defense', 'Multi-factor authentication', 'المصادقة متعددة العوامل', 'Proving identity with two or more different factors, such as a password and a phone code.', 'إثبات الهوية بعاملين مختلفين أو أكثر، مثل كلمة مرور ورمز من الهاتف.'),
    g('defense', 'Patch', 'تحديث أمني', 'A software update that fixes bugs or vulnerabilities.', 'تحديث برمجي يصلح الأخطاء أو الثغرات.'),
    g('defense', 'Penetration testing', 'اختبار الاختراق', 'An authorised, simulated attack to find weaknesses before criminals do.', 'هجوم محاكى ومصرّح به لاكتشاف نقاط الضعف قبل المجرمين.'),
    g('defense', 'Incident response', 'الاستجابة للحوادث', 'The organised process for handling a security incident.', 'العملية المنظمة للتعامل مع حادثة أمنية.'),
    g('defense', 'Zero Trust', 'انعدام الثقة', 'A model that never trusts by default and verifies every request.', 'نموذج لا يثق بأي شيء افتراضياً ويتحقق من كل طلب.'),
    g('defense', 'Backup (3-2-1)', 'النسخ الاحتياطي (3-2-1)', 'Three copies of data, on two types of media, one kept offsite.', 'ثلاث نسخ من البيانات، على نوعين من الوسائط، ونسخة واحدة خارج الموقع.'),
    g('defense', 'Content-Security-Policy', 'سياسة أمان المحتوى', 'A browser rule that limits which scripts and resources a page may load.', 'قاعدة في المتصفح تحدد السكربتات والموارد التي يمكن للصفحة تحميلها.'),
    g('network', 'IP address', 'عنوان IP', 'A number that identifies a device on a network.', 'رقم يعرّف جهازاً على الشبكة.'),
    g('network', 'Port', 'منفذ', 'A number that identifies a specific service on a device, such as 443 for HTTPS.', 'رقم يحدد خدمة معينة على الجهاز، مثل 443 لـ HTTPS.'),
    g('network', 'DNS', 'نظام أسماء النطاقات', 'The system that turns domain names into IP addresses.', 'النظام الذي يحوّل أسماء النطاقات إلى عناوين IP.'),
    g('network', 'VPN', 'الشبكة الافتراضية الخاصة', 'An encrypted tunnel that protects traffic over untrusted networks.', 'نفق مشفّر يحمي حركة المرور عبر الشبكات غير الموثوقة.'),
    g('network', 'TLS / HTTPS', 'بروتوكول TLS / HTTPS', 'The protocol that encrypts web traffic and proves the server\'s identity.', 'البروتوكول الذي يشفّر حركة الويب ويثبت هوية الخادم.'),
    g('network', 'MAC address', 'عنوان MAC', 'The hardware address of a network interface.', 'العنوان الفيزيائي لبطاقة الشبكة.'),
    g('crypto', 'Encryption', 'التشفير', 'Turning readable data into ciphertext that only key holders can read.', 'تحويل البيانات المقروءة إلى نص مشفّر لا يقرؤه إلا من يملك المفتاح.'),
    g('crypto', 'Hashing', 'التجزئة', 'A one-way function that produces a fixed-length fingerprint of data.', 'دالة باتجاه واحد تنتج بصمة ثابتة الطول للبيانات.'),
    g('crypto', 'Salt', 'الملح', 'Random data added to a password before hashing so equal passwords get different hashes.', 'بيانات عشوائية تُضاف لكلمة المرور قبل التجزئة لتختلف بصمات كلمات المرور المتطابقة.'),
    g('crypto', 'Encoding', 'الترميز', 'Changing data into another format, such as Base64. It is not secret and needs no key.', 'تحويل البيانات إلى صيغة أخرى مثل Base64، وهو ليس سرياً ولا يحتاج مفتاحاً.'),
    g('crypto', 'Public-key cryptography', 'التشفير بالمفتاح العام', 'Encryption with a key pair: a public key to encrypt and a private key to decrypt.', 'تشفير بزوج مفاتيح: مفتاح عام للتشفير ومفتاح خاص لفك التشفير.'),
    g('crypto', 'Digital signature', 'التوقيع الرقمي', 'Proof, made with a private key, that data came from its owner and was not changed.', 'دليل يُصنع بالمفتاح الخاص يثبت أن البيانات من صاحبها ولم تتغير.')
  ];

  /* ---------------------------------------------------------
     8. PRIVACY POLICY
     --------------------------------------------------------- */
  const PRIVACY = {
    en: [
      { icon: 'bi-eye-slash', title: 'In short', text: 'This is an educational website. It has no cookies, no analytics, no advertising and no tracking. All fonts, icons and libraries ship with the site, so opening it makes no request to any other company.' },
      { icon: 'bi-hdd', title: 'What is saved on your device', text: 'A few preferences and your learning progress are kept in this browser\'s local storage: language, theme, sound, animations, academy progress, quiz scores, solved CTF challenges and terminal history. They never leave your device in the normal version of the site.' },
      { icon: 'bi-key', title: 'Security Lab', text: 'The password checker and the crypto lab run only inside this browser tab. Nothing you type there is saved or sent anywhere.' },
      { icon: 'bi-envelope', title: 'Contact form', text: 'When you open the site as a file or on static hosting, the form only checks your input and sends nothing. When the site runs on its optional secure server, the message (name, e-mail, subject and text) is saved in that server\'s database only so it can be answered, and it is never shared.' },
      { icon: 'bi-person-lock', title: 'Accounts (secure server only)', text: 'Accounts exist only when the optional server is running. It stores your name, e-mail, a salted scrypt hash of your password (never the password itself) and your progress. A session cookie marked HttpOnly and SameSite=Strict keeps you signed in. You can delete your account and all its data at any time.' },
      { icon: 'bi-box-arrow-up-right', title: 'External links', text: 'Links to resources such as OWASP or NIST open in a new tab, and the site sends no referrer, so those sites cannot see which page you came from.' }
    ],
    ar: [
      { icon: 'bi-eye-slash', title: 'باختصار', text: 'هذا موقع تعليمي. لا يستخدم كوكيز ولا أدوات تحليل ولا إعلانات ولا تتبع. كل الخطوط والأيقونات والمكتبات موجودة داخل الموقع، لذلك فتحه لا يرسل أي طلب لأي شركة أخرى.' },
      { icon: 'bi-hdd', title: 'ما الذي يُحفظ على جهازك', text: 'تُحفظ بعض التفضيلات وتقدمك التعليمي في التخزين المحلي لهذا المتصفح: اللغة، المظهر، الصوت، الحركات، تقدم الأكاديمية، نتائج الاختبارات، تحديات CTF المحلولة وسجل الطرفية. ولا تغادر جهازك أبداً في النسخة العادية من الموقع.' },
      { icon: 'bi-key', title: 'مختبر الأمان', text: 'فاحص كلمة المرور ومختبر التشفير يعملان داخل هذا التبويب فقط. لا يُحفظ أو يُرسل أي شيء تكتبه هناك.' },
      { icon: 'bi-envelope', title: 'نموذج التواصل', text: 'عند فتح الموقع كملف أو على استضافة ثابتة، يتحقق النموذج من المدخلات فقط ولا يرسل شيئاً. وعند تشغيل الموقع على الخادم الآمن الاختياري، تُحفظ الرسالة (الاسم، البريد، الموضوع، النص) في قاعدة بيانات ذلك الخادم فقط للرد عليها، ولا تُشارك مع أحد.' },
      { icon: 'bi-person-lock', title: 'الحسابات (مع الخادم الآمن فقط)', text: 'الحسابات موجودة فقط عند تشغيل الخادم الاختياري. يخزّن الخادم اسمك وبريدك وبصمة scrypt مع ملح لكلمة مرورك (وليس كلمة المرور نفسها) وتقدمك. كوكي جلسة بخاصيتي HttpOnly و SameSite=Strict يبقيك مسجلاً. يمكنك حذف حسابك وكل بياناته في أي وقت.' },
      { icon: 'bi-box-arrow-up-right', title: 'الروابط الخارجية', text: 'روابط المصادر مثل OWASP و NIST تُفتح في تبويب جديد، والموقع لا يرسل مصدر الإحالة، فلا تعرف تلك المواقع من أي صفحة أتيت.' }
    ]
  };

  /* Labels for the localStorage keys shown in the privacy dialog */
  const STORAGE_LABELS = {
    lang: { en: 'Language', ar: 'اللغة' },
    theme: { en: 'Light / dark mode', ar: 'الوضع الفاتح / الداكن' },
    sound: { en: 'Sound effects', ar: 'المؤثرات الصوتية' },
    reducedMotion: { en: 'Animations', ar: 'الحركات' },
    progress: { en: 'Academy progress', ar: 'تقدم الأكاديمية' },
    quiz: { en: 'Quiz scores', ar: 'نتائج الاختبارات' },
    ctf: { en: 'Solved CTF challenges', ar: 'تحديات CTF المحلولة' },
    termHistory: { en: 'Terminal command history', ar: 'سجل أوامر الطرفية' }
  };

  /* Merge the UI strings into the main dictionary (read by script.js) */
  const main = window.MHK_DATA && window.MHK_DATA.I18N;
  if (main) {
    Object.assign(main.en, I18N.en);
    Object.assign(main.ar, I18N.ar);
  }

  return Object.freeze({ COMMON_PASSWORDS, TIME_UNITS, CRYPTO_INFO, PHISHING, PHISH_TIPS, CTF, QUIZZES, GLOSSARY_CATS, GLOSSARY, PRIVACY, STORAGE_LABELS });
})();
