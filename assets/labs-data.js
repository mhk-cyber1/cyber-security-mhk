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
      'ph.sms': "Text message (SMS)",
      'ph.chat': "Chat app message",
      'ph.unknown': "Not in your contacts",
      'ph.linkOpens': "The link really opens:",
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
      'ctf.lv1': "Beginner",
      'ctf.lv2': "Intermediate",
      'ctf.lv3': "Advanced",
      'ctf.levelCount': "{n} / {m} solved",
      'ctf.learn': "Learn this skill",
      'ctf.writeup': "How it is solved",
      'ctf.writeupLocked': "The walkthrough unlocks once you capture the flag.",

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
      'cert.passedExam': "has successfully passed the",
      'cert.score': "Quiz score",
      'cert.date': "Date",
      'cert.id': "Certificate ID",
      'cert.footer': "Educational certificate issued by the CYBER SECURITY MHK learning platform. Not an accredited qualification.",

      'gl.kicker': "07 // Vocabulary",
      'gl.title': "Security Glossary",
      'gl.sub': "Over 130 cybersecurity terms in English and Arabic, explained simply and linked to the lessons that cover them.",
      'gl.searchLabel': "Search the glossary",
      'gl.search': "Search terms in English or Arabic…",
      'gl.empty': "No terms match your search.",
      'gl.count': "terms",

      'privacy.link': "Privacy Policy",
      'privacy.kicker': "Your data, your control",
      'privacy.title': "Privacy Policy",
      'privacy.updated': "Last updated: 2 December 2026",
      'privacy.stored': "Saved in this browser right now",
      'privacy.none': "Nothing is saved yet.",
      'privacy.clear': "Delete everything this site saved on this device",
      'privacy.confirm': "Click again to confirm",
      'privacy.cleared': "All saved data was removed from this browser. Reloading…",
      'bk.link': 'Back up your progress',
      'bk.short': 'Back up or restore',
      'bk.kicker': 'Your progress',
      'bk.title': 'Back up and restore',
      'bk.intro': 'Your progress is saved only in this browser. Download a backup file to keep it safe, or to carry it to another phone or computer.',
      'bk.here': 'Saved in this browser',
      'bk.lessons': 'Lessons completed',
      'bk.quizzes': 'Quizzes passed',
      'bk.flags': 'CTF flags',
      'bk.download': 'Download backup',
      'bk.restore': 'Restore from a file',
      'bk.empty': 'Nothing to back up yet. Complete a lesson, a quiz or a CTF challenge first.',
      'bk.note': 'The file is made in your browser and stays on your device: nothing is uploaded. Restoring adds the file to what is already here, so nothing is lost and the best quiz score is kept.',
      'bk.saved': 'Backup downloaded. Keep the file somewhere safe.',
      'bk.from': 'Backup made on {date}',
      'bk.fileOk': 'Backup file is valid',
      'bk.after': 'After restoring',
      'bk.apply': 'Restore now',
      'bk.cancel': 'Cancel',
      'bk.nothingNew': 'Everything in this backup is already saved here. Nothing to restore.',
      'bk.done': 'Progress restored. Reloading…',
      'bk.errType': 'This file is not a CYBER SECURITY MHK progress backup.',
      'bk.errNewer': 'This backup was made by a newer version of the site. Reload the page and try again.',
      'bk.errEmpty': 'This backup has no progress in it.',
      'bk.errSize': 'This file is too large to be a progress backup.',
      'bk.errRead': 'The file could not be read. Try choosing it again.',
      'bk.errStorage': 'This browser is blocking saved data (for example in private mode), so progress cannot be restored here.',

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
      'ph.sms': "رسالة نصية (SMS)",
      'ph.chat': "رسالة في تطبيق محادثة",
      'ph.unknown': "ليس في جهات اتصالك",
      'ph.linkOpens': "الرابط يفتح فعلياً:",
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
      'ctf.lv1': "مبتدئ",
      'ctf.lv2': "متوسط",
      'ctf.lv3': "متقدم",
      'ctf.levelCount': "تم حل {n} من {m}",
      'ctf.learn': "تعلّم هذه المهارة",
      'ctf.writeup': "طريقة الحل",
      'ctf.writeupLocked': "تنفتح طريقة الحل بعد أن تلتقط العلم.",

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
      'cert.passedExam': "قد اجتاز بنجاح",
      'cert.score': "نتيجة الاختبار",
      'cert.date': "التاريخ",
      'cert.id': "رقم الشهادة",
      'cert.footer': "شهادة تعليمية صادرة عن منصة CYBER SECURITY MHK التعليمية، وليست مؤهلاً معتمداً.",

      'gl.kicker': "07 // المصطلحات",
      'gl.title': "قاموس الأمن السيبراني",
      'gl.sub': "أكثر من 130 مصطلحاً في الأمن السيبراني بالعربية والإنجليزية، بشرح مبسّط وروابط للدروس التي تشرحها.",
      'gl.searchLabel': "ابحث في القاموس",
      'gl.search': "ابحث عن مصطلح بالعربية أو الإنجليزية…",
      'gl.empty': "لا توجد مصطلحات مطابقة لبحثك.",
      'gl.count': "مصطلح",

      'privacy.link': "سياسة الخصوصية",
      'privacy.kicker': "بياناتك تحت سيطرتك",
      'privacy.title': "سياسة الخصوصية",
      'privacy.updated': "آخر تحديث: 2 ديسمبر 2026",
      'privacy.stored': "المحفوظ في هذا المتصفح حالياً",
      'privacy.none': "لا يوجد شيء محفوظ بعد.",
      'privacy.clear': "احذف كل ما حفظه الموقع على هذا الجهاز",
      'privacy.confirm': "اضغط مرة أخرى للتأكيد",
      'privacy.cleared': "تم حذف كل البيانات المحفوظة من هذا المتصفح. جارٍ إعادة التحميل…",
      'bk.link': 'نسخة احتياطية لتقدّمك',
      'bk.short': 'نسخ احتياطي أو استرجاع',
      'bk.kicker': 'تقدّمك',
      'bk.title': 'النسخ الاحتياطي والاسترجاع',
      'bk.intro': 'تقدّمك محفوظ في هذا المتصفح فقط. نزّل ملف نسخة احتياطية لتحفظه، أو لتنقله إلى موبايل أو كمبيوتر آخر.',
      'bk.here': 'المحفوظ في هذا المتصفح',
      'bk.lessons': 'دروس مكتملة',
      'bk.quizzes': 'اختبارات ناجحة',
      'bk.flags': 'أعلام CTF',
      'bk.download': 'تنزيل النسخة الاحتياطية',
      'bk.restore': 'استرجاع من ملف',
      'bk.empty': 'لا يوجد شيء لحفظه بعد. أكمل درساً أو اختباراً أو تحدّي CTF أولاً.',
      'bk.note': 'يُنشأ الملف داخل متصفحك ويبقى على جهازك ولا يُرفع إلى أي مكان. الاسترجاع يضيف محتوى الملف إلى الموجود هنا، فلا يضيع شيء وتبقى أفضل نتيجة لكل اختبار.',
      'bk.saved': 'تم تنزيل النسخة الاحتياطية. احتفظ بالملف في مكان آمن.',
      'bk.from': 'نسخة احتياطية بتاريخ {date}',
      'bk.fileOk': 'ملف النسخة الاحتياطية سليم',
      'bk.after': 'بعد الاسترجاع',
      'bk.apply': 'استرجع الآن',
      'bk.cancel': 'إلغاء',
      'bk.nothingNew': 'كل ما في هذه النسخة محفوظ هنا مسبقاً. لا يوجد شيء لاسترجاعه.',
      'bk.done': 'تم استرجاع تقدّمك. جارٍ إعادة التحميل…',
      'bk.errType': 'هذا الملف ليس نسخة احتياطية لتقدّم CYBER SECURITY MHK.',
      'bk.errNewer': 'هذه النسخة صُنعت بإصدار أحدث من الموقع. أعد تحميل الصفحة ثم حاول مرة أخرى.',
      'bk.errEmpty': 'هذه النسخة الاحتياطية لا تحتوي على أي تقدّم.',
      'bk.errSize': 'الملف كبير جداً ولا يمكن أن يكون نسخة احتياطية للتقدّم.',
      'bk.errRead': 'تعذّرت قراءة الملف. جرّب اختياره مرة أخرى.',
      'bk.errStorage': 'هذا المتصفح يمنع حفظ البيانات (مثل وضع التصفح الخفي)، لذلك لا يمكن استرجاع التقدّم هنا.',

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
    },

    /* ---- Text messages (SMS) and chat apps: channel 'sms' or 'chat'.
       Phone numbers use the 555-01xx range reserved for fiction; unknown = not a saved contact;
       context = what the reader was doing when the message arrived. ---- */
    {
      phish: true, channel: 'sms',
      fromName: 'ParcelGo', fromAddr: '+1 555 0134',
      body: {
        en: ['ParcelGo: Your parcel PG-77314 is on hold at our depot because the customs fee was not paid.', 'Pay 2,500 IQD within 12 hours or it will be returned to the sender: parcelgo-fees.example/pay'],
        ar: ['ParcelGo: طردك PG-77314 محجوز في المستودع لأن رسوم الجمارك لم تُدفع.', 'ادفع 2,500 دينار خلال 12 ساعة وإلا سيُعاد إلى المرسل: parcelgo-fees.example/pay']
      },
      link: 'http://parcelgo-fees.example/pay',
      flags: {
        en: ['This is "smishing": phishing by text message.', 'A tiny fee is the bait. The real goal is your card number on the payment page.', 'The link is parcelgo-fees.example, not the courier\'s real domain parcelgo.example.', 'It came from a foreign phone number, not from the courier\'s usual sender name.', 'Deadline pressure: "within 12 hours". Check parcels only in the courier\'s own app or website.'],
        ar: ['هذا "تصيّد عبر الرسائل النصية" (Smishing).', 'الرسوم الصغيرة طُعم، والهدف الحقيقي رقم بطاقتك في صفحة الدفع.', 'الرابط parcelgo-fees.example وليس النطاق الحقيقي لشركة التوصيل parcelgo.example.', 'وصلت من رقم هاتف أجنبي، لا من اسم المرسل المعتاد لشركة التوصيل.', 'ضغط بموعد: "خلال 12 ساعة". تابع طرودك من تطبيق شركة التوصيل أو موقعها الرسمي فقط.']
      }
    },
    {
      phish: true, channel: 'chat', unknown: true,
      fromName: '+1 555 0182',
      body: {
        en: ['Hi, it\'s Ali! This is my new number.', 'I sent a 6-digit code to your phone by mistake. Can you send it to me quickly? I need it right now.'],
        ar: ['هلا، أنا علي! هذا رقمي الجديد.', 'أرسلت رمزاً من 6 أرقام إلى هاتفك بالخطأ. ممكن ترسله لي بسرعة؟ أحتاجه الآن.']
      },
      flags: {
        en: ['The code on your phone is real: someone is trying to log in to YOUR chat account with your number.', 'Whoever gets that code can take over your account and message all your contacts.', '"New number" plus urgency is the classic opening of this scam.', 'Never share a verification code with anyone. Call your friend on their old number to check.', 'Turn on two-step verification (a PIN) in your chat app so a code alone is not enough.'],
        ar: ['الرمز الذي وصل هاتفك حقيقي: شخص ما يحاول الدخول إلى حسابك أنت في تطبيق المحادثة برقمك.', 'من يحصل على الرمز يستولي على حسابك ويراسل كل جهات اتصالك.', '"رقمي الجديد" مع الاستعجال هي البداية المعروفة لهذا الاحتيال.', 'لا تشارك رمز تحقق مع أي أحد أبداً، واتصل بصديقك على رقمه القديم للتأكد.', 'فعّل التحقق بخطوتين (رمز PIN) في تطبيق المحادثة حتى لا يكفي الرمز وحده.']
      }
    },
    {
      phish: true, channel: 'sms',
      fromName: 'TigrisPay', fromAddr: 'TigrisPay',
      body: {
        en: ['TigrisPay: Your wallet has been frozen after a suspicious transfer.', 'To unfreeze it, reply to this message with your wallet PIN and the code we just sent you.'],
        ar: ['TigrisPay: تم تجميد محفظتك بعد تحويل مشبوه.', 'لإلغاء التجميد، رد على هذه الرسالة برمز PIN الخاص بمحفظتك والرمز الذي أرسلناه لك للتو.']
      },
      flags: {
        en: ['No wallet or bank ever asks for your PIN or a one-time code, by SMS or by phone.', 'The sender name looks right, but SMS sender names can be faked, so it proves nothing.', 'Fear ("frozen", "suspicious transfer") is used to make you act before you think.', 'Open the official wallet app yourself to check, or call the number on its website.'],
        ar: ['لا توجد محفظة أو مصرف يطلب رمز PIN أو رمزاً لمرة واحدة، لا برسالة ولا بمكالمة.', 'اسم المرسل يبدو صحيحاً، لكن أسماء المرسلين في الرسائل النصية يمكن تزويرها، فهو لا يثبت شيئاً.', 'التخويف ("تجميد"، "تحويل مشبوه") يُستخدم لتتصرف قبل أن تفكر.', 'افتح تطبيق المحفظة الرسمي بنفسك للتحقق، أو اتصل بالرقم الموجود على موقعها.']
      }
    },
    {
      phish: true, channel: 'sms',
      fromName: 'SkyLink Mobile', fromAddr: '+1 555 0127',
      body: {
        en: ['Congratulations! For our 10th anniversary, SkyLink gives you 100 GB of free internet for a whole year.', 'Activate it before midnight: skylink-gift.example/claim'],
        ar: ['مبروك! بمناسبة ذكرانا العاشرة، تهديك SkyLink باقة إنترنت مجانية 100 جيجابايت لمدة سنة كاملة.', 'فعّلها قبل منتصف الليل: skylink-gift.example/claim']
      },
      link: 'http://skylink-gift.example/claim',
      flags: {
        en: ['A gift that is too good to be true, with a deadline ("before midnight").', 'The link is not on the operator\'s official domain (skylink.example).', 'Pages like this ask for your number and the code sent to it, or for card details "to verify" you.', 'Real offers also appear in the operator\'s official app or website, so check there.'],
        ar: ['هدية أجمل من أن تكون حقيقية، مع مهلة ("قبل منتصف الليل").', 'الرابط ليس على النطاق الرسمي لشركة الاتصالات (skylink.example).', 'مثل هذه الصفحات تطلب رقمك والرمز الذي يصله، أو بيانات بطاقتك "للتحقق" منك.', 'العروض الحقيقية تظهر أيضاً في تطبيق الشركة أو موقعها الرسمي، فتحقق من هناك.']
      }
    },
    {
      phish: true, channel: 'chat', unknown: true,
      fromName: 'Sara | Recruiter', fromAddr: '+1 555 0163',
      body: {
        en: ['Hello! We found your profile. Our company pays $50–200 a day for liking videos from home, only 30 minutes a day.', 'To start, pay a $15 registration fee and you will get your first task today.'],
        ar: ['مرحباً! وجدنا ملفك الشخصي. شركتنا تدفع من 50 إلى 200 دولار يومياً مقابل الإعجاب بالفيديوهات من البيت، 30 دقيقة فقط في اليوم.', 'للبدء، ادفع رسوم تسجيل 15 دولاراً وستحصل على مهمتك الأولى اليوم.']
      },
      flags: {
        en: ['Easy money for almost no work is the classic sign of a "task scam".', 'A real employer never asks you to pay to get a job.', 'An unknown number contacted you first, with no interview and no company details.', 'These scams pay small amounts at first, then ask for bigger "deposits" that you never get back.'],
        ar: ['مال سهل مقابل عمل شبه معدوم هو العلامة المعروفة لـ "احتيال المهام".', 'صاحب العمل الحقيقي لا يطلب منك الدفع لتحصل على وظيفة أبداً.', 'رقم مجهول تواصل معك أولاً، بلا مقابلة ولا معلومات عن الشركة.', 'هذا الاحتيال يدفع مبالغ صغيرة في البداية، ثم يطلب "إيداعات" أكبر لا تعود أبداً.']
      }
    },
    {
      phish: false, channel: 'sms',
      fromName: 'NovaBank', fromAddr: 'NovaBank',
      context: { en: 'You are signing in to the NovaBank app right now.', ar: 'أنت تسجّل الدخول إلى تطبيق NovaBank الآن.' },
      body: {
        en: ['NovaBank: 482913 is your sign-in code. It expires in 5 minutes.', 'Never share this code with anyone, including NovaBank staff. If you did not try to sign in, open the NovaBank app.'],
        ar: ['NovaBank: الرمز 482913 هو رمز تسجيل دخولك، وينتهي خلال 5 دقائق.', 'لا تشارك هذا الرمز مع أي أحد، حتى موظفي NovaBank. إذا لم تحاول تسجيل الدخول، افتح تطبيق NovaBank.']
      },
      flags: {
        en: ['You just tried to sign in, so this code is expected.', 'It has no link and asks you to send nothing.', 'It warns you never to share the code, which is exactly what real banks do.', 'If a code like this arrives when you did NOT try to sign in, someone has your password: change it in the app.'],
        ar: ['أنت حاولت تسجيل الدخول للتو، فهذا الرمز متوقع.', 'لا تحتوي على رابط ولا تطلب منك إرسال أي شيء.', 'تحذّرك من مشاركة الرمز، وهذا بالضبط ما تفعله المصارف الحقيقية.', 'إذا وصلك رمز كهذا دون أن تحاول تسجيل الدخول، فشخص ما يعرف كلمة مرورك: غيّرها من التطبيق.']
      }
    },
    {
      phish: false, channel: 'sms',
      fromName: 'TigrisPay', fromAddr: 'TigrisPay',
      context: { en: 'You just paid for headphones at TechStore with your TigrisPay wallet.', ar: 'دفعت للتو ثمن سماعات في TechStore من محفظة TigrisPay.' },
      body: {
        en: ['TigrisPay: You paid 25,000 IQD to TechStore. Balance: 140,500 IQD.', 'Not you? Freeze your wallet in the TigrisPay app or call the number on our website.'],
        ar: ['TigrisPay: دفعت 25,000 دينار إلى TechStore. الرصيد: 140,500 دينار.', 'لست أنت؟ جمّد محفظتك من تطبيق TigrisPay أو اتصل بالرقم الموجود على موقعنا.']
      },
      flags: {
        en: ['It matches a payment you just made.', 'There is no link and no request for your PIN or a code.', 'If something is wrong, it sends you to the official app or website, not to a number or link inside the message.'],
        ar: ['تطابق عملية دفع قمت بها للتو.', 'لا يوجد رابط ولا طلب لرمز PIN أو أي رمز آخر.', 'عند وجود مشكلة توجّهك إلى التطبيق أو الموقع الرسمي، لا إلى رقم أو رابط داخل الرسالة.']
      }
    },
    {
      phish: false, channel: 'chat',
      fromName: 'Omar (classmate)',
      body: {
        en: ['Hey, the slides for tomorrow\'s lecture are up on the university portal, under Networks → Week 6.', 'See you in class!'],
        ar: ['هلا، شرائح محاضرة الغد صارت على بوابة الجامعة، في مادة الشبكات ← الأسبوع 6.', 'نشوفك بالمحاضرة!']
      },
      link: 'https://portal.university.example/courses/networks',
      flags: {
        en: ['The sender is a saved contact you talk to often, writing in their usual style.', 'The link goes to the university\'s own portal, the same domain you always use.', 'It asks for nothing: no code, no password and no payment.', 'Even so, if a friend\'s message ever feels unusual, check with them through another channel.'],
        ar: ['المرسل جهة اتصال محفوظة تتحدث معها كثيراً، ويكتب بأسلوبه المعتاد.', 'الرابط يذهب إلى بوابة الجامعة نفسها، وهو النطاق الذي تستخدمه دائماً.', 'لا تطلب شيئاً: لا رمز ولا كلمة مرور ولا دفع.', 'ومع ذلك، إذا بدت لك رسالة صديق غريبة يوماً، فتأكد منه عبر وسيلة أخرى.']
      }
    }
  ];

  const PHISH_TIPS = {
    en: ['Check the real sender address, not just the display name.', 'Look at where a link really goes before clicking.', 'Be suspicious of urgency, threats and prizes.', 'Never share passwords, verification codes or card numbers by e-mail, SMS or chat.', 'When in doubt, contact the organisation through its official app or number.'],
    ar: ['تحقق من عنوان المرسل الحقيقي وليس الاسم الظاهر فقط.', 'انظر إلى أين يذهب الرابط فعلاً قبل الضغط.', 'كن حذراً من الاستعجال والتهديد والجوائز.', 'لا تشارك كلمات المرور أو رموز التحقق أو أرقام البطاقات عبر البريد أو الرسائل أو المحادثات أبداً.', 'عند الشك، تواصل مع الجهة عبر تطبيقها أو رقمها الرسمي.']
  };

  /* ---------------------------------------------------------
     5. CTF CHALLENGES — flags are stored only as SHA-256 hashes
        level 1 = beginner, 2 = intermediate, 3 = advanced
        skill = what it trains; learn = 'page.html#section' to read first
        solve = the walkthrough, shown only after the flag is captured
                (it explains the method but never prints the flag)
     --------------------------------------------------------- */
  const CTF = [
    /* ---------------- Level 1: beginner ---------------- */
    {
      id: 'b64', level: 1, points: 50, icon: 'bi-file-binary',
      cat: { en: 'Encoding', ar: 'ترميز' },
      title: { en: 'Not So Secret', ar: 'سر غير سري' },
      skill: { en: 'Recognising Base64', ar: 'التعرّف على Base64' },
      learn: 'ctf.html#encodings',
      task: { en: 'An intern "encrypted" a flag like this. Recover it:', ar: 'قام متدرب "بتشفير" علم بهذا الشكل. استرجعه:' },
      data: 'TUhLe2Jhc2U2NF9pc19ub3RfZW5jcnlwdGlvbn0=',
      hint: { en: 'The = at the end is a classic sign of Base64. Try Crypto Lab → Base64 → Decode.', ar: 'علامة = في النهاية دليل معروف على Base64. جرّب مختبر التشفير ← Base64 ← فك الترميز.' },
      solve: {
        en: ['The text uses only letters, digits, + and /, and ends with "=": the fingerprint of Base64.', 'Paste it into Crypto Lab → Base64 → Decode.', 'The output is readable text in the MHK{...} format, and that is the flag.', 'Lesson: Base64 has no key, so it never hides anything.'],
        ar: ['النص يتكوّن من حروف وأرقام و + و / وينتهي بـ "=": وهذه بصمة Base64.', 'الصقه في مختبر التشفير ← Base64 ← فك الترميز.', 'الناتج نص مقروء بصيغة MHK{...}، وهذا هو العلم.', 'الدرس: Base64 بلا مفتاح، فهو لا يخفي شيئاً.']
      },
      hash: '8af95922cd4fe6bea99800f6b534b99fcb87de1864a6cd5dac4fa28dea74c88c'
    },
    {
      id: 'binary', level: 1, points: 50, icon: 'bi-cpu',
      cat: { en: 'Encoding', ar: 'ترميز' },
      title: { en: 'Ones and Zeros', ar: 'أصفار وآحاد' },
      skill: { en: 'Reading binary', ar: 'قراءة النظام الثنائي' },
      learn: 'ctf.html#encodings',
      task: { en: 'A sensor sent these bits. Each group of eight is one character:', ar: 'أرسل حسّاس هذه البتات، وكل مجموعة من ثمانية منها حرف واحد:' },
      data: '01001101 01001000 01001011 01111011 01100010 01101001 01110100 01110011 01011111 01100001 01101110 01100100 01011111 01100010 01111001 01110100 01100101 01110011 01111101',
      hint: { en: 'Each group is one byte: 01001101 = 77 = "M". In the browser console (F12), String.fromCharCode(parseInt("01001101", 2)) converts one group.', ar: 'كل مجموعة بايت واحد: 01001101 = 77 = "M". وفي طرفية المتصفح (F12) يحوّل الأمر String.fromCharCode(parseInt("01001101", 2)) مجموعة واحدة.' },
      solve: {
        en: ['Eight bits make one byte, and each byte here is one ASCII character.', 'Read a group as a number in base 2: 01001101 is 64 + 8 + 4 + 1 = 77, which is the letter M.', 'Converting all 19 groups by hand is slow, so let the console do it: "...".split(" ").map(b => String.fromCharCode(parseInt(b, 2))).join("")', 'The result starts with MHK{ and is the flag.'],
        ar: ['ثمانية بتات تكوّن بايتاً واحداً، وكل بايت هنا حرف ASCII واحد.', 'اقرأ المجموعة كرقم بالنظام الثنائي: 01001101 تساوي 64 + 8 + 4 + 1 = 77، وهو الحرف M.', 'تحويل المجموعات الـ 19 يدوياً بطيء، فدع الطرفية تقوم به: "...".split(" ").map(b => String.fromCharCode(parseInt(b, 2))).join("")', 'الناتج يبدأ بـ MHK{ وهو العلم.']
      },
      hash: '01c95ad0cd81417a858e46c9aed4e886aec951ea80668cb6eeb6054a4f174eda'
    },
    {
      id: 'rot13', level: 1, points: 50, icon: 'bi-shuffle',
      cat: { en: 'Cryptography', ar: 'تشفير' },
      title: { en: 'Halfway Round', ar: 'نصف دورة' },
      skill: { en: 'Spotting ROT13', ar: 'كشف ROT13' },
      learn: 'ctf.html#crypto',
      task: { en: 'A forum hid a spoiler with a famous trick. Even the flag prefix changed:', ar: 'أخفى منتدى معلومة بخدعة مشهورة، وحتى بادئة العلم تغيّرت:' },
      data: 'ZUX{ebg13_gjvpr_vf_cynva}',
      hint: { en: 'ZUX is 13 letters away from MHK. ROT13 is a Caesar shift of 13: Crypto Lab → Caesar → shift 13.', ar: 'ZUX تبعد 13 حرفاً عن MHK. و ROT13 هي إزاحة قيصر بمقدار 13: مختبر التشفير ← قيصر ← إزاحة 13.' },
      solve: {
        en: ['Compare the prefix with the one you expect: Z → M, U → H, X → K. Every letter moved by 13.', 'A shift of 13 is called ROT13. The alphabet has 26 letters, so applying ROT13 twice gives back the original.', 'Use Crypto Lab → Caesar with shift 13. Encrypting and decrypting give the same result here.', 'Only letters change; digits and symbols stay as they are.'],
        ar: ['قارن البادئة بالبادئة المتوقعة: Z ← M و U ← H و X ← K. كل حرف انزاح 13 موقعاً.', 'الإزاحة بمقدار 13 اسمها ROT13. والأبجدية 26 حرفاً، فتطبيق ROT13 مرتين يعيد النص الأصلي.', 'استخدم مختبر التشفير ← قيصر بإزاحة 13. والتشفير وفكّه يعطيان النتيجة نفسها هنا.', 'تتغير الحروف فقط، أما الأرقام والرموز فتبقى كما هي.']
      },
      hash: 'f4a8622c6572814240a6f42c79bfa1b994e88187abec80765a49dd80ec3c0862'
    },
    {
      id: 'hex', level: 1, points: 75, icon: 'bi-hash',
      cat: { en: 'Encoding', ar: 'ترميز' },
      title: { en: 'Hex Dump', ar: 'تفريغ Hex' },
      skill: { en: 'Reading bytes in hex', ar: 'قراءة البايتات بصيغة Hex' },
      learn: 'ctf.html#encodings',
      task: { en: 'A packet capture contained these bytes:', ar: 'احتوى ملف التقاط حزم على هذه البايتات:' },
      data: '4d 48 4b 7b 68 65 78 5f 69 73 5f 62 61 73 65 31 36 7d',
      hint: { en: 'Each pair is one byte written in base 16. Use Crypto Lab → Hex → Decode.', ar: 'كل زوج هو بايت واحد مكتوب بالنظام الست عشري. استخدم مختبر التشفير ← Hex ← فك الترميز.' },
      solve: {
        en: ['The data is pairs made of 0–9 and a–f: hexadecimal, one byte per pair.', '4d is 77, the letter M in ASCII, so the text starts with M.', 'Crypto Lab → Hex → Decode turns all the pairs into text at once.', 'Analysts read hex every day in Wireshark and forensic tools.'],
        ar: ['البيانات أزواج من 0–9 و a–f: نظام ست عشري، وكل زوج بايت واحد.', '4d تساوي 77، وهو الحرف M في ASCII، فالنص يبدأ بـ M.', 'مختبر التشفير ← Hex ← فك الترميز يحوّل كل الأزواج إلى نص دفعة واحدة.', 'يقرأ المحللون Hex يومياً في Wireshark وأدوات التحقيق الجنائي.']
      },
      hash: '94252e858132428a5871130b6671fdf98d7abdbfeb13c4b6eceddf82fe31be06'
    },
    {
      id: 'port', level: 1, points: 75, icon: 'bi-door-open',
      cat: { en: 'Networking', ar: 'شبكات' },
      title: { en: 'Secure Door', ar: 'الباب الآمن' },
      skill: { en: 'Common ports', ar: 'المنافذ الشائعة' },
      learn: 'network-lab.html#transport',
      task: { en: 'Which TCP port does HTTPS use by default? Submit it as MHK{number}.', ar: 'ما منفذ TCP الافتراضي لبروتوكول HTTPS؟ أرسله بالشكل MHK{الرقم}.' },
      hint: { en: 'Look at the Network Lab, under Ports, or run "cat ports.txt" in the Terminal Simulator.', ar: 'انظر في مختبر الشبكات تحت المنافذ، أو نفّذ الأمر "cat ports.txt" في محاكي الطرفية.' },
      solve: {
        en: ['HTTPS is HTTP inside TLS encryption, and it has its own well-known port.', 'Plain HTTP uses port 80; HTTPS uses a different standard number.', 'The ports table in the Network Lab, or "cat ports.txt" in the Terminal Simulator, lists it.', 'Submit only the number, inside MHK{...}.'],
        ar: ['HTTPS هو HTTP داخل تشفير TLS، وله منفذ معروف خاص به.', 'يستخدم HTTP العادي المنفذ 80، أما HTTPS فيستخدم رقماً قياسياً آخر.', 'تجده في جدول المنافذ في مختبر الشبكات، أو بالأمر "cat ports.txt" في محاكي الطرفية.', 'أرسل الرقم فقط داخل MHK{...}.']
      },
      hash: 'f1110ad0ff98e2846bbea6638e0dbb8b38286b1e7ac605f17c4786332d245bf5'
    },
    {
      id: 'magic', level: 1, points: 75, icon: 'bi-image',
      cat: { en: 'Forensics', ar: 'تحقيق جنائي' },
      title: { en: 'Wrong Extension', ar: 'امتداد مخادع' },
      skill: { en: 'File signatures (magic bytes)', ar: 'تواقيع الملفات (Magic bytes)' },
      learn: 'ctf.html#forensics',
      task: { en: 'report.pdf will not open in a PDF reader. These are its first 16 bytes. What kind of file is it really? Submit its usual extension in lower case, as MHK{ext}.', ar: 'الملف report.pdf لا يفتح في قارئ PDF، وهذه أول 16 بايت منه. ما نوعه الحقيقي؟ أرسل امتداده المعتاد بحروف صغيرة، بالشكل MHK{ext}.' },
      data: 'report.pdf\n89 50 4E 47 0D 0A 1A 0A 00 00 00 0D 49 48 44 52',
      hint: { en: 'Every file type starts with its own "magic bytes". Decode the bytes after 89 with Crypto Lab → Hex, then check the table in section 07.', ar: 'كل نوع ملف يبدأ بـ "بايتات سحرية" خاصة به. فك البايتات بعد 89 بمختبر التشفير ← Hex، ثم راجع الجدول في القسم 07.' },
      solve: {
        en: ['Ignore the name. The extension is only part of the name; the content decides the real type.', 'The bytes after 89 are 50 4E 47, which are the letters P, N and G.', '89 50 4E 47 0D 0A 1A 0A is the 8-byte signature of a PNG image, and IHDR is its first block.', 'Rename the file with the right extension and it opens as a picture. On Linux, the file command does this check for you.'],
        ar: ['تجاهل الاسم. فالامتداد مجرد جزء من الاسم، والمحتوى هو الذي يحدد النوع الحقيقي.', 'البايتات بعد 89 هي 50 4E 47، وهي الحروف P و N و G.', '89 50 4E 47 0D 0A 1A 0A هو توقيع صورة PNG المكوّن من 8 بايتات، و IHDR أول كتلة فيها.', 'أعد تسمية الملف بالامتداد الصحيح فيفتح كصورة. وفي لينكس يقوم الأمر file بهذا الفحص عنك.']
      },
      hash: '29d0cff0485ee27187ac9ae50b74285faa753c6706aed00cf9b5dd9b18d401bd'
    },

    /* ---------------- Level 2: intermediate ---------------- */
    {
      id: 'caesar', level: 2, points: 100, icon: 'bi-arrow-repeat',
      cat: { en: 'Cryptography', ar: 'تشفير' },
      title: { en: 'Caesar\'s Secret', ar: 'سر قيصر' },
      skill: { en: 'Shift ciphers and known plaintext', ar: 'شيفرات الإزاحة والنص المعروف' },
      learn: 'ctf.html#crypto',
      task: { en: 'This message was encrypted the way Julius Caesar did it:', ar: 'شُفّرت هذه الرسالة بطريقة يوليوس قيصر:' },
      data: 'PKN{fdhvdu_vkliw_wkuhh}',
      hint: { en: 'Caesar shifted every letter by 3. Use Crypto Lab → Caesar → Decrypt with shift 3, or read the brute-force table.', ar: 'كان قيصر يزيح كل حرف بمقدار 3. استخدم مختبر التشفير ← قيصر ← فك التشفير بإزاحة 3، أو اقرأ جدول الكسر.' },
      solve: {
        en: ['The flag must start with MHK, and the text starts with PKN.', 'P is 3 letters after M, K is 3 after H and N is 3 after K, so the shift is 3.', 'Crypto Lab → Caesar → Decrypt with shift 3 gives the whole flag.', 'Knowing part of the plaintext revealed the key. This is called a known-plaintext attack.'],
        ar: ['يجب أن يبدأ العلم بـ MHK، والنص يبدأ بـ PKN.', 'الحرف P يأتي بعد M بثلاثة، و K بعد H بثلاثة، و N بعد K بثلاثة، فالإزاحة 3.', 'مختبر التشفير ← قيصر ← فك التشفير بإزاحة 3 يعطي العلم كاملاً.', 'معرفة جزء من النص الأصلي كشفت المفتاح، وهذا يسمّى هجوم النص المعروف.']
      },
      hash: 'f48caea71b557c5fd1e8324059bedbb5b6edbeadd1c4d7d0dee0429607def52f'
    },
    {
      id: 'source', level: 2, points: 100, icon: 'bi-code-slash',
      cat: { en: 'Web', ar: 'ويب' },
      title: { en: 'Hidden in the Source', ar: 'مخفي في الكود' },
      skill: { en: 'Reading what the browser receives', ar: 'قراءة ما يستلمه المتصفح' },
      learn: 'ctf.html#web',
      task: { en: 'A developer left a note inside this page\'s HTML, right next to the CTF section. Find it.', ar: 'ترك مطوّر ملاحظة داخل كود HTML لهذه الصفحة بجانب قسم CTF مباشرة. جدها.' },
      hint: { en: 'Press Ctrl+U to view the page source (or F12 → Elements) and search for "CTF". Look for an HTML comment.', ar: 'اضغط Ctrl+U لعرض كود الصفحة (أو F12 ← Elements) وابحث عن "CTF". ابحث عن تعليق HTML.' },
      solve: {
        en: ['Everything a page shows comes from HTML that the browser downloads, and you can read all of it.', 'Press Ctrl+U to view the source, or open F12 → Elements.', 'Search for "CTF" and look for a comment between <!-- and -->.', 'Developers must never leave secrets in comments: every visitor receives them.'],
        ar: ['كل ما تعرضه الصفحة يأتي من كود HTML ينزّله المتصفح، ويمكنك قراءته كله.', 'اضغط Ctrl+U لعرض الكود، أو افتح F12 ← Elements.', 'ابحث عن "CTF" وعن تعليق بين <!-- و -->.', 'على المطوّرين ألا يتركوا أسراراً في التعليقات أبداً، فكل زائر يستلمها.']
      },
      hash: 'b8cac3fe50e5a6fea4d202891a9ea2eceaa5e654d378bdd6f00b6b97646c2175'
    },
    {
      id: 'url', level: 2, points: 100, icon: 'bi-link-45deg',
      cat: { en: 'Web', ar: 'ويب' },
      title: { en: 'Percent Signs', ar: 'علامات النسبة' },
      skill: { en: 'URL encoding', ar: 'ترميز الروابط' },
      learn: 'ctf.html#web',
      task: { en: 'This search appeared in a web server log. What was really searched for?', ar: 'ظهر هذا البحث في سجل خادم ويب. عن ماذا بحث فعلاً؟' },
      data: 'https://shop.example/search?q=%4D%48%4B%7B%70%65%72%63%65%6E%74%5F%73%69%67%6E%73%5F%61%72%65%5F%68%65%78%7D',
      hint: { en: 'URL encoding writes a byte as % followed by two hex digits: %41 is "A". Paste the part after q= into Crypto Lab → Hex → Decode, which ignores the % signs.', ar: 'ترميز الروابط يكتب البايت كعلامة % يليها رقمان ست عشريان: %41 تعني "A". الصق ما بعد q= في مختبر التشفير ← Hex ← فك الترميز، فهو يتجاهل علامات %.' },
      solve: {
        en: ['Everything after q= is the search text, written as %XX codes.', 'URL (percent) encoding writes each byte as % plus two hex digits, so %4D is 0x4D, the letter M.', 'Paste the part after q= into Crypto Lab → Hex → Decode, or run decodeURIComponent() on it in the browser console.', 'Attackers encode their input like this to slip past simple filters, so analysts decode logs before reading them.'],
        ar: ['كل ما بعد q= هو نص البحث، مكتوباً برموز %XX.', 'ترميز الروابط (Percent encoding) يكتب كل بايت كعلامة % ورقمين ست عشريين، فـ %4D تعني 0x4D وهو الحرف M.', 'الصق ما بعد q= في مختبر التشفير ← Hex ← فك الترميز، أو نفّذ عليه decodeURIComponent() في طرفية المتصفح.', 'يرمّز المهاجمون مدخلاتهم بهذه الطريقة لتجاوز المرشحات البسيطة، لذا يفك المحللون ترميز السجلات قبل قراءتها.']
      },
      hash: '18bd518df8132ce313b8e39a7fb955b494fdb15b5bf5958313c6ffd6a80d4a48'
    },
    {
      id: 'subnet', level: 2, points: 100, icon: 'bi-diagram-3',
      cat: { en: 'Networking', ar: 'شبكات' },
      title: { en: 'Edge of the Subnet', ar: 'حافة الشبكة الفرعية' },
      skill: { en: 'Subnetting', ar: 'تقسيم الشبكات الفرعية' },
      learn: 'network-lab.html#subnet',
      task: { en: 'A device has the address 192.168.10.37/28. What is the broadcast address of its subnet? Submit it as MHK{address}.', ar: 'جهاز عنوانه 192.168.10.37/28. ما عنوان البث (Broadcast) لشبكته الفرعية؟ أرسله بالشكل MHK{العنوان}.' },
      hint: { en: 'A /28 leaves 4 host bits, so every subnet has 16 addresses: .0, .16, .32 … Find the block that contains .37. The Network Lab has a subnet analyzer.', ar: 'البادئة /28 تترك 4 بتات للأجهزة، فكل شبكة فرعية فيها 16 عنواناً: .0 و .16 و .32 … ابحث عن الكتلة التي تحتوي .37. وفي مختبر الشبكات محلل للشبكات الفرعية.' },
      solve: {
        en: ['A /28 prefix keeps 28 bits for the network, which leaves 32 − 28 = 4 bits for hosts.', '4 host bits give 2⁴ = 16 addresses per subnet, so the subnets start at .0, .16, .32, .48 and so on.', '.37 falls in the block that starts at .32, so 192.168.10.32 is the network address.', 'The broadcast address is the last one in the block: the network address plus 15.'],
        ar: ['البادئة /28 تحجز 28 بتاً للشبكة، فيبقى 32 − 28 = 4 بتات للأجهزة.', '4 بتات تعطي 2⁴ = 16 عنواناً لكل شبكة فرعية، فالشبكات تبدأ عند .0 و .16 و .32 و .48 وهكذا.', '.37 تقع في الكتلة التي تبدأ عند .32، فعنوان الشبكة 192.168.10.32.', 'عنوان البث هو آخر عنوان في الكتلة: عنوان الشبكة زائد 15.']
      },
      hash: 'b89b64479089c3e40283f830963dcbea7c5bddcdec006306f8dddaf8ad07b01d'
    },
    {
      id: 'log', level: 2, points: 150, icon: 'bi-journal-code',
      cat: { en: 'Blue Team', ar: 'الفريق الأزرق' },
      title: { en: 'Log Detective', ar: 'محقق السجلات' },
      skill: { en: 'Reading login logs', ar: 'قراءة سجلات الدخول' },
      learn: 'soc.html#logs',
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
      solve: {
        en: ['Group the lines by source address and by result: Failed or Accepted.', 'One address fails against admin four times in four seconds. That is too fast for a person, so it is an automated brute-force attack.', 'Two seconds later the same address is Accepted as admin: the attack worked.', 'In a real SOC this is an incident: block the address, reset the password, turn on MFA and check what the attacker did next.'],
        ar: ['جمّع الأسطر حسب العنوان المصدر وحسب النتيجة: Failed أو Accepted.', 'عنوان واحد يفشل مع حساب admin أربع مرات في أربع ثوانٍ، وهذا أسرع من أي إنسان، فهو هجوم تخمين آلي.', 'بعد ثانيتين يُقبل العنوان نفسه كمستخدم admin، أي أن الهجوم نجح.', 'في مركز SOC حقيقي هذا حادث أمني: احظر العنوان، وأعد تعيين كلمة المرور، وفعّل المصادقة متعددة العوامل، وافحص ما فعله المهاجم بعدها.']
      },
      hash: '3ec1da440558ecf707b61b5cf876b42864ec61e650ed5b4a971aece3516dbd22'
    },
    {
      id: 'exif', level: 2, points: 150, icon: 'bi-geo-alt',
      cat: { en: 'OSINT', ar: 'استخبارات مفتوحة المصدر' },
      title: { en: 'Where Was It Taken?', ar: 'أين التُقطت الصورة؟' },
      skill: { en: 'Photo metadata (EXIF)', ar: 'بيانات الصور الوصفية (EXIF)' },
      learn: 'ctf.html#advanced',
      task: { en: 'Someone posted a photo with the caption "guess where I am". The file still has its metadata. In which city was it taken? Submit the English name in lower case, as MHK{city}.', ar: 'نشر شخص صورة وكتب معها "احزر أين أنا". وما زال الملف يحمل بياناته الوصفية. في أي مدينة التُقطت؟ أرسل اسمها الإنجليزي بحروف صغيرة، بالشكل MHK{city}.' },
      data: [
        'File name     : IMG_2048.jpg',
        'Date taken    : 2026:03:21 18:42:07',
        'Camera        : (model removed)',
        'GPS latitude  : 33° 18\' 46.1" N',
        'GPS longitude : 44° 21\' 41.4" E',
        'GPS altitude  : 38 m'
      ].join('\n'),
      hint: { en: 'Convert degrees, minutes and seconds to decimal (33 + 18/60 + 46.1/3600), or type the coordinates into any map.', ar: 'حوّل الدرجات والدقائق والثواني إلى رقم عشري (33 + 18/60 + 46.1/3600)، أو اكتب الإحداثيات في أي خريطة.' },
      solve: {
        en: ['Phones save EXIF metadata inside each photo: the camera, the time and often the exact GPS position.', '33° 18\' 46.1" N, 44° 21\' 41.4" E is about 33.3128, 44.3615 in decimal degrees.', 'Typing those numbers into any map shows the city straight away.', 'Privacy lesson: remove location data before you share a photo. Some apps and sites strip it for you, but not all of them do.'],
        ar: ['تحفظ الهواتف بيانات EXIF داخل كل صورة: نوع الكاميرا والوقت، وغالباً الموقع الدقيق بالـ GPS.', '33° 18\' 46.1" N و 44° 21\' 41.4" E تساوي تقريباً 33.3128 و 44.3615 بالدرجات العشرية.', 'كتابة هذين الرقمين في أي خريطة تُظهر المدينة فوراً.', 'درس الخصوصية: احذف بيانات الموقع قبل مشاركة أي صورة. بعض التطبيقات والمواقع تحذفها عنك، لكن ليس كلها.']
      },
      hash: '695cfd5411249c591108c10182a0ec459e03be0a15643c9dbeb50c2f699ac555'
    },

    /* ---------------- Level 3: advanced ---------------- */
    {
      id: 'jwt', level: 3, points: 200, icon: 'bi-person-badge',
      cat: { en: 'Web', ar: 'ويب' },
      title: { en: 'Token Inspector', ar: 'فاحص الرموز' },
      skill: { en: 'Reading a JSON Web Token', ar: 'قراءة رمز JWT' },
      learn: 'ctf.html#encodings',
      task: { en: 'After you log in, a web app saves this token in the browser. The developer believes it is encrypted. Is it?', ar: 'بعد تسجيل الدخول يحفظ تطبيق ويب هذا الرمز في المتصفح، ويعتقد المطوّر أنه مشفّر. فهل هو كذلك؟' },
      data: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdHVkZW50NDIiLCJyb2xlIjoidXNlciIsIm5vdGUiOiJNSEt7and0X3BheWxvYWRzX2FyZV9wdWJsaWN9IiwiaWF0IjoxNzk2ODg5NjAwfQ.LNKapz048diAh8CEsT0y7AJj-v82aJldQ-FnE7iZBBc',
      hint: { en: 'A JSON Web Token (JWT) is three Base64url parts separated by dots: header, payload and signature. Decode the middle one.', ar: 'رمز JWT ثلاثة أجزاء بترميز Base64url تفصلها نقاط: الترويسة والحمولة والتوقيع. فك ترميز الجزء الأوسط.' },
      solve: {
        en: ['Split the token at the two dots into header, payload and signature.', 'The first two parts start with eyJ, which is Base64 for {" : the start of a JSON object.', 'Paste the middle part into Crypto Lab → Base64 → Decode and read the "note" field.', 'A JWT is signed, not encrypted. Anyone can read it; the signature only stops people from changing it. Never put secrets in a JWT payload.'],
        ar: ['قسّم الرمز عند النقطتين إلى ترويسة وحمولة وتوقيع.', 'الجزءان الأولان يبدآن بـ eyJ، وهي ترميز Base64 لـ {" أي بداية كائن JSON.', 'الصق الجزء الأوسط في مختبر التشفير ← Base64 ← فك الترميز واقرأ الحقل "note".', 'رمز JWT موقّع وليس مشفّراً: يستطيع أي شخص قراءته، والتوقيع يمنع تعديله فقط. لا تضع أسراراً في حمولة JWT أبداً.']
      },
      hash: '282a73f944db11c6a3c7b116e1e1aa705218d33e023642e622e45c23435a87e3'
    },
    {
      id: 'layers', level: 3, points: 200, icon: 'bi-layers',
      cat: { en: 'Encoding', ar: 'ترميز' },
      title: { en: 'Onion', ar: 'البصلة' },
      skill: { en: 'Chaining decoders', ar: 'فك الترميز على مراحل' },
      learn: 'ctf.html#encodings',
      task: { en: 'Someone wrapped a flag in three layers of encoding. Peel them one at a time:', ar: 'غلّف شخص العلم بثلاث طبقات من الترميز. قشّرها واحدة تلو الأخرى:' },
      data: '57 6c 56 59 65 32 4e 79 63 6e 6c 66 59 6d 46 79 58 33 6c 75 62 48 4a 6c 58 32 35 6e 58 32 35 66 5a 33 5a 36 63 6e 30 3d',
      hint: { en: 'After each step ask "what does this look like now?" The order is Hex, then Base64, then a letter shift. All three are in the Crypto Lab.', ar: 'بعد كل خطوة اسأل نفسك: "بماذا يبدو هذا الآن؟" الترتيب: Hex ثم Base64 ثم إزاحة حروف. وكلها في مختبر التشفير.' },
      solve: {
        en: ['Layer 1 is pairs of hex digits. Crypto Lab → Hex → Decode gives text that ends with "=".', 'Layer 2: that text is Base64. Decoding it gives something that looks like ZUX{...}.', 'Layer 3: ZUX is MHK moved by 13 letters, so apply Caesar with shift 13 (ROT13).', 'Malware stacks encodings in the same way. Tools such as CyberChef chain the steps into a reusable "recipe".'],
        ar: ['الطبقة الأولى أزواج من أرقام ست عشرية. مختبر التشفير ← Hex ← فك الترميز يعطي نصاً ينتهي بـ "=".', 'الطبقة الثانية: ذلك النص Base64، وفك ترميزه يعطي شيئاً يشبه ZUX{...}.', 'الطبقة الثالثة: ZUX هي MHK مزاحة 13 حرفاً، فطبّق قيصر بإزاحة 13 (ROT13).', 'البرمجيات الخبيثة تكدّس الترميزات بالطريقة نفسها، وأدوات مثل CyberChef تربط الخطوات في "وصفة" قابلة لإعادة الاستخدام.']
      },
      hash: '702a55cf6a0f78a33e1cf54bfafcd9d380594ab0829012db8d2a916abf54b26f'
    },
    {
      id: 'portscan', level: 3, points: 200, icon: 'bi-radar',
      cat: { en: 'Blue Team', ar: 'الفريق الأزرق' },
      title: { en: 'Scan Report', ar: 'تقرير المسح' },
      skill: { en: 'Spotting a port scan', ar: 'كشف مسح المنافذ' },
      learn: 'ethical-hacking.html#scan',
      task: { en: 'One address scanned this server, and the firewall let it through on exactly one port. Which service normally runs on that port? Submit its short name in lower case, as MHK{service}.', ar: 'عنوان واحد مسح هذا الخادم، وسمح له الجدار الناري بالمرور عبر منفذ واحد فقط. ما الخدمة التي تعمل عادة على ذلك المنفذ؟ أرسل اسمها المختصر بحروف صغيرة، بالشكل MHK{service}.' },
      data: [
        'Dec 02 01:10:00 fw: ALLOW SRC=192.0.2.200   DST=198.51.100.10 DPT=443',
        'Dec 02 01:10:01 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=21',
        'Dec 02 01:10:01 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=22',
        'Dec 02 01:10:01 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=23',
        'Dec 02 01:10:02 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=25',
        'Dec 02 01:10:02 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=110',
        'Dec 02 01:10:02 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=445',
        'Dec 02 01:10:03 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=3306',
        'Dec 02 01:10:03 fw: ALLOW SRC=203.0.113.66  DST=198.51.100.10 DPT=3389',
        'Dec 02 01:10:03 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=5900',
        'Dec 02 01:10:04 fw: DENY  SRC=203.0.113.66  DST=198.51.100.10 DPT=8080'
      ].join('\n'),
      hint: { en: 'Keep only the lines from the address that tries many ports, then find its single ALLOW. The port table in the Ethical Hacking topic (or "cat ports.txt" in the Terminal Simulator) names the service.', ar: 'أبقِ فقط أسطر العنوان الذي يجرّب منافذ كثيرة، ثم ابحث عن سطر ALLOW الوحيد له. جدول المنافذ في موضوع الاختراق الأخلاقي (أو الأمر "cat ports.txt" في محاكي الطرفية) يذكر اسم الخدمة.' },
      solve: {
        en: ['One address tries ten different ports in four seconds. That pattern is a port scan, like the one Nmap runs.', 'Ignore the other address: a single connection to port 443 is normal web traffic.', 'Every line from the scanner is DENY except one ALLOW, so that port is reachable from the internet.', 'That port gives remote control of a Windows desktop and is a favourite way in for ransomware gangs. It should only be reachable through a VPN.'],
        ar: ['عنوان واحد يجرّب عشرة منافذ مختلفة في أربع ثوانٍ، وهذا النمط مسح منافذ مثل الذي ينفّذه Nmap.', 'تجاهل العنوان الآخر: اتصال واحد بالمنفذ 443 حركة ويب طبيعية.', 'كل أسطر الماسح DENY ما عدا سطراً واحداً ALLOW، فذلك المنفذ مكشوف على الإنترنت.', 'ذلك المنفذ يتيح التحكم عن بُعد بسطح مكتب ويندوز، وهو مدخل مفضّل لعصابات الفدية، فيجب ألا يُتاح إلا عبر VPN.']
      },
      hash: '43bc5d36b5c4415ec19368377b94371c74e13a1b15fa38fe654bf7bd3905ab59'
    },
    {
      id: 'hash', level: 3, points: 250, icon: 'bi-fingerprint',
      cat: { en: 'Cryptography', ar: 'تشفير' },
      title: { en: 'Leaked Hash', ar: 'بصمة مسرّبة' },
      skill: { en: 'Dictionary attacks on hashes', ar: 'هجمات القاموس على البصمات' },
      learn: 'security-lab.html#storage',
      task: { en: 'A breached site stored passwords as plain SHA-256 hashes, with no salt. This hash belongs to the admin, and the password is one of the ten words below. Submit it as MHK{password}.', ar: 'موقع مخترق كان يخزّن كلمات المرور كبصمات SHA-256 عادية بلا ملح (Salt). هذه البصمة لحساب المدير، وكلمة مروره إحدى الكلمات العشر أدناه. أرسلها بالشكل MHK{password}.' },
      data: 'admin : a941a4c4fd0c01cddef61b8be963bf4c1e2b0811c037ce3f1835fddf6ef6c223\n\nwordlist: password 123456 qwerty iloveyou dragon sunshine football letmein monkey shadow',
      hint: { en: 'Hash each word with Crypto Lab → SHA-256 and compare it with the leaked hash. That is exactly what a dictionary attack does, only much faster.', ar: 'احسب بصمة كل كلمة بمختبر التشفير ← SHA-256 وقارنها بالبصمة المسرّبة. وهذا بالضبط ما يفعله هجوم القاموس، لكن بسرعة أكبر بكثير.' },
      solve: {
        en: ['A hash cannot be turned back into the password, but the same input always gives the same hash.', 'So hash every candidate and compare: Crypto Lab → SHA-256, one word at a time.', 'Exactly one word gives the leaked hash. Real tools such as hashcat test billions of guesses per second this way.', 'Defence: store passwords with a unique salt and a slow algorithm such as Argon2id or bcrypt, so this attack becomes far too slow.'],
        ar: ['لا يمكن إرجاع البصمة إلى كلمة المرور، لكن المدخل نفسه يعطي البصمة نفسها دائماً.', 'لذلك احسب بصمة كل كلمة مرشّحة وقارن: مختبر التشفير ← SHA-256، كلمة بعد كلمة.', 'كلمة واحدة فقط تعطي البصمة المسرّبة. والأدوات الحقيقية مثل hashcat تجرّب بهذه الطريقة مليارات التخمينات في الثانية.', 'الحماية: خزّن كلمات المرور بملح فريد وخوارزمية بطيئة مثل Argon2id أو bcrypt، فيصبح هذا الهجوم بطيئاً جداً.']
      },
      hash: 'e72129398a03cc30fbb0136bd9955c1e30baf401ad2a64b5b80bcdcd3bab7e26'
    },
    {
      id: 'xor', level: 3, points: 250, icon: 'bi-intersect',
      cat: { en: 'Cryptography', ar: 'تشفير' },
      title: { en: 'Single-Byte XOR', ar: 'XOR ببايت واحد' },
      skill: { en: 'XOR and known plaintext', ar: 'XOR والنص المعروف' },
      learn: 'ctf.html#crypto',
      task: { en: 'Malware hid its settings by XOR-ing every byte with the same secret key byte. Recover the flag:', ar: 'أخفى برنامج خبيث إعداداته بعملية XOR لكل بايت مع بايت مفتاح سري واحد. استرجع العلم:' },
      data: '17 12 11 21 22 35 28 05 33 29 05 33 2e 29 05 35 2d 34 05 33 34 2c 3f 28 29 3f 27',
      hint: { en: 'The flag starts with "M" (0x4D). Because (M XOR key) XOR M = key, the first byte reveals the key. Then XOR every byte with it, for example in the browser console.', ar: 'العلم يبدأ بـ "M" (0x4D). ولأن (M XOR المفتاح) XOR M = المفتاح، فالبايت الأول يكشف المفتاح. بعدها طبّق XOR على كل بايت، مثلاً في طرفية المتصفح.' },
      solve: {
        en: ['XOR undoes itself: if c = p XOR k, then p = c XOR k and k = c XOR p.', 'The first plaintext byte must be "M" (0x4D) and the first ciphertext byte is 0x17, so the key is 0x17 XOR 0x4D.', 'XOR every byte with the key in the console: "17 12 ...".split(" ").map(h => String.fromCharCode(parseInt(h, 16) ^ KEY)).join("")', 'A one-byte key has only 256 possible values, so malware analysts break it in seconds.'],
        ar: ['عملية XOR تعكس نفسها: إذا كان c = p XOR k فإن p = c XOR k و k = c XOR p.', 'البايت الأول من النص الأصلي يجب أن يكون "M" (0x4D) والبايت الأول من النص المشفّر 0x17، فالمفتاح هو 0x17 XOR 0x4D.', 'طبّق XOR على كل بايت مع المفتاح في الطرفية: "17 12 ...".split(" ").map(h => String.fromCharCode(parseInt(h, 16) ^ KEY)).join("")', 'المفتاح ذو البايت الواحد له 256 قيمة فقط، لذا يكسره محللو البرمجيات الخبيثة في ثوانٍ.']
      },
      hash: 'f57e9adc1b8b5a14b7df620792adbd3ff1ed48c4bf8c9586bfb09763a6ba3efa'
    },
    {
      id: 'vigenere', level: 3, points: 300, icon: 'bi-key',
      cat: { en: 'Cryptography', ar: 'تشفير' },
      title: { en: 'Vigenère\'s Square', ar: 'مربع فيجنير' },
      skill: { en: 'Breaking a repeating key', ar: 'كسر المفتاح المتكرر' },
      learn: 'ctf.html#crypto',
      task: { en: 'This flag was encrypted with the Vigenère cipher. Only letters change, and the key repeats and skips symbols:', ar: 'شُفّر هذا العلم بشيفرة فيجنير. تتغير الحروف فقط، والمفتاح يتكرر ويتخطى الرموز:' },
      data: 'OFL{zzicoiig_lfiuu_y_msei_pbruqk_lip}',
      hint: { en: 'Known plaintext again: the first three letters must decrypt to MHK, which gives the first three letters of the key. The key is a five-letter word from this site\'s name.', ar: 'النص المعروف مرة أخرى: أول ثلاثة حروف يجب أن تصبح MHK، وهذا يعطيك أول ثلاثة حروف من المفتاح. والمفتاح كلمة من خمسة حروف في اسم هذا الموقع.' },
      solve: {
        en: ['Vigenère is several Caesar shifts taking turns: each key letter gives the shift for one plaintext letter (A = 0, B = 1 …).', 'O − M = 2 (C), F − H = −2 = 24 (Y) and L − K = 1 (B), so the key starts with C, Y, B.', 'The five-letter word in "CYBER SECURITY MHK" that starts with CYB completes the key.', 'Decrypt letter by letter with the repeating key, or use CyberChef → Vigenère Decode. A short, guessable key is what broke this cipher.'],
        ar: ['شيفرة فيجنير عدة إزاحات قيصر تتناوب: كل حرف من المفتاح يحدد إزاحة حرف واحد من النص (A = 0 و B = 1 …).', 'O − M = 2 (C)، و F − H = −2 = 24 (Y)، و L − K = 1 (B)، فالمفتاح يبدأ بـ C و Y و B.', 'الكلمة ذات الحروف الخمسة في "CYBER SECURITY MHK" التي تبدأ بـ CYB تكمل المفتاح.', 'فك التشفير حرفاً حرفاً بالمفتاح المتكرر، أو استخدم CyberChef ← Vigenère Decode. فالمفتاح القصير الذي يسهل تخمينه هو ما كسر هذه الشيفرة.']
      },
      hash: '74e9471f2084713b90b8773864d4a0a0b46d08a436403728cd33ce8fa1bf6251'
    }
  ];

  /* ---------------------------------------------------------
     6. COURSE QUIZZES (10 questions per course, answer = index;
        options are shuffled when the quiz is shown)
     --------------------------------------------------------- */
  const q = (en, ar, optsEn, optsAr, answer, expEn, expAr) => ({ q: { en, ar }, options: { en: optsEn, ar: optsAr }, answer, explain: { en: expEn, ar: expAr } });

  /* The final exam draws random questions from every course bank */
  const FINAL_EXAM = Object.freeze({
    id: 'final',
    icon: 'bi-trophy',
    size: 20,
    title: { en: 'Final exam: all eight courses', ar: 'الاختبار الشامل: الدورات الثماني' }
  });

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
        0, 'Attackers quickly target published vulnerabilities on unpatched systems.', 'يستهدف المهاجمون بسرعة الثغرات المنشورة في الأنظمة غير المحدّثة.'),
      q('Which part of the CIA triad does a DDoS attack mainly affect?', 'أي جزء من مثلث CIA يستهدفه هجوم حجب الخدمة الموزّع (DDoS) أساساً؟',
        ['Availability', 'Confidentiality', 'Integrity', 'Authentication'],
        ['التوفر', 'السرية', 'السلامة', 'المصادقة'],
        0, 'A DDoS stops real users from reaching a service, so it attacks availability.', 'هجوم DDoS يمنع المستخدمين الحقيقيين من الوصول إلى الخدمة، لذلك يستهدف التوفر.'),
      q('Defence in depth means…', 'الدفاع المتعدد الطبقات يعني…',
        ['Using several layers of security controls', 'Buying the most expensive firewall', 'Hiding the network from the internet', 'Encrypting only the most important files'],
        ['استخدام عدة طبقات من الضوابط الأمنية', 'شراء أغلى جدار حماية', 'إخفاء الشبكة عن الإنترنت', 'تشفير أهم الملفات فقط'],
        0, 'If one layer fails, the other layers still protect the system.', 'إذا فشلت طبقة واحدة، تبقى الطبقات الأخرى تحمي النظام.'),
      q('Which one is an administrative security control?', 'أيٌّ مما يلي يُعد ضابطاً أمنياً إدارياً؟',
        ['A security awareness training policy', 'A firewall', 'A door lock', 'Disk encryption'],
        ['سياسة تدريب على التوعية الأمنية', 'جدار حماية', 'قفل باب', 'تشفير القرص'],
        0, 'Administrative controls are policies, procedures and training. Firewalls and encryption are technical, and locks are physical.', 'الضوابط الإدارية هي السياسات والإجراءات والتدريب. أما جدار الحماية والتشفير فضوابط تقنية، والأقفال ضوابط مادية.'),
      q('Risk is best described as…', 'أفضل وصف للخطر هو…',
        ['The likelihood of a threat exploiting a vulnerability, combined with the impact', 'The number of hackers in the world', 'Any bug in a program', 'The price of an antivirus licence'],
        ['احتمال استغلال تهديد لثغرة مع حجم التأثير', 'عدد المخترقين في العالم', 'أي خطأ في برنامج', 'سعر ترخيص مكافح الفيروسات'],
        0, 'Risk combines how likely something is to happen with how much damage it would cause.', 'الخطر يجمع بين احتمال وقوع الشيء وحجم الضرر الذي يسببه.'),
      q('What does the NIST Cybersecurity Framework help organisations do?', 'بماذا يساعد إطار NIST للأمن السيبراني المؤسسات؟',
        ['Organise and improve how they manage cyber risk', 'Encrypt e-mails automatically', 'Replace their firewalls', 'Test competitors\' systems without permission'],
        ['تنظيم إدارة المخاطر السيبرانية وتحسينها', 'تشفير البريد الإلكتروني تلقائياً', 'استبدال جدران الحماية', 'اختبار أنظمة المنافسين دون إذن'],
        0, 'Its functions (Govern, Identify, Protect, Detect, Respond and Recover) give a security programme its structure.', 'وظائفه (الحوكمة، التحديد، الحماية، الكشف، الاستجابة، التعافي) تعطي البرنامج الأمني هيكلاً واضحاً.')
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
        0, 'Private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.', 'النطاقات الخاصة هي 10.0.0.0/8 و 172.16.0.0/12 و 192.168.0.0/16.'),
      q('How many usable host addresses does a /24 network have?', 'كم عنواناً صالحاً للأجهزة في شبكة /24؟',
        ['254', '256', '255', '24'],
        ['254', '256', '255', '24'],
        0, 'A /24 has 2^8 = 256 addresses. The network and broadcast addresses cannot be given to hosts.', 'شبكة /24 فيها 2^8 = 256 عنواناً، ولا يمكن إعطاء عنوان الشبكة وعنوان البث للأجهزة.'),
      q('Which protocol finds the MAC address of an IP on the local network?', 'أي بروتوكول يجد عنوان MAC لعنوان IP داخل الشبكة المحلية؟',
        ['ARP', 'DNS', 'DHCP', 'ICMP'],
        ['ARP', 'DNS', 'DHCP', 'ICMP'],
        0, 'ARP asks the local network "who has this IP?" and the owner replies with its MAC address.', 'بروتوكول ARP يسأل الشبكة المحلية "من يملك هذا العنوان؟" فيرد صاحبه بعنوان MAC الخاص به.'),
      q('What does DHCP do?', 'ماذا يفعل بروتوكول DHCP؟',
        ['Gives devices an IP address and network settings automatically', 'Turns domain names into IP addresses', 'Encrypts web traffic', 'Blocks network attacks'],
        ['يعطي الأجهزة عنوان IP وإعدادات الشبكة تلقائياً', 'يحوّل أسماء النطاقات إلى عناوين IP', 'يشفّر حركة الويب', 'يمنع هجمات الشبكة'],
        0, 'Without DHCP, every device would need its IP, gateway and DNS server set by hand.', 'بدون DHCP يجب إعداد عنوان IP والبوابة وخادم DNS لكل جهاز يدوياً.'),
      q('What does a VLAN do?', 'ماذا تفعل الشبكة المحلية الافتراضية (VLAN)؟',
        ['Splits one switch into separate logical networks', 'Makes Wi-Fi faster', 'Encrypts all traffic on the LAN', 'Connects the LAN to the internet'],
        ['تقسّم المبدّل الواحد إلى شبكات منطقية منفصلة', 'تجعل الواي فاي أسرع', 'تشفّر كل الحركة في الشبكة المحلية', 'تربط الشبكة المحلية بالإنترنت'],
        0, 'VLANs separate groups such as staff, guests and servers, which limits how far an attacker can move.', 'الشبكات الافتراضية تفصل المجموعات مثل الموظفين والضيوف والخوادم، وهذا يحدّ من تنقّل المهاجم.'),
      q('Which Wi-Fi security option is recommended today?', 'أي خيار لحماية الواي فاي يُنصح به اليوم؟',
        ['WPA3 (or WPA2 with a strong passphrase)', 'WEP', 'An open network with a hidden name', 'MAC filtering only'],
        ['WPA3 (أو WPA2 مع عبارة مرور قوية)', 'WEP', 'شبكة مفتوحة باسم مخفي', 'فلترة عناوين MAC فقط'],
        0, 'WEP is broken, and hiding the name or filtering MACs is easy to bypass.', 'بروتوكول WEP مكسور، وإخفاء اسم الشبكة أو فلترة عناوين MAC يسهل تجاوزهما.')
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
        0, 'pwd means "print working directory".', 'الأمر pwd يعني "اطبع مجلد العمل الحالي".'),
      q('Which command shows the running processes?', 'أي أمر يعرض العمليات قيد التشغيل؟',
        ['ps aux', 'ls -la', 'cd /proc', 'chmod +x'],
        ['ps aux', 'ls -la', 'cd /proc', 'chmod +x'],
        0, 'ps aux lists every process with its user, CPU and memory use. top shows the same live.', 'الأمر ps aux يعرض كل العمليات مع المستخدم واستهلاك المعالج والذاكرة، والأمر top يعرضها مباشرة.'),
      q('What does sudo do?', 'ماذا يفعل الأمر sudo؟',
        ['Runs a command with another user\'s privileges, usually root', 'Deletes a user account', 'Shows disk usage', 'Changes the keyboard layout'],
        ['ينفّذ أمراً بصلاحيات مستخدم آخر، غالباً root', 'يحذف حساب مستخدم', 'يعرض استخدام القرص', 'يغيّر لغة لوحة المفاتيح'],
        0, 'sudo gives temporary admin rights and records each use in the logs.', 'الأمر sudo يمنح صلاحيات إدارية مؤقتة ويسجل كل استخدام له في السجلات.'),
      q('Where are most system logs kept on Linux?', 'أين تُحفظ معظم سجلات النظام في لينكس؟',
        ['/var/log', '/etc/passwd', '/home', '/bin'],
        ['/var/log', '/etc/passwd', '/home', '/bin'],
        0, 'Files such as /var/log/auth.log record logins and sudo use, which makes them key evidence.', 'ملفات مثل ‎/var/log/auth.log تسجل عمليات الدخول واستخدام sudo، لذلك هي أدلة مهمة.'),
      q('In the permissions -rwxr-x---, what can the group do?', 'في الصلاحيات ‎-rwxr-x---‎ ماذا تستطيع المجموعة أن تفعل؟',
        ['Read and execute', 'Read, write and execute', 'Nothing', 'Write only'],
        ['القراءة والتنفيذ', 'القراءة والكتابة والتنفيذ', 'لا شيء', 'الكتابة فقط'],
        0, 'The three groups of letters are owner (rwx), group (r-x) and others (---).', 'المجموعات الثلاث من الحروف هي: المالك (rwx) ثم المجموعة (r-x) ثم الآخرون (---).'),
      q('Which command installs a package on Debian or Ubuntu?', 'أي أمر يثبّت حزمة في دبيان أو أوبونتو؟',
        ['sudo apt install nmap', 'sudo apt purge nmap', 'man nmap', 'which nmap'],
        ['sudo apt install nmap', 'sudo apt purge nmap', 'man nmap', 'which nmap'],
        0, 'apt installs packages from signed repositories. purge removes them, man shows the manual and which finds a program.', 'الأمر apt يثبّت الحزم من مستودعات موقّعة، وpurge يحذفها، وman يعرض الدليل، وwhich يحدد مكان البرنامج.')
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
        0, 'Unvalidated input is the root of injection attacks.', 'المدخلات غير المتحقق منها هي أصل هجمات الحقن.'),
      q('Which code reads a file and closes it automatically?', 'أي كود يقرأ ملفاً ويغلقه تلقائياً؟',
        ['with open("log.txt") as f:', 'f = open("log.txt")', 'read("log.txt")', 'file.load("log.txt")'],
        ['with open("log.txt") as f:', 'f = open("log.txt")', 'read("log.txt")', 'file.load("log.txt")'],
        0, 'The with statement closes the file even if an error happens while reading.', 'جملة with تغلق الملف حتى لو حدث خطأ أثناء القراءة.'),
      q('Which built-in module works with regular expressions?', 'أي وحدة مدمجة تتعامل مع التعابير النمطية (Regex)؟',
        ['re', 'json', 'csv', 'os'],
        ['re', 'json', 'csv', 'os'],
        0, 're can find patterns such as IP addresses or failed logins in log files.', 'الوحدة re تستطيع إيجاد أنماط مثل عناوين IP أو محاولات الدخول الفاشلة في ملفات السجلات.'),
      q('Why should you never pass user input to eval()?', 'لماذا يجب ألا تمرر مدخلات المستخدم إلى eval() أبداً؟',
        ['It runs the input as Python code', 'It is too slow', 'It only works with numbers', 'It cannot print text'],
        ['لأنها تنفّذ المدخلات ككود بايثون', 'لأنها بطيئة جداً', 'لأنها تعمل مع الأرقام فقط', 'لأنها لا تطبع النصوص'],
        0, 'An attacker could send code that deletes files or opens a shell. Parse the data instead, for example with json.loads().', 'قد يرسل المهاجم كوداً يحذف الملفات أو يفتح طرفية. حلّل البيانات بدلاً من ذلك، مثلاً باستخدام json.loads().'),
      q('Where should a script get its API key from?', 'من أين يجب أن يأخذ السكربت مفتاح الواجهة البرمجية (API key)؟',
        ['An environment variable or a secrets manager', 'Hard-coded in the script', 'A comment at the top of the file', 'A public GitHub repository'],
        ['من متغير بيئة أو مدير أسرار', 'مكتوباً مباشرة داخل السكربت', 'من تعليق في أعلى الملف', 'من مستودع عام على GitHub'],
        0, 'Keys written in code leak easily through backups, screenshots and public repositories.', 'المفاتيح المكتوبة داخل الكود تتسرب بسهولة عبر النسخ الاحتياطية ولقطات الشاشة والمستودعات العامة.'),
      q('What does json.loads() do?', 'ماذا تفعل الدالة json.loads()؟',
        ['Turns a JSON string into Python objects', 'Downloads JSON from the web', 'Encrypts JSON data', 'Saves JSON to a file'],
        ['تحوّل نص JSON إلى كائنات بايثون', 'تنزّل JSON من الإنترنت', 'تشفّر بيانات JSON', 'تحفظ JSON في ملف'],
        0, 'json.loads() parses text safely. json.dumps() does the opposite.', 'الدالة json.loads() تحلّل النص بأمان، والدالة json.dumps() تفعل العكس.')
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
      q('Which risk is #1 in the OWASP Top 10:2025?', 'أي خطر يحتل المرتبة 1 في قائمة OWASP Top 10:2025؟',
        ['Broken Access Control', 'Injection', 'Server-Side Request Forgery', 'Security Logging Failures'],
        ['خلل التحكم في الوصول', 'الحقن', 'تزوير الطلبات من جهة الخادم', 'إخفاقات التسجيل الأمني'],
        0, 'Broken Access Control has been #1 since 2021, and in 2025 it also covers SSRF.', 'يحتل خلل التحكم في الوصول المرتبة 1 منذ 2021، وفي 2025 صار يشمل SSRF أيضاً.'),
      q('What is a Content-Security-Policy (CSP) used for?', 'لماذا تُستخدم سياسة أمان المحتوى (CSP)؟',
        ['Controlling which scripts and resources a page may load', 'Compressing pages', 'Storing sessions', 'Speeding up DNS'],
        ['التحكم بالسكربتات والموارد التي يمكن للصفحة تحميلها', 'ضغط الصفحات', 'تخزين الجلسات', 'تسريع DNS'],
        0, 'This website itself uses a CSP that allows only its own files.', 'هذا الموقع نفسه يستخدم CSP تسمح بملفاته فقط.'),
      q('Which HTTP status code means "Forbidden"?', 'أي رمز حالة HTTP يعني "ممنوع" (Forbidden)؟',
        ['403', '200', '404', '500'],
        ['403', '200', '404', '500'],
        0, '200 is OK, 404 is Not Found and 500 is a server error.', 'الرمز 200 يعني نجاح، و404 غير موجود، و500 خطأ في الخادم.'),
      q('What does the HSTS header do?', 'ماذا تفعل ترويسة HSTS؟',
        ['Makes the browser always use HTTPS for the site', 'Hides the server version', 'Blocks all cookies', 'Compresses responses'],
        ['تجعل المتصفح يستخدم HTTPS دائماً مع الموقع', 'تخفي إصدار الخادم', 'تمنع كل الكوكيز', 'تضغط الردود'],
        0, 'HSTS stops downgrade attacks that try to push a user back to plain HTTP.', 'ترويسة HSTS تمنع هجمات خفض الحماية التي تحاول إرجاع المستخدم إلى HTTP غير المشفّر.'),
      q('What is CSRF?', 'ما هو هجوم CSRF؟',
        ['Tricking a signed-in user\'s browser into sending an unwanted request', 'Stealing the whole database', 'Overloading the server with traffic', 'Guessing passwords'],
        ['خداع متصفح مستخدم مسجّل الدخول لإرسال طلب غير مرغوب فيه', 'سرقة قاعدة البيانات كاملة', 'إغراق الخادم بالحركة', 'تخمين كلمات المرور'],
        0, 'Anti-CSRF tokens and SameSite cookies are the usual defences.', 'رموز الحماية من CSRF وخاصية SameSite للكوكيز هي الدفاعات المعتادة.'),
      q('An IDOR flaw lets a user…', 'ثغرة IDOR تسمح للمستخدم بأن…',
        ['Reach another user\'s data by changing an ID in a request', 'Run scripts in the page', 'Crash the server', 'Read the source code'],
        ['يصل إلى بيانات مستخدم آخر بتغيير رقم المعرّف في الطلب', 'يشغّل سكربتات في الصفحة', 'يوقف الخادم', 'يقرأ الكود المصدري'],
        0, 'The server must check that the signed-in user owns every object they ask for.', 'يجب أن يتحقق الخادم من أن المستخدم يملك كل عنصر يطلبه.'),
      q('Which HTTP method is meant to read data without changing it?', 'أي طريقة HTTP مخصصة لقراءة البيانات دون تغييرها؟',
        ['GET', 'POST', 'DELETE', 'PUT'],
        ['GET', 'POST', 'DELETE', 'PUT'],
        0, 'Actions that change data should use POST, PUT or DELETE and be protected against CSRF.', 'الإجراءات التي تغيّر البيانات يجب أن تستخدم POST أو PUT أو DELETE مع حماية من CSRF.')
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
        0, 'A purple team combines both to improve defences together.', 'الفريق البنفسجي يجمع الاثنين لتحسين الدفاعات معاً.'),
      q('What is the main purpose of a penetration test report?', 'ما الهدف الأساسي من تقرير اختبار الاختراق؟',
        ['To explain the findings, their risk and how to fix them', 'To show off the tester\'s skills', 'To list every tool that was used', 'To hide the evidence'],
        ['شرح النتائج وخطورتها وطريقة إصلاحها', 'استعراض مهارات المختبِر', 'سرد كل الأدوات المستخدمة', 'إخفاء الأدلة'],
        0, 'The report is what the client pays for: clear findings ranked by risk, with fixes.', 'التقرير هو ما يدفع العميل مقابله: نتائج واضحة مرتبة حسب الخطورة مع طرق الإصلاح.'),
      q('Which CVSS score range is rated Critical?', 'أي نطاق في مقياس CVSS يُصنَّف حرجاً (Critical)؟',
        ['9.0 – 10.0', '7.0 – 8.9', '4.0 – 6.9', '0.1 – 3.9'],
        ['9.0 – 10.0', '7.0 – 8.9', '4.0 – 6.9', '0.1 – 3.9'],
        0, 'CVSS ratings: Low 0.1–3.9, Medium 4.0–6.9, High 7.0–8.9 and Critical 9.0–10.0.', 'تصنيفات CVSS: منخفض 0.1–3.9، متوسط 4.0–6.9، مرتفع 7.0–8.9، حرج 9.0–10.0.'),
      q('Passive reconnaissance means…', 'الاستطلاع السلبي يعني…',
        ['Collecting information without touching the target\'s systems', 'Scanning every port of the target', 'Sending phishing e-mails', 'Exploiting a server'],
        ['جمع المعلومات دون التعامل المباشر مع أنظمة الهدف', 'فحص كل منافذ الهدف', 'إرسال رسائل تصيّد', 'استغلال خادم'],
        0, 'Examples are public records, search engines and DNS data. Active steps such as scanning need permission.', 'من أمثلته السجلات العامة ومحركات البحث وبيانات DNS، أما الخطوات النشطة مثل الفحص فتحتاج إذناً.'),
      q('In a black-box test, the tester…', 'في اختبار الصندوق الأسود، المختبِر…',
        ['Starts with no inside knowledge of the target', 'Has the full source code', 'Only reviews documents', 'Must be an employee'],
        ['يبدأ دون أي معلومات داخلية عن الهدف', 'يملك الكود المصدري كاملاً', 'يراجع المستندات فقط', 'يجب أن يكون موظفاً'],
        0, 'A white-box test gives full information, and a grey-box test gives some.', 'في اختبار الصندوق الأبيض تُعطى المعلومات كاملة، وفي الرمادي يُعطى جزء منها.'),
      q('Where is it safe to practise exploitation?', 'أين يكون التدرب على الاستغلال آمناً؟',
        ['In your own isolated lab or on an authorised training platform', 'On your school or work network', 'On any website, if you mean no harm', 'On a neighbour\'s Wi-Fi'],
        ['في مختبرك المعزول أو على منصة تدريب مصرّح بها', 'على شبكة المدرسة أو العمل', 'على أي موقع ما دامت نيتك سليمة', 'على شبكة واي فاي الجيران'],
        0, 'Good intentions are not permission. Only test systems you own or are allowed to test in writing.', 'النية الحسنة ليست إذناً. اختبر فقط الأنظمة التي تملكها أو لديك إذن مكتوب باختبارها.')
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
        0, 'Timestamps let you rebuild the timeline of an incident.', 'الأوقات تتيح إعادة بناء التسلسل الزمني للحادثة.'),
      q('What is a forensic disk image?', 'ما هي صورة القرص الجنائية؟',
        ['A bit-for-bit copy of a drive', 'A photo of the hard drive', 'A backup of documents only', 'A ZIP file of the desktop'],
        ['نسخة مطابقة بتاً ببت للقرص', 'صورة فوتوغرافية للقرص الصلب', 'نسخة احتياطية للمستندات فقط', 'ملف ZIP لسطح المكتب'],
        0, 'A full image also keeps deleted files and free space, where evidence often hides.', 'الصورة الكاملة تحفظ أيضاً الملفات المحذوفة والمساحة الفارغة، حيث تختبئ الأدلة غالباً.'),
      q('A file called photo.jpg starts with the bytes 50 4B 03 04. What is it really?', 'ملف اسمه photo.jpg يبدأ بالبايتات 50 4B 03 04. ما هو فعلاً؟',
        ['A ZIP archive', 'A JPEG image', 'A PDF document', 'A plain text file'],
        ['أرشيف ZIP', 'صورة JPEG', 'مستند PDF', 'ملف نصي عادي'],
        0, '50 4B ("PK") is the ZIP signature. A real JPEG starts with FF D8 FF.', 'البايتات 50 4B ("PK") هي توقيع ملفات ZIP، أما صورة JPEG الحقيقية فتبدأ بـ FF D8 FF.'),
      q('Why do investigators analyse a copy instead of the original drive?', 'لماذا يحلل المحققون نسخة بدلاً من القرص الأصلي؟',
        ['To keep the original evidence unchanged', 'Because copies are always faster', 'Because the original is encrypted', 'To save storage space'],
        ['للحفاظ على الدليل الأصلي دون تغيير', 'لأن النسخ أسرع دائماً', 'لأن الأصلي مشفّر', 'لتوفير مساحة التخزين'],
        0, 'Matching hashes prove the copy is identical, so the original can stay sealed.', 'تطابق البصمات يثبت أن النسخة مطابقة، فيبقى الأصل محفوظاً ومختوماً.'),
      q('What does a timeline analysis show?', 'ماذا يُظهر تحليل الخط الزمني؟',
        ['The order of events on a system', 'The size of every file', 'The speed of the network', 'The user\'s password'],
        ['ترتيب الأحداث على النظام', 'حجم كل ملف', 'سرعة الشبكة', 'كلمة مرور المستخدم'],
        0, 'Putting file times, logs and browser history in order shows what happened and when.', 'ترتيب أوقات الملفات والسجلات وسجل المتصفح يوضح ما حدث ومتى حدث.'),
      q('What belongs in a forensic report?', 'ماذا يجب أن يتضمن التقرير الجنائي؟',
        ['Facts, methods and findings that someone else can verify', 'Guesses about the attacker\'s personality', 'Only the final conclusion', 'Personal opinions about the people involved'],
        ['حقائق وأساليب ونتائج يستطيع غيرك التحقق منها', 'تخمينات عن شخصية المهاجم', 'الخلاصة النهائية فقط', 'آراء شخصية عن الأشخاص المعنيين'],
        0, 'Another examiner following the same steps should reach the same result.', 'يجب أن يصل أي محقق آخر يتبع الخطوات نفسها إلى النتيجة نفسها.')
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
        0, 'A lower MTTD means attackers have less time inside the network.', 'كلما قل MTTD قل الوقت الذي يقضيه المهاجم داخل الشبكة.'),
      q('Which Windows event ID records a failed logon?', 'أي معرّف حدث في ويندوز يسجّل محاولة دخول فاشلة؟',
        ['4625', '4624', '4688', '1102'],
        ['4625', '4624', '4688', '1102'],
        0, '4624 is a successful logon, 4688 a new process and 1102 means the audit log was cleared.', 'الحدث 4624 دخول ناجح، و4688 إنشاء عملية جديدة، و1102 يعني أن سجل التدقيق مُسح.'),
      q('What does EDR focus on?', 'على ماذا يركّز نظام EDR؟',
        ['Activity on endpoints such as laptops and servers', 'E-mail marketing', 'Website design', 'Only firewall rules'],
        ['النشاط على الأجهزة الطرفية مثل الحواسيب والخوادم', 'التسويق عبر البريد', 'تصميم المواقع', 'قواعد جدار الحماية فقط'],
        0, 'EDR records processes, files and connections on each device and can isolate an infected one.', 'نظام EDR يسجل العمليات والملفات والاتصالات على كل جهاز ويستطيع عزل الجهاز المصاب.'),
      q('What is MITRE ATT&CK?', 'ما هو إطار MITRE ATT&CK؟',
        ['A knowledge base of real attacker tactics and techniques', 'An antivirus program', 'A type of malware', 'A firewall brand'],
        ['قاعدة معرفة لتكتيكات المهاجمين وتقنياتهم الحقيقية', 'برنامج مكافحة فيروسات', 'نوع من البرمجيات الخبيثة', 'علامة تجارية لجدران الحماية'],
        0, 'Analysts map alerts to ATT&CK techniques to see which steps of an attack they can detect.', 'يربط المحللون التنبيهات بتقنيات ATT&CK ليعرفوا أي مراحل الهجوم يستطيعون كشفها.'),
      q('During triage, which alert usually comes first?', 'أثناء الفرز، أي تنبيه يأتي أولاً عادةً؟',
        ['A confirmed malicious sign-in to a domain admin account', 'A blocked port scan from the internet', 'A user who forgot a password', 'An expired certificate on a test site'],
        ['دخول خبيث مؤكد إلى حساب مدير النطاق', 'فحص منافذ من الإنترنت تم منعه', 'مستخدم نسي كلمة المرور', 'شهادة منتهية على موقع تجريبي'],
        0, 'Priority depends on impact and confidence. A compromised admin account can affect every system.', 'الأولوية تعتمد على التأثير ودرجة التأكد، وحساب المدير المخترق قد يؤثر في كل الأنظمة.'),
      q('In incident response, what is containment for?', 'في الاستجابة للحوادث، ما هدف مرحلة الاحتواء؟',
        ['Stopping the incident from spreading', 'Deleting all the logs', 'Announcing it on social media', 'Buying new computers'],
        ['منع الحادثة من الانتشار', 'حذف كل السجلات', 'إعلانها على وسائل التواصل', 'شراء حواسيب جديدة'],
        0, 'Examples are isolating a host or disabling an account, while keeping evidence for the investigation.', 'من أمثلته عزل جهاز أو تعطيل حساب، مع الحفاظ على الأدلة للتحقيق.')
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
    crypto: { en: 'Cryptography', ar: 'تشفير' },
    web: { en: 'Web security', ar: 'أمن الويب' },
    ops: { en: 'SOC & forensics', ar: 'العمليات والتحقيق' },
    tools: { en: 'Tools & CTF', ar: 'أدوات وCTF' }
  };

  /* ref = the topic section that explains the term ('page.html#section'; the page adds en- / ar-) */
  const g = (cat, en, ar, defEn, defAr, ref = null) => ({ cat, en, ar, def: { en: defEn, ar: defAr }, ref });
  const GLOSSARY = [
    /* ---- Basics ---- */
    g('basics', 'CIA Triad', 'مثلث CIA', 'Confidentiality, Integrity and Availability: the three goals of information security.', 'السرية والسلامة والتوفر: الأهداف الثلاثة لأمن المعلومات.', 'fundamentals.html#cia'),
    g('basics', 'Vulnerability', 'ثغرة', 'A weakness in a system that an attacker could exploit.', 'نقطة ضعف في النظام يمكن للمهاجم استغلالها.', 'fundamentals.html#risk'),
    g('basics', 'Threat', 'تهديد', 'Anything that could cause harm, such as an attacker, malware or a natural disaster.', 'أي شيء قد يسبب ضرراً، مثل مهاجم أو برمجية خبيثة أو كارثة طبيعية.', 'fundamentals.html#risk'),
    g('basics', 'Risk', 'خطر', 'The likelihood of a threat exploiting a vulnerability, combined with its impact.', 'احتمال استغلال تهديد لثغرة مع حجم التأثير الناتج.', 'fundamentals.html#risk'),
    g('basics', 'Exploit', 'استغلال', 'Code or a technique that takes advantage of a vulnerability.', 'كود أو تقنية تستفيد من ثغرة.', 'ethical-hacking.html#exploit'),
    g('basics', 'Zero-day', 'ثغرة يوم الصفر', 'A vulnerability unknown to the vendor, so no fix exists yet.', 'ثغرة غير معروفة للجهة المطورة، فلا يوجد لها إصلاح بعد.', 'ethical-hacking.html#vulns'),
    g('basics', 'Attack surface', 'سطح الهجوم', 'All the points where an attacker could try to get in.', 'كل النقاط التي قد يحاول المهاجم الدخول منها.', 'fundamentals.html#threats'),
    g('basics', 'Least privilege', 'أقل الصلاحيات', 'Giving every user and program only the access it really needs.', 'منح كل مستخدم وبرنامج الصلاحيات التي يحتاجها فعلاً فقط.', 'fundamentals.html#principles'),
    g('basics', 'Authentication', 'المصادقة', 'Proving who you are, for example with a password, a passkey or a fingerprint.', 'إثبات هويتك، مثلاً بكلمة مرور أو مفتاح مرور أو بصمة.', 'security-lab.html#auth'),
    g('basics', 'Authorization', 'التفويض', 'Deciding what a user who has signed in is allowed to do.', 'تحديد ما يُسمح للمستخدم بفعله بعد تسجيل دخوله.', 'security-lab.html#auth'),
    g('basics', 'Defence in depth', 'الدفاع المتعدد الطبقات', 'Using several layers of protection so that one failure does not expose everything.', 'استخدام طبقات حماية متعددة حتى لا يكشف فشل طبقة واحدة كل شيء.', 'fundamentals.html#principles'),
    g('basics', 'Threat actor', 'الجهة المهاجمة', 'The person or group behind an attack, such as a criminal gang, an insider or a state-backed group.', 'الشخص أو الجهة التي تقف وراء الهجوم، مثل عصابة إجرامية أو موظف من الداخل أو مجموعة مدعومة من دولة.', 'fundamentals.html#threats'),
    g('basics', 'Security control', 'الضابط الأمني', 'A safeguard that reduces risk. Controls can be technical, administrative or physical.', 'إجراء وقائي يقلل الخطر، وقد يكون تقنياً أو إدارياً أو مادياً.', 'fundamentals.html#controls'),
    g('basics', 'Non-repudiation', 'عدم الإنكار', 'Proof that someone performed an action, so they cannot deny it later.', 'دليل على أن شخصاً قام بفعل ما، فلا يستطيع إنكاره لاحقاً.', 'security-lab.html#integrity'),
    g('basics', 'Cyber kill chain', 'سلسلة الهجوم السيبراني', 'A model that splits an attack into stages, from reconnaissance to acting on the goal.', 'نموذج يقسّم الهجوم إلى مراحل، من الاستطلاع حتى تحقيق الهدف.', 'fundamentals.html#killchain'),
    g('basics', 'Responsible disclosure', 'الإفصاح المسؤول', 'Reporting a vulnerability privately to its owner and giving them time to fix it before publishing.', 'إبلاغ مالك النظام عن الثغرة بشكل خاص ومنحه وقتاً لإصلاحها قبل نشرها.', 'ethical-hacking.html#disclosure'),
    g('basics', 'Bug bounty', 'برنامج مكافآت الثغرات', 'A programme where organisations reward researchers for finding and reporting vulnerabilities within clear rules.', 'برنامج تكافئ فيه المؤسسات الباحثين على اكتشاف الثغرات والإبلاغ عنها ضمن قواعد واضحة.', 'ethical-hacking.html#disclosure'),

    /* ---- Attacks ---- */
    g('attacks', 'Phishing', 'التصيّد الاحتيالي', 'Fake messages that trick people into revealing data or clicking malicious links.', 'رسائل مزيفة تخدع الناس لكشف بياناتهم أو النقر على روابط خبيثة.', 'security-lab.html#phishing'),
    g('attacks', 'Malware', 'برمجية خبيثة', 'Any software designed to harm, such as viruses, worms, trojans and spyware.', 'أي برنامج مصمم للضرر، مثل الفيروسات والديدان وأحصنة طروادة وبرامج التجسس.', 'fundamentals.html#threats'),
    g('attacks', 'Ransomware', 'برنامج الفدية', 'Malware that encrypts files and demands payment to unlock them.', 'برمجية خبيثة تشفّر الملفات وتطلب فدية لفك تشفيرها.', 'fundamentals.html#threats'),
    g('attacks', 'Social engineering', 'الهندسة الاجتماعية', 'Manipulating people, rather than computers, into breaking security.', 'التلاعب بالناس بدلاً من الحواسيب لدفعهم إلى كسر قواعد الأمان.', 'security-lab.html#phishing'),
    g('attacks', 'Brute force', 'هجوم التخمين', 'Trying many passwords or keys until one works.', 'تجربة كلمات مرور أو مفاتيح كثيرة حتى تنجح إحداها.', 'security-lab.html#passwords'),
    g('attacks', 'Credential stuffing', 'حشو بيانات الدخول', 'Trying usernames and passwords leaked from one site on other sites, betting that people reuse passwords.', 'تجربة أسماء مستخدمين وكلمات مرور مسرّبة من موقع على مواقع أخرى، على أمل أن الناس يكررون كلمات مرورهم.', 'security-lab.html#passwords'),
    g('attacks', 'Password spraying', 'رشّ كلمات المرور', 'Trying a few common passwords against many accounts to avoid account lockouts.', 'تجربة عدد قليل من كلمات المرور الشائعة على حسابات كثيرة لتفادي قفل الحسابات.', 'security-lab.html#passwords'),
    g('attacks', 'DDoS', 'حجب الخدمة الموزّع', 'Flooding a service with traffic from many devices so real users cannot reach it.', 'إغراق خدمة بحركة مرور من أجهزة كثيرة حتى لا يصل إليها المستخدمون الحقيقيون.', 'network-lab.html#attacks'),
    g('attacks', 'Man-in-the-middle', 'هجوم الوسيط', 'Secretly intercepting or changing communication between two parties.', 'اعتراض الاتصال بين طرفين أو تغييره سراً.', 'network-lab.html#attacks'),
    g('attacks', 'Spoofing', 'الانتحال', 'Faking an identity, such as an e-mail sender, IP or website.', 'تزييف هوية، مثل مرسل بريد أو عنوان IP أو موقع ويب.', 'network-lab.html#attacks'),
    g('attacks', 'ARP spoofing', 'انتحال ARP', 'Sending fake ARP replies so that traffic meant for another device goes to the attacker.', 'إرسال ردود ARP مزيفة حتى تذهب حركة جهاز آخر إلى المهاجم.', 'network-lab.html#attacks'),
    g('attacks', 'Trojan', 'حصان طروادة', 'Malware disguised as a useful program.', 'برمجية خبيثة متنكرة في شكل برنامج مفيد.', 'fundamentals.html#threats'),
    g('attacks', 'Worm', 'الدودة', 'Malware that spreads by itself from device to device without any user action.', 'برمجية خبيثة تنتشر من جهاز إلى آخر تلقائياً دون أي تدخل من المستخدم.', 'fundamentals.html#threats'),
    g('attacks', 'Rootkit', 'الجذور الخفية (Rootkit)', 'Malware that hides deep in the system to keep access and conceal itself.', 'برمجية خبيثة تختبئ في عمق النظام لتحافظ على الوصول وتخفي نفسها.', 'fundamentals.html#threats'),
    g('attacks', 'Botnet', 'شبكة الروبوتات', 'A network of infected devices controlled remotely by an attacker, often used for DDoS or spam.', 'شبكة من الأجهزة المصابة يتحكم بها المهاجم عن بُعد، وغالباً تُستخدم لحجب الخدمة أو البريد المزعج.', 'network-lab.html#attacks'),
    g('attacks', 'Supply-chain attack', 'هجوم سلسلة التوريد', 'Compromising a trusted supplier, update or library to reach its customers.', 'اختراق مورّد أو تحديث أو مكتبة موثوقة للوصول إلى عملائها.', 'fundamentals.html#threats'),
    g('attacks', 'Business email compromise (BEC)', 'اختراق البريد المؤسسي (BEC)', 'A scam where attackers pose as a manager or supplier by e-mail to redirect payments.', 'احتيال ينتحل فيه المهاجم صفة مدير أو مورّد عبر البريد لتحويل المدفوعات.', 'security-lab.html#phishing'),
    g('attacks', 'Smishing and vishing', 'التصيّد بالرسائل والمكالمات', 'Phishing by text message (smishing) or by phone call (vishing).', 'تصيّد عبر الرسائل النصية (Smishing) أو عبر المكالمات الهاتفية (Vishing).', 'security-lab.html#phishing'),
    g('attacks', 'Reconnaissance', 'الاستطلاع', 'The first phase of an attack or a test: gathering information about the target.', 'المرحلة الأولى من الهجوم أو الاختبار: جمع المعلومات عن الهدف.', 'ethical-hacking.html#recon'),
    g('attacks', 'OSINT', 'استخبارات المصادر المفتوحة', 'Open-source intelligence: information gathered from public sources such as websites, social media and records.', 'معلومات تُجمع من مصادر عامة مثل المواقع ووسائل التواصل والسجلات العامة.', 'ethical-hacking.html#recon'),
    g('attacks', 'Privilege escalation', 'تصعيد الصلاحيات', 'Gaining higher permissions than you were given, for example going from a normal user to administrator.', 'الحصول على صلاحيات أعلى من الممنوحة، مثل الانتقال من مستخدم عادي إلى مدير.', 'ethical-hacking.html#exploit'),
    g('attacks', 'Lateral movement', 'التنقل الجانبي', 'Moving from one compromised machine to others inside the same network.', 'تنقّل المهاجم من جهاز مخترق إلى أجهزة أخرى داخل الشبكة نفسها.', 'soc.html#hunting'),
    g('attacks', 'Command and control (C2)', 'القيادة والسيطرة (C2)', 'The channel an attacker uses to send commands to compromised machines and receive data from them.', 'القناة التي يستخدمها المهاجم لإرسال الأوامر إلى الأجهزة المخترقة واستلام البيانات منها.', 'fundamentals.html#killchain'),

    /* ---- Defence ---- */
    g('defense', 'Firewall', 'جدار الحماية', 'A system that allows or blocks network traffic according to rules.', 'نظام يسمح بحركة الشبكة أو يمنعها حسب قواعد محددة.', 'network-lab.html#devices'),
    g('defense', 'IDS / IPS', 'أنظمة كشف ومنع التسلل', 'Systems that detect (IDS) or also block (IPS) suspicious activity.', 'أنظمة تكتشف (IDS) أو تكتشف وتمنع (IPS) النشاط المشبوه.', 'network-lab.html#devices'),
    g('defense', 'Multi-factor authentication', 'المصادقة متعددة العوامل', 'Proving identity with two or more different factors, such as a password and a phone code.', 'إثبات الهوية بعاملين مختلفين أو أكثر، مثل كلمة مرور ورمز على الهاتف.', 'security-lab.html#auth'),
    g('defense', 'Passkey', 'مفتاح المرور (Passkey)', 'A phishing-resistant sign-in that uses a key pair stored on your device instead of a password (FIDO2 / WebAuthn).', 'طريقة دخول مقاومة للتصيّد تستخدم زوج مفاتيح محفوظاً على جهازك بدلاً من كلمة المرور (FIDO2 / WebAuthn).', 'security-lab.html#auth'),
    g('defense', 'Password manager', 'مدير كلمات المرور', 'An app that creates, stores and fills a unique strong password for every account.', 'تطبيق ينشئ كلمة مرور قوية وفريدة لكل حساب ويحفظها ويملؤها تلقائياً.', 'security-lab.html#passwords'),
    g('defense', 'Patch', 'تحديث أمني', 'A software update that fixes bugs or vulnerabilities.', 'تحديث برمجي يصلح الأخطاء أو الثغرات.', 'fundamentals.html#controls'),
    g('defense', 'Hardening', 'تقوية الأنظمة', 'Reducing the attack surface by removing unused services, changing defaults and applying secure settings.', 'تقليل سطح الهجوم بإزالة الخدمات غير المستخدمة وتغيير الإعدادات الافتراضية وتطبيق إعدادات آمنة.', 'tools.html#defence'),
    g('defense', 'Vulnerability scanning', 'فحص الثغرات', 'Automatically checking systems for known weaknesses and missing patches.', 'فحص الأنظمة آلياً بحثاً عن الثغرات المعروفة والتحديثات الناقصة.', 'tools.html#scanners'),
    g('defense', 'Penetration testing', 'اختبار الاختراق', 'An authorised, simulated attack to find weaknesses before criminals do.', 'هجوم محاكى ومصرّح به لاكتشاف الثغرات قبل المجرمين.', 'ethical-hacking.html#types'),
    g('defense', 'Zero Trust', 'انعدام الثقة', 'A model that never trusts by default and verifies every request.', 'نموذج لا يثق بأي شيء افتراضياً ويتحقق من كل طلب.', 'fundamentals.html#principles'),
    g('defense', 'Backup (3-2-1)', 'النسخ الاحتياطي (3-2-1)', 'Three copies of data, on two types of media, one kept offsite.', 'ثلاث نسخ من البيانات، على نوعين من الوسائط، وواحدة منها خارج الموقع.', 'fundamentals.html#controls'),
    g('defense', 'Allowlist', 'القائمة المسموحة', 'A list of what is explicitly permitted. Everything else is blocked by default.', 'قائمة بما هو مسموح صراحةً، وكل ما عداها يُمنع افتراضياً.', 'fundamentals.html#controls'),
    g('defense', 'Data loss prevention (DLP)', 'منع تسرّب البيانات (DLP)', 'Tools and rules that stop sensitive data from leaving the organisation.', 'أدوات وقواعد تمنع خروج البيانات الحساسة من المؤسسة.', 'fundamentals.html#controls'),
    g('defense', 'Sandbox', 'البيئة المعزولة (Sandbox)', 'An isolated environment for running or analysing untrusted code without harming the real system.', 'بيئة معزولة لتشغيل أو تحليل كود غير موثوق دون الإضرار بالنظام الحقيقي.', 'tools.html#lab'),
    g('defense', 'Honeypot', 'مصيدة العسل', 'A decoy system that lures attackers so that defenders can detect and study them.', 'نظام طُعم يجذب المهاجمين ليتمكن المدافعون من كشفهم ودراستهم.'),
    g('defense', 'Security awareness', 'التوعية الأمنية', 'Training people to recognise threats such as phishing and to report them.', 'تدريب الأشخاص على تمييز التهديدات مثل التصيّد والإبلاغ عنها.', 'security-lab.html#phishing'),

    /* ---- Network ---- */
    g('network', 'OSI model', 'نموذج OSI', 'A seven-layer model that describes how data travels across a network, from the cable to the application.', 'نموذج من سبع طبقات يصف كيف تنتقل البيانات عبر الشبكة، من الكابل حتى التطبيق.', 'network-lab.html#models'),
    g('network', 'IP address', 'عنوان IP', 'A number that identifies a device on a network.', 'رقم يعرّف جهازاً على الشبكة.', 'network-lab.html#addressing'),
    g('network', 'MAC address', 'عنوان MAC', 'The hardware address of a network interface.', 'العنوان الفيزيائي لبطاقة الشبكة.', 'network-lab.html#addressing'),
    g('network', 'ARP', 'بروتوكول ARP', 'The protocol that finds which MAC address belongs to an IP address on the local network.', 'البروتوكول الذي يجد عنوان MAC المرتبط بعنوان IP داخل الشبكة المحلية.', 'network-lab.html#addressing'),
    g('network', 'NAT', 'ترجمة العناوين (NAT)', 'Network address translation: lets many devices with private IPs share one public IP.', 'ترجمة عناوين الشبكة: تسمح لأجهزة كثيرة بعناوين خاصة بمشاركة عنوان IP عام واحد.', 'network-lab.html#addressing'),
    g('network', 'Subnet and CIDR', 'الشبكة الفرعية وصيغة CIDR', 'Dividing a network into smaller parts. CIDR notation such as /24 shows how many bits belong to the network.', 'تقسيم الشبكة إلى أجزاء أصغر. صيغة CIDR مثل /24 توضح عدد البتات المخصصة لجزء الشبكة.', 'network-lab.html#subnet'),
    g('network', 'Port', 'منفذ', 'A number that identifies a specific service on a device, such as 443 for HTTPS.', 'رقم يحدد خدمة معينة على الجهاز، مثل 443 لـ HTTPS.', 'network-lab.html#transport'),
    g('network', 'TCP and UDP', 'بروتوكولا TCP وUDP', 'Transport protocols: TCP is reliable and connection-based, while UDP is faster but does not guarantee delivery.', 'بروتوكولا نقل: TCP موثوق ويعتمد على إنشاء اتصال، وUDP أسرع لكنه لا يضمن وصول البيانات.', 'network-lab.html#transport'),
    g('network', 'Three-way handshake', 'المصافحة الثلاثية', 'How TCP opens a connection: SYN, then SYN-ACK, then ACK.', 'طريقة فتح اتصال TCP بثلاث رسائل: SYN ثم SYN-ACK ثم ACK.', 'network-lab.html#transport'),
    g('network', 'DNS', 'نظام أسماء النطاقات', 'The system that turns domain names into IP addresses.', 'النظام الذي يحوّل أسماء النطاقات إلى عناوين IP.', 'network-lab.html#services'),
    g('network', 'DHCP', 'بروتوكول DHCP', 'The service that automatically gives devices an IP address and network settings.', 'الخدمة التي تمنح الأجهزة عنوان IP وإعدادات الشبكة تلقائياً.', 'network-lab.html#services'),
    g('network', 'TLS / HTTPS', 'بروتوكول TLS / HTTPS', 'The protocol that encrypts web traffic and proves the server\'s identity.', 'البروتوكول الذي يشفّر حركة الويب ويثبت هوية الخادم.', 'network-lab.html#services'),
    g('network', 'VPN', 'الشبكة الافتراضية الخاصة', 'An encrypted tunnel that protects traffic over untrusted networks.', 'نفق مشفّر يحمي حركة المرور عبر الشبكات غير الموثوقة.', 'network-lab.html#services'),
    g('network', 'Proxy', 'الخادم الوكيل', 'A server that sits between clients and other servers, forwarding and often filtering requests.', 'خادم يقف بين المستخدمين والخوادم الأخرى، يمرّر الطلبات وغالباً يفلترها.', 'network-lab.html#devices'),
    g('network', 'VLAN', 'الشبكة المحلية الافتراضية', 'A virtual LAN: splits one physical switch into separate logical networks.', 'تقسّم المبدّل الفيزيائي الواحد إلى شبكات منطقية منفصلة.', 'network-lab.html#devices'),
    g('network', 'Network segmentation', 'تقسيم الشبكة', 'Splitting a network into zones so that an attacker who gets into one cannot easily reach the rest.', 'تقسيم الشبكة إلى مناطق حتى لا يصل المهاجم بسهولة إلى بقية الشبكة إذا دخل إحداها.', 'network-lab.html#devices'),
    g('network', 'DMZ', 'المنطقة المنزوعة (DMZ)', 'A separate network zone for public-facing servers, kept apart from the internal network.', 'منطقة شبكة منفصلة للخوادم المكشوفة للإنترنت، معزولة عن الشبكة الداخلية.', 'network-lab.html#devices'),
    g('network', 'Packet capture (PCAP)', 'التقاط الحزم (PCAP)', 'Recording network traffic so that it can be analysed, for example in Wireshark.', 'تسجيل حركة الشبكة لتحليلها لاحقاً، مثلاً في Wireshark.', 'network-lab.html#traffic'),

    /* ---- Cryptography ---- */
    g('crypto', 'Encryption', 'التشفير', 'Turning readable data into ciphertext that only key holders can read.', 'تحويل البيانات المقروءة إلى نص مشفّر لا يقرؤه إلا من يملك المفتاح.', 'security-lab.html#crypto'),
    g('crypto', 'Symmetric encryption', 'التشفير المتماثل', 'Encryption where the same secret key locks and unlocks the data, such as AES.', 'تشفير يستخدم المفتاح السري نفسه للتشفير وفك التشفير، مثل AES.', 'security-lab.html#modern'),
    g('crypto', 'Public-key cryptography', 'التشفير بالمفتاح العام', 'Encryption with a key pair: a public key to encrypt and a private key to decrypt.', 'تشفير بزوج مفاتيح: مفتاح عام للتشفير ومفتاح خاص لفك التشفير.', 'security-lab.html#modern'),
    g('crypto', 'PKI and certificates', 'البنية التحتية للمفاتيح والشهادات', 'Certificate authorities and digital certificates that prove who owns a public key, as used by HTTPS.', 'جهات إصدار الشهادات والشهادات الرقمية التي تثبت من يملك المفتاح العام، كما في HTTPS.', 'security-lab.html#modern'),
    g('crypto', 'End-to-end encryption', 'التشفير من طرف إلى طرف', 'Encryption where only the sender and the receiver can read the messages, not the service in between.', 'تشفير لا يستطيع فيه قراءة الرسائل إلا المرسل والمستقبل، وليس الخدمة الوسيطة.', 'security-lab.html#modern'),
    g('crypto', 'Hashing', 'التجزئة', 'A one-way function that produces a fixed-length fingerprint of data.', 'دالة باتجاه واحد تنتج بصمة ثابتة الطول للبيانات.', 'security-lab.html#integrity'),
    g('crypto', 'HMAC', 'رمز HMAC', 'A hash combined with a secret key, proving that a message is authentic and unchanged.', 'بصمة تجزئة مع مفتاح سري، تثبت أن الرسالة أصلية ولم تتغير.', 'security-lab.html#integrity'),
    g('crypto', 'Digital signature', 'التوقيع الرقمي', 'Proof, made with a private key, that data came from its owner and was not changed.', 'دليل يُصنع بالمفتاح الخاص يثبت أن البيانات من صاحبها ولم تتغير.', 'security-lab.html#integrity'),
    g('crypto', 'Salt', 'الملح', 'Random data added to a password before hashing so equal passwords get different hashes.', 'بيانات عشوائية تُضاف لكلمة المرور قبل التجزئة حتى تختلف بصمات كلمات المرور المتطابقة.', 'security-lab.html#storage'),
    g('crypto', 'Password hashing (bcrypt, Argon2)', 'تجزئة كلمات المرور (bcrypt وArgon2)', 'Slow, salted hash functions designed for storing passwords, so that cracking them is expensive.', 'دوال تجزئة بطيئة مع ملح، مصممة لتخزين كلمات المرور بحيث يصبح كسرها مكلفاً.', 'security-lab.html#storage'),
    g('crypto', 'Rainbow table', 'جدول قوس قزح', 'A precomputed table of hashes used to reverse unsalted password hashes quickly.', 'جدول مُعدّ مسبقاً من البصمات يُستخدم لعكس بصمات كلمات المرور غير المملّحة بسرعة.', 'security-lab.html#storage'),
    g('crypto', 'Encoding', 'الترميز', 'Changing data into another format, such as Base64. It is not secret and needs no key.', 'تحويل البيانات إلى صيغة أخرى مثل Base64، وهو ليس سرياً ولا يحتاج مفتاحاً.', 'ctf.html#encodings'),
    g('crypto', 'Caesar cipher', 'شفرة قيصر', 'A classic cipher that shifts every letter by a fixed number. It is very easy to break.', 'شفرة قديمة تزيح كل حرف بعدد ثابت، ويسهل كسرها جداً.', 'security-lab.html#crypto'),
    g('crypto', 'XOR', 'عملية XOR', 'A bit operation used in many ciphers: applying the same key twice gives back the original data.', 'عملية على البتات تُستخدم في كثير من الشفرات: تطبيق المفتاح نفسه مرتين يعيد البيانات الأصلية.', 'ctf.html#crypto'),

    /* ---- Web security ---- */
    g('web', 'OWASP Top 10', 'قائمة OWASP Top 10', 'A widely used list of the ten most critical security risks in web applications.', 'قائمة شائعة الاستخدام بأخطر عشرة مخاطر أمنية في تطبيقات الويب.', 'ethical-hacking.html#vulns'),
    g('web', 'SQL injection', 'حقن SQL', 'Inserting SQL code into an input so the database runs the attacker\'s commands.', 'إدخال كود SQL في حقل إدخال لتنفّذ قاعدة البيانات أوامر المهاجم.', 'ethical-hacking.html#vulns'),
    g('web', 'Parameterised query', 'الاستعلام ذو المعاملات', 'A database query where user input is sent separately from the SQL code. It stops SQL injection.', 'استعلام تُرسل فيه مدخلات المستخدم منفصلة عن كود SQL، وهذا يمنع حقن SQL.', 'ethical-hacking.html#vulns'),
    g('web', 'Cross-site scripting (XSS)', 'البرمجة عبر المواقع (XSS)', 'Injecting scripts into a web page that then run in other users\' browsers.', 'حقن سكربتات في صفحة ويب لتعمل في متصفحات المستخدمين الآخرين.', 'ethical-hacking.html#vulns'),
    g('web', 'Broken access control (IDOR)', 'خلل التحكم بالوصول (IDOR)', 'When users can reach data or actions that should be forbidden, for example by changing an ID in a URL.', 'عندما يصل المستخدم إلى بيانات أو إجراءات ممنوعة عليه، مثلاً بتغيير رقم المعرّف في الرابط.', 'ethical-hacking.html#vulns'),
    g('web', 'CSRF', 'تزوير الطلب عبر المواقع (CSRF)', 'Cross-site request forgery: tricking a browser that is signed in into sending an unwanted request.', 'خداع متصفح مسجّل الدخول لإرسال طلب لم يقصده المستخدم.', 'ethical-hacking.html#vulns'),
    g('web', 'SSRF', 'تزوير الطلب من الخادم (SSRF)', 'Server-side request forgery: making a server send requests where the attacker chooses, often to internal systems.', 'جعل الخادم يرسل طلبات إلى أماكن يختارها المهاجم، غالباً إلى أنظمة داخلية.', 'ethical-hacking.html#vulns'),
    g('web', 'Command injection', 'حقن الأوامر', 'Getting an application to run operating-system commands through unsafe input.', 'جعل التطبيق ينفّذ أوامر نظام التشغيل عبر مدخلات غير آمنة.', 'ethical-hacking.html#vulns'),
    g('web', 'Path traversal', 'اجتياز المسارات', 'Using sequences such as ../ to read files outside the folder an application intended.', 'استخدام تسلسلات مثل ../ لقراءة ملفات خارج المجلد الذي حدده التطبيق.', 'ctf.html#web'),
    g('web', 'Session hijacking', 'اختطاف الجلسة', 'Stealing or guessing a session token to take over a signed-in user\'s session.', 'سرقة رمز الجلسة أو تخمينه للسيطرة على جلسة مستخدم مسجّل الدخول.', 'ethical-hacking.html#vulns'),
    g('web', 'Input validation', 'التحقق من المدخلات', 'Checking that input has the expected type, length and format before using it.', 'التحقق من أن المدخلات بالنوع والطول والصيغة المتوقعة قبل استخدامها.', 'ethical-hacking.html#vulns'),
    g('web', 'Secure cookie flags', 'خصائص الكوكيز الآمنة', 'HttpOnly hides a cookie from scripts, Secure sends it only over HTTPS and SameSite limits cross-site requests.', 'خاصية HttpOnly تخفي الكوكي عن السكربتات، وSecure ترسله عبر HTTPS فقط، وSameSite تحدّ من الطلبات بين المواقع.'),
    g('web', 'Content-Security-Policy', 'سياسة أمان المحتوى', 'A browser rule that limits which scripts and resources a page may load.', 'قاعدة في المتصفح تحدد السكربتات والموارد التي يُسمح للصفحة بتحميلها.'),
    g('web', 'HSTS', 'سياسة HSTS', 'A response header that tells browsers to always use HTTPS for a site.', 'ترويسة تُلزم المتصفح باستخدام HTTPS دائماً مع الموقع.', 'network-lab.html#services'),
    g('web', 'CORS', 'سياسة CORS', 'Browser rules that decide which other websites may read the responses of an API.', 'قواعد في المتصفح تحدد المواقع الأخرى المسموح لها بقراءة ردود واجهة برمجية.'),
    g('web', 'Web application firewall (WAF)', 'جدار حماية تطبيقات الويب (WAF)', 'Filters HTTP traffic to block common web attacks before they reach the application.', 'يفلتر حركة HTTP لمنع هجمات الويب الشائعة قبل وصولها إلى التطبيق.', 'tools.html#defence'),

    /* ---- SOC & forensics ---- */
    g('ops', 'SOC', 'مركز العمليات الأمنية', 'A team that monitors, detects and responds to threats around the clock.', 'فريق يراقب التهديدات ويكتشفها ويستجيب لها على مدار الساعة.', 'soc.html#what'),
    g('ops', 'Log', 'السجل', 'A timestamped record of events from a system, application or device.', 'سجل مؤرّخ بالوقت للأحداث من نظام أو تطبيق أو جهاز.', 'soc.html#sources'),
    g('ops', 'SIEM', 'نظام SIEM', 'A platform that collects and correlates logs to detect security incidents.', 'منصة تجمع السجلات وتربط بينها لاكتشاف الحوادث الأمنية.', 'soc.html#tools'),
    g('ops', 'EDR', 'نظام EDR', 'Endpoint detection and response: software on computers that records activity, detects threats and can isolate a device.', 'الكشف والاستجابة على الأجهزة الطرفية: برنامج يسجل النشاط ويكشف التهديدات ويستطيع عزل الجهاز.', 'soc.html#tools'),
    g('ops', 'SOAR', 'نظام SOAR', 'Security orchestration, automation and response: runs response steps automatically from playbooks.', 'تنسيق الاستجابة الأمنية وأتمتتها: ينفّذ خطوات الاستجابة آلياً حسب أدلة التشغيل.', 'soc.html#tools'),
    g('ops', 'Sigma rule', 'قاعدة Sigma', 'A vendor-neutral format for writing detection rules that can be converted for many SIEMs.', 'صيغة غير مرتبطة بمنتج لكتابة قواعد الكشف، ويمكن تحويلها لأنظمة SIEM كثيرة.', 'soc.html#detection'),
    g('ops', 'Alert triage', 'فرز التنبيهات', 'Quickly sorting alerts to decide which are real, how serious they are and what to do next.', 'فرز التنبيهات بسرعة لتحديد الحقيقي منها ومدى خطورته والخطوة التالية.', 'soc.html#triage'),
    g('ops', 'False positive', 'الإيجابي الكاذب', 'An alert raised by harmless activity. A false negative is a real attack that was missed.', 'تنبيه ينطلق بسبب نشاط غير ضار. أما السلبي الكاذب فهو هجوم حقيقي لم يُكتشف.', 'soc.html#triage'),
    g('ops', 'Incident response', 'الاستجابة للحوادث', 'The organised process for handling a security incident.', 'العملية المنظمة للتعامل مع حادثة أمنية.', 'soc.html#ir'),
    g('ops', 'Playbook', 'دليل التشغيل', 'Step-by-step instructions for handling one specific type of incident.', 'تعليمات خطوة بخطوة للتعامل مع نوع محدد من الحوادث.', 'soc.html#playbook'),
    g('ops', 'Indicator of compromise (IOC)', 'مؤشر الاختراق (IOC)', 'Evidence that a system may be compromised, such as a malicious IP, domain or file hash.', 'دليل على احتمال اختراق النظام، مثل عنوان IP أو نطاق أو بصمة ملف خبيث.', 'soc.html#hunting'),
    g('ops', 'TTPs', 'التكتيكات والتقنيات والإجراءات', 'Tactics, techniques and procedures: how an attacker behaves, which is harder to change than an IP address.', 'طريقة تصرف المهاجم، وهي أصعب تغييراً عليه من عنوان IP.', 'soc.html#hunting'),
    g('ops', 'MITRE ATT&CK', 'إطار MITRE ATT&CK', 'A public knowledge base of real attacker tactics and techniques, used to plan detections.', 'قاعدة معرفة عامة لتكتيكات المهاجمين وتقنياتهم الحقيقية، تُستخدم لتخطيط قواعد الكشف.', 'fundamentals.html#frameworks'),
    g('ops', 'Threat intelligence', 'استخبارات التهديدات', 'Information about attackers, their tools and indicators, used to defend better.', 'معلومات عن المهاجمين وأدواتهم ومؤشراتهم، تُستخدم لتحسين الدفاع.', 'soc.html#hunting'),
    g('ops', 'Threat hunting', 'صيد التهديدات', 'Proactively searching for hidden attackers instead of waiting for alerts.', 'البحث الاستباقي عن المهاجمين المختبئين بدلاً من انتظار التنبيهات.', 'soc.html#hunting'),
    g('ops', 'CVE', 'معرّف CVE', 'A unique public ID for a known vulnerability, such as CVE-2021-44228.', 'معرّف عام فريد لثغرة معروفة، مثل CVE-2021-44228.', 'ethical-hacking.html#vulns'),
    g('ops', 'CVSS', 'مقياس CVSS', 'A score from 0 to 10 that rates how severe a vulnerability is.', 'درجة من 0 إلى 10 تقيس مدى خطورة الثغرة.', 'ethical-hacking.html#vulns'),
    g('ops', 'Digital forensics', 'التحقيق الجنائي الرقمي', 'Collecting and analysing digital evidence in a way that keeps it reliable.', 'جمع الأدلة الرقمية وتحليلها بطريقة تحافظ على موثوقيتها.', 'ctf.html#forensics'),
    g('ops', 'Chain of custody', 'سلسلة حفظ الأدلة', 'A record of who handled the evidence and when, so it can be trusted later.', 'سجل بمن تعامل مع الدليل ومتى، حتى يمكن الوثوق به لاحقاً.', 'soc.html#ir'),
    g('ops', 'File signature (magic bytes)', 'توقيع الملف (البايتات السحرية)', 'The first bytes of a file, which reveal its real type whatever its extension says.', 'البايتات الأولى في الملف، وتكشف نوعه الحقيقي مهما كان امتداده.', 'ctf.html#forensics'),

    /* ---- Tools & CTF ---- */
    g('tools', 'Virtual machine', 'الجهاز الافتراضي', 'A computer emulated in software: a safe place to practise attacks and open risky files.', 'حاسوب يُحاكى برمجياً، ومكان آمن للتدرب على الهجمات وفتح الملفات الخطرة.', 'tools.html#lab'),
    g('tools', 'Kali Linux', 'كالي لينكس', 'A Linux distribution packed with security-testing tools.', 'توزيعة لينكس مليئة بأدوات اختبار الأمان.', 'tools.html#kali'),
    g('tools', 'Nmap', 'أداة Nmap', 'A network scanner that finds live hosts, open ports and running services.', 'أداة فحص شبكات تكتشف الأجهزة النشطة والمنافذ المفتوحة والخدمات العاملة.', 'tools.html#nmap'),
    g('tools', 'Wireshark', 'أداة Wireshark', 'A packet analyser that captures and decodes network traffic.', 'محلل حزم يلتقط حركة الشبكة ويفكّ ترميزها.', 'tools.html#traffic'),
    g('tools', 'Burp Suite', 'أداة Burp Suite', 'A web proxy for intercepting and testing the requests between a browser and a web app.', 'وكيل ويب لاعتراض الطلبات بين المتصفح وتطبيق الويب واختبارها.', 'tools.html#web'),
    g('tools', 'Metasploit', 'إطار Metasploit', 'A framework of exploits and payloads used in authorised penetration tests.', 'إطار عمل يضم استغلالات وحمولات يُستخدم في اختبارات الاختراق المصرّح بها.', 'ethical-hacking.html#exploit'),
    g('tools', 'Hashcat', 'أداة Hashcat', 'A password-recovery tool that tests guesses against hashes very quickly on the GPU.', 'أداة لاستعادة كلمات المرور تختبر التخمينات على البصمات بسرعة كبيرة باستخدام كرت الشاشة.', 'tools.html#families'),
    g('tools', 'CyberChef', 'أداة CyberChef', 'A browser tool for encoding, decoding and analysing data, popular in CTFs.', 'أداة في المتصفح للترميز وفك الترميز وتحليل البيانات، مشهورة في مسابقات CTF.', 'ctf.html#encodings'),
    g('tools', 'Capture the Flag (CTF)', 'مسابقة التقاط العلم (CTF)', 'A security competition where you solve challenges to find hidden strings called flags.', 'مسابقة أمنية تحل فيها تحديات للعثور على نصوص مخفية تسمى الأعلام.', 'ctf.html#what'),
    g('tools', 'Flag', 'العلم (Flag)', 'The secret string that proves you solved a CTF challenge, for example MHK{...}.', 'النص السري الذي يثبت أنك حللت تحدي CTF، مثل MHK{...}.', 'ctf.html#formats'),
    g('tools', 'Steganography', 'إخفاء المعلومات', 'Hiding data inside another file, such as an image or a sound, so that nobody notices it.', 'إخفاء بيانات داخل ملف آخر مثل صورة أو صوت حتى لا يلاحظها أحد.', 'ctf.html#forensics'),
    g('tools', 'Reverse engineering', 'الهندسة العكسية', 'Studying a program without its source code to understand how it works.', 'دراسة برنامج دون كوده المصدري لفهم طريقة عمله.', 'ctf.html#advanced')
  ];

  /* ---------------------------------------------------------
     8. PRIVACY POLICY
     --------------------------------------------------------- */
  const PRIVACY = {
    en: [
      { icon: 'bi-eye-slash', title: 'In short', text: 'This is an educational website. It has no cookies, no analytics, no advertising and no tracking. All fonts, icons and libraries ship with the site, so opening it makes no request to any other company.' },
      { icon: 'bi-hdd', title: 'What is saved on your device', text: 'A few preferences and your learning progress are kept in this browser\'s local storage: language, theme, sound, animations, academy progress, quiz scores, solved CTF challenges and terminal history. They never leave your device in the normal version of the site.' },
      { icon: 'bi-cloud-arrow-down', title: 'Progress backups', text: 'A progress backup is a file your browser creates and saves on your device. It holds only your academy progress, quiz scores and solved CTF challenges, and it is never uploaded. When you restore it, the file is checked and merged with the progress already in this browser.' },
      { icon: 'bi-key', title: 'Security Lab', text: 'The password checker and the crypto lab run only inside this browser tab. Nothing you type there is saved or sent anywhere.' },
      { icon: 'bi-envelope', title: 'Contact form', text: 'When you open the site as a file or on static hosting, the form only checks your input and sends nothing. When the site runs on its optional secure server, the message (name, e-mail, subject and text) is saved in that server\'s database only so it can be answered, and it is never shared.' },
      { icon: 'bi-person-lock', title: 'Accounts (secure server only)', text: 'Accounts exist only when the optional server is running. It stores your name, e-mail, a salted scrypt hash of your password (never the password itself) and your progress. A session cookie marked HttpOnly and SameSite=Strict keeps you signed in. You can delete your account and all its data at any time.' },
      { icon: 'bi-box-arrow-up-right', title: 'External links', text: 'Links to resources such as OWASP or NIST open in a new tab, and the site sends no referrer, so those sites cannot see which page you came from.' }
    ],
    ar: [
      { icon: 'bi-eye-slash', title: 'باختصار', text: 'هذا موقع تعليمي. لا يستخدم كوكيز ولا أدوات تحليل ولا إعلانات ولا تتبع. كل الخطوط والأيقونات والمكتبات موجودة داخل الموقع، لذلك فتحه لا يرسل أي طلب لأي شركة أخرى.' },
      { icon: 'bi-hdd', title: 'ما الذي يُحفظ على جهازك', text: 'تُحفظ بعض التفضيلات وتقدمك التعليمي في التخزين المحلي لهذا المتصفح: اللغة، المظهر، الصوت، الحركات، تقدم الأكاديمية، نتائج الاختبارات، تحديات CTF المحلولة وسجل الطرفية. ولا تغادر جهازك أبداً في النسخة العادية من الموقع.' },
      { icon: 'bi-cloud-arrow-down', title: 'النسخ الاحتياطية للتقدّم', text: 'النسخة الاحتياطية ملف يُنشئه متصفحك ويحفظه على جهازك. يحتوي فقط على تقدّم الأكاديمية ونتائج الاختبارات وتحديات CTF المحلولة، ولا يُرفع إلى أي مكان. وعند استرجاعه يُفحص الملف ثم يُدمج مع التقدّم الموجود في هذا المتصفح.' },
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

  return Object.freeze({ COMMON_PASSWORDS, TIME_UNITS, CRYPTO_INFO, PHISHING, PHISH_TIPS, CTF, QUIZZES, FINAL_EXAM, GLOSSARY_CATS, GLOSSARY, PRIVACY, STORAGE_LABELS });
})();
