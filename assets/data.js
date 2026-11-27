/* =========================================================
   CYBER SECURITY MHK — assets/data.js
   Bilingual (EN / AR) content consumed by script.js.
   Everything shown on the dashboard is DEMO data.
   ========================================================= */
window.MHK_DATA = (function () {
  'use strict';

  /* ---------------------------------------------------------
     1. UI TRANSLATIONS
     --------------------------------------------------------- */
  const I18N = {
    en: {
      'meta.title': 'CYBER SECURITY MHK — Secure the Digital World',
      'ui.skip': 'Skip to main content',
      'nav.label': 'Main navigation',
      'nav.home': 'Home',
      'nav.cyber': 'Cyber Security',
      'nav.hacking': 'Ethical Hacking',
      'nav.tools': 'Cyber Tools',
      'nav.lab': 'Network Lab',
      'nav.academy': 'Academy',
      'nav.dashboard': 'Dashboard',
      'nav.contact': 'Contact',

      'ui.search': 'Search the platform',
      'ui.searchPlaceholder': 'Search topics, tools, courses, lessons…',
      'ui.searchHint': 'Esc to close · ↑ ↓ to move · Enter to open',
      'ui.searchEmpty': 'No results found. Try another keyword.',
      'ui.searchStart': 'Start typing to search the whole platform.',
      'ui.langToggle': 'Switch language to Arabic',
      'ui.langLabel': 'عربي',
      'ui.sound': 'Toggle sound effects',
      'ui.soundLabel': 'Sound effects',
      'ui.motion': 'Toggle animations',
      'ui.motionLabel': 'Animations',
      'ui.menu': 'Open menu',
      'ui.close': 'Close',
      'ui.backTop': 'Back to top',
      'ui.learnMore': 'Learn More',
      'ui.details': 'View Details',
      'ui.all': 'All',
      'ui.keyPoints': 'Key points',
      'ui.localTime': 'Local time',

      'search.topic': 'Topic',
      'search.module': 'Module',
      'search.tool': 'Tool',
      'search.concept': 'Concept',
      'search.device': 'Device',
      'search.course': 'Course',
      'search.lesson': 'Lesson',
      'search.section': 'Section',

      'loader.status': 'Loading CYBER SECURITY MHK',
      'loader.skip': 'Click to skip',

      'hero.badge': 'SOC-Grade Learning Platform',
      'hero.title1': 'Secure the',
      'hero.title2': 'Digital World.',
      'hero.desc': 'CYBER SECURITY MHK is an educational cybersecurity platform. Learn defensive security, explore professional tools, experiment in an interactive network lab and see how a Security Operations Center thinks — all in one place.',
      'hero.explore': 'Explore Platform',
      'hero.start': 'Start Learning',
      'hero.stat1': 'Learning tracks',
      'hero.stat2': 'Security tools',
      'hero.stat3': 'Lessons',
      'hero.scroll': 'Scroll',
      'hud.status': 'System status',
      'hud.secure': 'Secure',
      'hud.threat': 'Threat level',
      'hud.low': 'Low',
      'hud.uplink': 'Uplink',
      'hud.encrypted': 'Encrypted · AES-256',
      'hud.demo': 'Demo shell',

      'filter.fundamentals': 'Fundamentals',
      'filter.domains': 'Security Domains',
      'filter.threats': 'Threats',
      'filter.label': 'Filter cards',

      'cyber.kicker': '01 // Foundations',
      'cyber.title': 'Cyber Security',
      'cyber.sub': 'Core concepts, security domains and the most common threats — explained clearly.',

      'hack.kicker': '02 // Defensive Mindset',
      'hack.title': 'Ethical Hacking',
      'hack.sub': 'Understand how security is tested — legally, responsibly and to make systems stronger.',
      'hack.noticeTitle': 'Authorized environments only',
      'hack.notice': 'Everything here is educational and defensive. Only test systems you own or have explicit written permission to test. Unauthorized access to computer systems is illegal.',
      'hack.tabs': 'Ethical hacking modules',
      'hack.module': 'Module',
      'hack.phases': 'Engagement phases',
      'hack.owaspLink': 'Read the official OWASP Top 10',

      'tools.kicker': '03 // Arsenal',
      'tools.title': 'Cyber Security Tools',
      'tools.sub': 'A curated library of industry-standard tools used by security professionals.',
      'tools.search': 'Search tools…',
      'tools.searchLabel': 'Search tools',
      'tools.empty': 'No tools match your search or filter.',
      'tools.count': 'tools shown',
      'tools.function': 'Main function',
      'tools.difficulty': 'Difficulty',
      'tools.license': 'License',
      'tools.platform': 'Platform',
      'tools.uses': 'Common uses',
      'tools.official': 'Official website',
      'tools.ethics': 'Use security tools only on systems you own or are explicitly authorized to test.',
      'level.1': 'Beginner',
      'level.2': 'Intermediate',
      'level.3': 'Advanced',

      'lab.kicker': '04 // Interactive Lab',
      'lab.title': 'Network Lab',
      'lab.sub': 'Learn how networks work, then explore an interactive topology — click any device to inspect it.',
      'lab.concepts': 'Core Concepts',
      'lab.conceptTabs': 'Network concepts',
      'lab.example': 'Example',
      'lab.topology': 'Interactive Network Topology',
      'lab.hint': 'Click a device to inspect it',
      'lab.infoTitle': 'Device Inspector',
      'lab.infoEmpty': 'Select a device in the diagram to view its role, addressing and security notes.',
      'lab.addr': 'Demo address',
      'lab.layer': 'OSI layer',
      'lab.links': 'Connected to',
      'lab.security': 'Security notes',
      'lab.legendWired': 'Wired link',
      'lab.legendWireless': 'Wireless link',
      'lab.legendPacket': 'Data packet',
      'lab.analyzer': 'IPv4 Subnet Analyzer',
      'lab.analyzerDesc': 'Enter an IPv4 address with a CIDR prefix to calculate its network details. Everything is computed locally in your browser.',
      'lab.analyzerLabel': 'IPv4 address with CIDR prefix',
      'lab.analyze': 'Analyze',
      'lab.network': 'Network',
      'lab.broadcast': 'Broadcast',
      'lab.mask': 'Subnet mask',
      'lab.hosts': 'Usable hosts',
      'lab.range': 'Host range',
      'lab.class': 'Class',
      'lab.scope': 'Scope',
      'lab.private': 'Private (RFC 1918)',
      'lab.public': 'Public',
      'lab.loopback': 'Loopback',
      'lab.linklocal': 'Link-local',
      'lab.cgnat': 'Shared (CGNAT)',
      'lab.doc': 'Documentation (TEST-NET)',
      'lab.multicast': 'Multicast',
      'lab.reserved': 'Reserved',
      'lab.invalid': 'Invalid input. Use a format such as 192.168.1.10/24',

      'academy.kicker': '06 // Learning Paths',
      'academy.title': 'Learning Academy',
      'academy.sub': 'Structured tracks from fundamentals to SOC operations. Progress is demo data saved only in your browser.',
      'academy.search': 'Search courses and lessons…',
      'academy.searchLabel': 'Search courses and lessons',
      'academy.lessons': 'lessons',
      'academy.hours': 'hours',
      'academy.progress': 'Progress',
      'academy.view': 'View Course',
      'academy.matches': 'matching lessons',
      'academy.empty': 'No courses or lessons match your search.',
      'academy.count': 'courses shown',
      'academy.curriculum': 'Curriculum',
      'academy.markHint': 'Click a lesson to mark it complete (demo — stored locally).',
      'academy.reset': 'Reset progress',

      'dash.kicker': '08 // Security Operations',
      'dash.title': 'Security Dashboard',
      'dash.sub': 'A SOC-style dashboard that visualizes security operations in real time.',
      'dash.demo': 'Demo data · Simulated',
      'dash.demoNote': 'All values and events on this dashboard are randomly generated for education. No real devices or networks are being monitored.',
      'dash.overview': 'Security Overview',
      'dash.score': 'Security Score',
      'dash.blocked': 'Threats Blocked',
      'dash.alerts': 'Active Alerts',
      'dash.online': 'Systems Online',
      'dash.vsLast': 'vs last week',
      'dash.today': 'today',
      'dash.needReview': 'need review',
      'dash.inMaint': 'in maintenance',
      'dash.network': 'Network Status',
      'dash.traffic': 'Network Traffic (Mbps)',
      'dash.inbound': 'Inbound',
      'dash.outbound': 'Outbound',
      'dash.stats': 'Threat Statistics · 7 days',
      'dash.detected': 'Detected',
      'dash.mitigated': 'Mitigated',
      'dash.categories': 'Threat Categories',
      'dash.events': 'Security Events',
      'dash.monitoring': 'System Monitoring',
      'dash.logs': 'Activity Logs',
      'dash.cpu': 'CPU',
      'dash.memory': 'Memory',
      'dash.disk': 'Disk',
      'dash.bandwidth': 'Bandwidth',
      'dash.uptime': 'Uptime',
      'dash.pause': 'Pause feed',
      'dash.resume': 'Resume feed',
      'dash.live': 'Live demo',
      'dash.noChart': 'Charts need an internet connection to load Chart.js.',
      'status.online': 'Online',
      'status.warning': 'Warning',
      'status.maintenance': 'Maintenance',
      'sev.critical': 'Critical',
      'sev.high': 'High',
      'sev.medium': 'Medium',
      'sev.low': 'Low',
      'cat.malware': 'Malware',
      'cat.phishing': 'Phishing',
      'cat.ddos': 'DDoS',
      'cat.brute': 'Brute Force',
      'cat.web': 'Web Attacks',
      'cat.other': 'Other',
      'days': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],

      'term.kicker': '09 // Hands-on',
      'term.title': 'Terminal Simulator',
      'term.sub': 'A safe, browser-only Linux-style shell. Nothing is executed on your system — type help to begin.',
      'term.input': 'Terminal command input',
      'term.try': 'Try:',

      'about.kicker': '10 // Who We Are',
      'about.title': 'About Us',
      'about.lead': 'CYBER SECURITY MHK is an independent educational platform built to make cybersecurity approachable. We combine clear explanations, interactive labs and realistic — but simulated — SOC experiences so learners can build real skills safely and ethically.',
      'about.stat1': 'Core topics',
      'about.stat2': 'Professional tools',
      'about.stat3': 'Learning tracks',
      'about.stat4': 'Ethical & defensive',
      'about.missionT': 'Our Mission',
      'about.mission': 'Make high-quality cybersecurity education accessible to everyone, in both Arabic and English.',
      'about.visionT': 'Our Vision',
      'about.vision': 'A generation of defenders who protect the digital world with knowledge, skill and integrity.',
      'about.valuesT': 'Our Values',
      'about.values': 'Ethics first, hands-on learning, clarity over complexity and continuous improvement.',
      'about.p1T': 'Learn',
      'about.p1': 'Structured paths from zero to SOC-ready.',
      'about.p2T': 'Practice',
      'about.p2': 'Safe simulators and interactive labs.',
      'about.p3T': 'Defend',
      'about.p3': 'A defensive mindset in every lesson.',
      'about.p4T': 'Act Ethically',
      'about.p4': 'Legal, authorized and responsible — always.',

      'contact.kicker': '11 // Get in Touch',
      'contact.title': 'Contact',
      'contact.sub': 'Questions, suggestions or collaboration ideas? Send us a message.',
      'contact.name': 'Full name',
      'contact.email': 'Email address',
      'contact.subject': 'Subject',
      'contact.message': 'Message',
      'contact.namePh': 'Your name',
      'contact.emailPh': 'you@example.com',
      'contact.subjectPh': 'What is this about?',
      'contact.messagePh': 'Write your message…',
      'contact.send': 'Send Message',
      'contact.sending': 'Encrypting…',
      'contact.errName': 'Please enter at least 2 characters.',
      'contact.errEmail': 'Please enter a valid email address.',
      'contact.errSubject': 'Please enter at least 3 characters.',
      'contact.errMessage': 'Your message must be between 10 and 1000 characters.',
      'contact.successT': 'Message validated',
      'contact.success': 'Thank you! Your message passed all checks. This is a demo form — no data was sent to any server.',
      'contact.another': 'Send another message',
      'contact.infoT': 'Secure Channel',
      'contact.info1T': 'Learning support',
      'contact.info1': 'Questions about courses, labs and learning paths.',
      'contact.info2T': 'Content suggestions',
      'contact.info2': 'Ideas for new topics, tools or lessons.',
      'contact.info3T': 'Privacy first',
      'contact.info3': 'This demo form validates input in your browser only and stores nothing.',

      'footer.desc': 'An educational platform for learning cybersecurity the right way — legally, ethically and hands-on.',
      'footer.platform': 'Platform',
      'footer.learn': 'Learn',
      'footer.resources': 'Trusted Resources',
      'footer.about': 'About Us',
      'footer.terminal': 'Terminal Simulator',
      'footer.rights': 'All rights reserved.',
      'footer.note': 'Educational content only · Dashboard data is simulated.',

      'toast.lang': 'Language switched to English',
      'toast.soundOn': 'Sound effects on',
      'toast.soundOff': 'Sound effects off',
      'toast.motionOn': 'Animations enabled',
      'toast.motionOff': 'Reduced motion enabled',
      'toast.reset': 'Course progress reset',
      'toast.lesson': 'Progress saved'
    },

    ar: {
      'meta.title': 'CYBER SECURITY MHK — أمّن العالم الرقمي',
      'ui.skip': 'انتقل إلى المحتوى الرئيسي',
      'nav.label': 'التنقل الرئيسي',
      'nav.home': 'الرئيسية',
      'nav.cyber': 'الأمن السيبراني',
      'nav.hacking': 'الاختراق الأخلاقي',
      'nav.tools': 'الأدوات',
      'nav.lab': 'مختبر الشبكات',
      'nav.academy': 'الأكاديمية',
      'nav.dashboard': 'لوحة التحكم',
      'nav.contact': 'تواصل معنا',

      'ui.search': 'البحث في المنصة',
      'ui.searchPlaceholder': 'ابحث عن المواضيع والأدوات والدورات والدروس…',
      'ui.searchHint': 'Esc للإغلاق · ↑ ↓ للتنقل · Enter للفتح',
      'ui.searchEmpty': 'لا توجد نتائج. جرّب كلمة أخرى.',
      'ui.searchStart': 'ابدأ الكتابة للبحث في المنصة بالكامل.',
      'ui.langToggle': 'تبديل اللغة إلى الإنجليزية',
      'ui.langLabel': 'EN',
      'ui.sound': 'تشغيل أو إيقاف المؤثرات الصوتية',
      'ui.soundLabel': 'المؤثرات الصوتية',
      'ui.motion': 'تشغيل أو إيقاف الحركات',
      'ui.motionLabel': 'الحركات',
      'ui.menu': 'فتح القائمة',
      'ui.close': 'إغلاق',
      'ui.backTop': 'العودة إلى الأعلى',
      'ui.learnMore': 'اعرف المزيد',
      'ui.details': 'عرض التفاصيل',
      'ui.all': 'الكل',
      'ui.keyPoints': 'نقاط أساسية',
      'ui.localTime': 'الوقت المحلي',

      'search.topic': 'موضوع',
      'search.module': 'وحدة',
      'search.tool': 'أداة',
      'search.concept': 'مفهوم',
      'search.device': 'جهاز',
      'search.course': 'دورة',
      'search.lesson': 'درس',
      'search.section': 'قسم',

      'loader.status': 'جارٍ تحميل CYBER SECURITY MHK',
      'loader.skip': 'انقر للتخطي',

      'hero.badge': 'منصة تعليمية بمستوى مراكز العمليات الأمنية',
      'hero.title1': 'أمّن',
      'hero.title2': 'العالم الرقمي.',
      'hero.desc': 'CYBER SECURITY MHK منصة تعليمية للأمن السيبراني. تعلّم الأمن الدفاعي، واستكشف الأدوات الاحترافية، وجرّب مختبر الشبكات التفاعلي، وتعرّف على طريقة تفكير مراكز العمليات الأمنية — كل ذلك في مكان واحد.',
      'hero.explore': 'استكشف المنصة',
      'hero.start': 'ابدأ التعلّم',
      'hero.stat1': 'مسارات تعليمية',
      'hero.stat2': 'أدوات أمنية',
      'hero.stat3': 'درساً',
      'hero.scroll': 'مرّر',
      'hud.status': 'حالة النظام',
      'hud.secure': 'آمن',
      'hud.threat': 'مستوى التهديد',
      'hud.low': 'منخفض',
      'hud.uplink': 'الاتصال',
      'hud.encrypted': 'مشفّر · AES-256',
      'hud.demo': 'طرفية تجريبية',

      'filter.fundamentals': 'الأساسيات',
      'filter.domains': 'مجالات الأمن',
      'filter.threats': 'التهديدات',
      'filter.label': 'تصفية البطاقات',

      'cyber.kicker': '01 // الأساسيات',
      'cyber.title': 'الأمن السيبراني',
      'cyber.sub': 'المفاهيم الأساسية ومجالات الأمن وأكثر التهديدات شيوعاً — بشرح واضح.',

      'hack.kicker': '02 // عقلية دفاعية',
      'hack.title': 'الاختراق الأخلاقي',
      'hack.sub': 'افهم كيف يُختبر الأمان — بشكل قانوني ومسؤول ومن أجل أنظمة أقوى.',
      'hack.noticeTitle': 'بيئات مصرّح بها فقط',
      'hack.notice': 'كل المحتوى هنا تعليمي ودفاعي. لا تختبر إلا الأنظمة التي تملكها أو لديك تصريح كتابي صريح باختبارها. الوصول غير المصرّح به إلى الأنظمة الحاسوبية مخالف للقانون.',
      'hack.tabs': 'وحدات الاختراق الأخلاقي',
      'hack.module': 'الوحدة',
      'hack.phases': 'مراحل المهمة',
      'hack.owaspLink': 'اقرأ قائمة OWASP Top 10 الرسمية',

      'tools.kicker': '03 // الترسانة',
      'tools.title': 'أدوات الأمن السيبراني',
      'tools.sub': 'مكتبة مختارة من الأدوات المعتمدة التي يستخدمها محترفو الأمن.',
      'tools.search': 'ابحث عن أداة…',
      'tools.searchLabel': 'البحث في الأدوات',
      'tools.empty': 'لا توجد أدوات تطابق البحث أو التصفية.',
      'tools.count': 'أداة معروضة',
      'tools.function': 'الوظيفة الأساسية',
      'tools.difficulty': 'مستوى الصعوبة',
      'tools.license': 'الترخيص',
      'tools.platform': 'المنصة',
      'tools.uses': 'الاستخدامات الشائعة',
      'tools.official': 'الموقع الرسمي',
      'tools.ethics': 'استخدم الأدوات الأمنية فقط على الأنظمة التي تملكها أو المصرّح لك صراحةً باختبارها.',
      'level.1': 'مبتدئ',
      'level.2': 'متوسط',
      'level.3': 'متقدم',

      'lab.kicker': '04 // مختبر تفاعلي',
      'lab.title': 'مختبر الشبكات',
      'lab.sub': 'تعلّم كيف تعمل الشبكات، ثم استكشف مخططاً تفاعلياً — انقر على أي جهاز لفحصه.',
      'lab.concepts': 'المفاهيم الأساسية',
      'lab.conceptTabs': 'مفاهيم الشبكات',
      'lab.example': 'مثال',
      'lab.topology': 'مخطط الشبكة التفاعلي',
      'lab.hint': 'انقر على جهاز لفحصه',
      'lab.infoTitle': 'فاحص الأجهزة',
      'lab.infoEmpty': 'اختر جهازاً من المخطط لعرض دوره وعنوانه وملاحظاته الأمنية.',
      'lab.addr': 'عنوان تجريبي',
      'lab.layer': 'طبقة OSI',
      'lab.links': 'متصل بـ',
      'lab.security': 'ملاحظات أمنية',
      'lab.legendWired': 'اتصال سلكي',
      'lab.legendWireless': 'اتصال لاسلكي',
      'lab.legendPacket': 'حزمة بيانات',
      'lab.analyzer': 'محلّل الشبكات الفرعية IPv4',
      'lab.analyzerDesc': 'أدخل عنوان IPv4 مع بادئة CIDR لحساب تفاصيل الشبكة. تتم جميع العمليات محلياً داخل متصفحك.',
      'lab.analyzerLabel': 'عنوان IPv4 مع بادئة CIDR',
      'lab.analyze': 'تحليل',
      'lab.network': 'عنوان الشبكة',
      'lab.broadcast': 'عنوان البث',
      'lab.mask': 'قناع الشبكة',
      'lab.hosts': 'الأجهزة المتاحة',
      'lab.range': 'نطاق الأجهزة',
      'lab.class': 'الفئة',
      'lab.scope': 'النطاق',
      'lab.private': 'خاص (RFC 1918)',
      'lab.public': 'عام',
      'lab.loopback': 'استرجاع (Loopback)',
      'lab.linklocal': 'محلي للرابط',
      'lab.cgnat': 'مشترك (CGNAT)',
      'lab.doc': 'مخصص للتوثيق (TEST-NET)',
      'lab.multicast': 'بث متعدد',
      'lab.reserved': 'محجوز',
      'lab.invalid': 'إدخال غير صالح. استخدم صيغة مثل 192.168.1.10/24',

      'academy.kicker': '06 // مسارات التعلّم',
      'academy.title': 'أكاديمية التعلّم',
      'academy.sub': 'مسارات منظمة من الأساسيات حتى عمليات مراكز الأمن. نسب التقدم بيانات تجريبية تُحفظ في متصفحك فقط.',
      'academy.search': 'ابحث في الدورات والدروس…',
      'academy.searchLabel': 'البحث في الدورات والدروس',
      'academy.lessons': 'دروس',
      'academy.hours': 'ساعة',
      'academy.progress': 'التقدم',
      'academy.view': 'عرض الدورة',
      'academy.matches': 'دروس مطابقة',
      'academy.empty': 'لا توجد دورات أو دروس تطابق بحثك.',
      'academy.count': 'دورة معروضة',
      'academy.curriculum': 'المنهج',
      'academy.markHint': 'انقر على أي درس لتحديده كمكتمل (تجريبي — يُحفظ محلياً).',
      'academy.reset': 'إعادة ضبط التقدم',

      'dash.kicker': '08 // العمليات الأمنية',
      'dash.title': 'لوحة التحكم الأمنية',
      'dash.sub': 'لوحة بأسلوب مراكز العمليات الأمنية تعرض العمليات الأمنية بصرياً بشكل حي.',
      'dash.demo': 'بيانات تجريبية · محاكاة',
      'dash.demoNote': 'جميع القيم والأحداث في هذه اللوحة مولّدة عشوائياً لأغراض تعليمية، ولا تتم مراقبة أي أجهزة أو شبكات حقيقية.',
      'dash.overview': 'نظرة عامة على الأمان',
      'dash.score': 'مؤشر الأمان',
      'dash.blocked': 'تهديدات محظورة',
      'dash.alerts': 'تنبيهات نشطة',
      'dash.online': 'أنظمة متصلة',
      'dash.vsLast': 'مقارنة بالأسبوع الماضي',
      'dash.today': 'اليوم',
      'dash.needReview': 'تحتاج مراجعة',
      'dash.inMaint': 'قيد الصيانة',
      'dash.network': 'حالة الشبكة',
      'dash.traffic': 'حركة الشبكة (ميغابت/ث)',
      'dash.inbound': 'وارد',
      'dash.outbound': 'صادر',
      'dash.stats': 'إحصائيات التهديدات · 7 أيام',
      'dash.detected': 'مكتشفة',
      'dash.mitigated': 'تمت معالجتها',
      'dash.categories': 'فئات التهديدات',
      'dash.events': 'الأحداث الأمنية',
      'dash.monitoring': 'مراقبة النظام',
      'dash.logs': 'سجل النشاطات',
      'dash.cpu': 'المعالج',
      'dash.memory': 'الذاكرة',
      'dash.disk': 'التخزين',
      'dash.bandwidth': 'عرض النطاق',
      'dash.uptime': 'مدة التشغيل',
      'dash.pause': 'إيقاف التحديث',
      'dash.resume': 'استئناف التحديث',
      'dash.live': 'عرض حي تجريبي',
      'dash.noChart': 'تحتاج الرسوم البيانية إلى اتصال بالإنترنت لتحميل Chart.js.',
      'status.online': 'متصل',
      'status.warning': 'تحذير',
      'status.maintenance': 'صيانة',
      'sev.critical': 'حرج',
      'sev.high': 'عالٍ',
      'sev.medium': 'متوسط',
      'sev.low': 'منخفض',
      'cat.malware': 'برمجيات خبيثة',
      'cat.phishing': 'تصيّد احتيالي',
      'cat.ddos': 'حجب الخدمة',
      'cat.brute': 'تخمين كلمات المرور',
      'cat.web': 'هجمات الويب',
      'cat.other': 'أخرى',
      'days': ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],

      'term.kicker': '09 // تطبيق عملي',
      'term.title': 'محاكي الطرفية',
      'term.sub': 'طرفية آمنة بأسلوب لينكس تعمل داخل المتصفح فقط، ولا يُنفَّذ أي أمر على جهازك — اكتب help للبدء.',
      'term.input': 'حقل إدخال أوامر الطرفية',
      'term.try': 'جرّب:',

      'about.kicker': '10 // من نحن',
      'about.title': 'من نحن',
      'about.lead': 'CYBER SECURITY MHK منصة تعليمية مستقلة تهدف إلى تبسيط الأمن السيبراني. نجمع بين الشرح الواضح والمختبرات التفاعلية وتجارب مراكز العمليات الأمنية الواقعية — لكن المُحاكاة — ليكتسب المتعلمون مهارات حقيقية بأمان وبشكل أخلاقي.',
      'about.stat1': 'موضوعات أساسية',
      'about.stat2': 'أدوات احترافية',
      'about.stat3': 'مسارات تعليمية',
      'about.stat4': 'أخلاقي ودفاعي',
      'about.missionT': 'رسالتنا',
      'about.mission': 'إتاحة تعليم عالي الجودة في الأمن السيبراني للجميع باللغتين العربية والإنجليزية.',
      'about.visionT': 'رؤيتنا',
      'about.vision': 'جيل من المدافعين يحمي العالم الرقمي بالمعرفة والمهارة والنزاهة.',
      'about.valuesT': 'قيمنا',
      'about.values': 'الأخلاق أولاً، والتعلّم التطبيقي، والوضوح بدل التعقيد، والتطوير المستمر.',
      'about.p1T': 'تعلّم',
      'about.p1': 'مسارات منظمة من الصفر حتى الجاهزية للعمل في مراكز الأمن.',
      'about.p2T': 'تدرّب',
      'about.p2': 'محاكيات آمنة ومختبرات تفاعلية.',
      'about.p3T': 'دافع',
      'about.p3': 'عقلية دفاعية في كل درس.',
      'about.p4T': 'التزم بالأخلاق',
      'about.p4': 'قانوني ومصرّح به ومسؤول — دائماً.',

      'contact.kicker': '11 // تواصل معنا',
      'contact.title': 'تواصل معنا',
      'contact.sub': 'لديك سؤال أو اقتراح أو فكرة للتعاون؟ أرسل لنا رسالة.',
      'contact.name': 'الاسم الكامل',
      'contact.email': 'البريد الإلكتروني',
      'contact.subject': 'الموضوع',
      'contact.message': 'الرسالة',
      'contact.namePh': 'اكتب اسمك',
      'contact.emailPh': 'you@example.com',
      'contact.subjectPh': 'ما موضوع رسالتك؟',
      'contact.messagePh': 'اكتب رسالتك…',
      'contact.send': 'إرسال الرسالة',
      'contact.sending': 'جارٍ التشفير…',
      'contact.errName': 'يرجى إدخال حرفين على الأقل.',
      'contact.errEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
      'contact.errSubject': 'يرجى إدخال 3 أحرف على الأقل.',
      'contact.errMessage': 'يجب أن يتراوح طول الرسالة بين 10 و1000 حرف.',
      'contact.successT': 'تم التحقق من الرسالة',
      'contact.success': 'شكراً لك! اجتازت رسالتك جميع عمليات التحقق. هذا نموذج تجريبي — لم تُرسَل أي بيانات إلى أي خادم.',
      'contact.another': 'إرسال رسالة أخرى',
      'contact.infoT': 'قناة آمنة',
      'contact.info1T': 'دعم التعلّم',
      'contact.info1': 'أسئلة حول الدورات والمختبرات ومسارات التعلّم.',
      'contact.info2T': 'اقتراحات المحتوى',
      'contact.info2': 'أفكار لموضوعات أو أدوات أو دروس جديدة.',
      'contact.info3T': 'الخصوصية أولاً',
      'contact.info3': 'يتحقق هذا النموذج التجريبي من المدخلات داخل متصفحك فقط ولا يخزّن أي شيء.',

      'footer.desc': 'منصة تعليمية لتعلّم الأمن السيبراني بالطريقة الصحيحة — قانونياً وأخلاقياً وعملياً.',
      'footer.platform': 'المنصة',
      'footer.learn': 'تعلّم',
      'footer.resources': 'مصادر موثوقة',
      'footer.about': 'من نحن',
      'footer.terminal': 'محاكي الطرفية',
      'footer.rights': 'جميع الحقوق محفوظة.',
      'footer.note': 'محتوى تعليمي فقط · بيانات لوحة التحكم محاكاة.',

      'toast.lang': 'تم التبديل إلى اللغة العربية',
      'toast.soundOn': 'تم تشغيل المؤثرات الصوتية',
      'toast.soundOff': 'تم إيقاف المؤثرات الصوتية',
      'toast.motionOn': 'تم تفعيل الحركات',
      'toast.motionOff': 'تم تفعيل وضع تقليل الحركة',
      'toast.reset': 'تمت إعادة ضبط تقدم الدورة',
      'toast.lesson': 'تم حفظ التقدم'
    }
  };

  /* ---------------------------------------------------------
     2. CYBER SECURITY TOPICS
     --------------------------------------------------------- */
  const TOPICS = [
    {
      id: 'what', cat: 'fundamentals', icon: 'bi-shield-lock',
      title: { en: 'What is Cyber Security?', ar: 'ما هو الأمن السيبراني؟' },
      short: { en: 'The practice of protecting systems, networks and data from digital attacks, unauthorized access and damage.', ar: 'ممارسة حماية الأنظمة والشبكات والبيانات من الهجمات الرقمية والوصول غير المصرّح به والأضرار.' },
      body: { en: 'Cyber security combines people, processes and technology to keep information safe. Every control is designed around the CIA triad, and strong programs layer several defenses so that a single failure never exposes everything.', ar: 'يجمع الأمن السيبراني بين الأشخاص والعمليات والتقنيات للحفاظ على أمان المعلومات. تُصمَّم جميع الضوابط حول ثلاثية CIA، وتعتمد البرامج القوية على طبقات دفاع متعددة حتى لا يؤدي فشل واحد إلى كشف كل شيء.' },
      points: {
        en: ['Confidentiality — only authorized people can access data', 'Integrity — data stays accurate and unaltered', 'Availability — systems are reachable when needed', 'Defense in depth — multiple layers of protection'],
        ar: ['السرية — لا يصل إلى البيانات إلا المصرّح لهم', 'السلامة — تبقى البيانات دقيقة ودون تعديل', 'التوافر — تكون الأنظمة متاحة عند الحاجة', 'الدفاع المتعمق — طبقات حماية متعددة']
      }
    },
    {
      id: 'network', cat: 'domains', icon: 'bi-hdd-network',
      title: { en: 'Network Security', ar: 'أمن الشبكات' },
      short: { en: 'Protects the integrity and usability of networks using firewalls, segmentation, IDS/IPS and secure protocols.', ar: 'يحمي سلامة الشبكات وقابليتها للاستخدام عبر الجدران النارية وتقسيم الشبكة وأنظمة كشف التسلل ومنعه والبروتوكولات الآمنة.' },
      body: { en: 'Network security controls who and what can communicate. It inspects traffic, separates sensitive zones and detects suspicious behavior before it can spread across the environment.', ar: 'يتحكم أمن الشبكات في من وما الذي يمكنه التواصل عبر الشبكة، فيفحص حركة البيانات ويفصل المناطق الحساسة ويكتشف السلوك المريب قبل أن ينتشر في البيئة.' },
      points: {
        en: ['Firewalls and access control lists', 'Network segmentation and VLANs', 'Intrusion detection & prevention (IDS/IPS)', 'VPNs and encrypted protocols'],
        ar: ['الجدران النارية وقوائم التحكم في الوصول', 'تقسيم الشبكة والشبكات الافتراضية VLAN', 'كشف التسلل ومنعه (IDS/IPS)', 'الشبكات الافتراضية الخاصة VPN والبروتوكولات المشفرة']
      }
    },
    {
      id: 'information', cat: 'domains', icon: 'bi-file-earmark-lock',
      title: { en: 'Information Security', ar: 'أمن المعلومات' },
      short: { en: 'Safeguards data in every form — digital or physical — throughout its entire lifecycle.', ar: 'يحمي البيانات بجميع أشكالها، الرقمية أو المادية، طوال دورة حياتها.' },
      body: { en: 'Information security focuses on the data itself: how it is classified, who may read or change it, how it is encrypted and how it is retained or securely destroyed.', ar: 'يركز أمن المعلومات على البيانات نفسها: كيف تُصنَّف، ومن يحق له قراءتها أو تعديلها، وكيف تُشفَّر، وكيف تُحفظ أو تُتلف بشكل آمن.' },
      points: {
        en: ['Data classification and labeling', 'Encryption at rest and in transit', 'Least-privilege access control', 'Backup, retention and secure disposal'],
        ar: ['تصنيف البيانات ووسمها', 'التشفير أثناء التخزين والنقل', 'التحكم في الوصول بمبدأ أقل الصلاحيات', 'النسخ الاحتياطي والاحتفاظ والإتلاف الآمن']
      }
    },
    {
      id: 'application', cat: 'domains', icon: 'bi-code-slash',
      title: { en: 'Application Security', ar: 'أمن التطبيقات' },
      short: { en: 'Builds security into software from design to deployment so flaws are prevented, not patched later.', ar: 'يدمج الأمان في البرمجيات من التصميم حتى النشر لمنع الثغرات بدلاً من ترقيعها لاحقاً.' },
      body: { en: 'Many breaches exploit application weaknesses. Secure design, careful coding and continuous testing reduce the attack surface of every release.', ar: 'تستغل كثير من الاختراقات نقاط ضعف في التطبيقات، ويقلل التصميم الآمن والبرمجة الدقيقة والاختبار المستمر من سطح الهجوم في كل إصدار.' },
      points: {
        en: ['Secure coding standards', 'Input validation and output encoding', 'Code review, SAST and DAST', 'Dependency and supply-chain management'],
        ar: ['معايير البرمجة الآمنة', 'التحقق من المدخلات وترميز المخرجات', 'مراجعة الشيفرة والاختبار الثابت والديناميكي (SAST/DAST)', 'إدارة المكتبات وسلسلة التوريد البرمجية']
      }
    },
    {
      id: 'cloud', cat: 'domains', icon: 'bi-cloud-check',
      title: { en: 'Cloud Security', ar: 'أمن السحابة' },
      short: { en: 'Protects data, applications and infrastructure on cloud platforms under the shared responsibility model.', ar: 'يحمي البيانات والتطبيقات والبنية التحتية على المنصات السحابية وفق نموذج المسؤولية المشتركة.' },
      body: { en: 'Cloud providers secure the underlying infrastructure, while customers must secure their identities, configurations and data. Misconfiguration is one of the most common causes of cloud incidents.', ar: 'يؤمّن مزودو الخدمات السحابية البنية التحتية الأساسية، بينما يجب على العملاء تأمين الهويات والإعدادات والبيانات. ويُعد سوء الإعداد من أكثر أسباب الحوادث السحابية شيوعاً.' },
      points: {
        en: ['Shared responsibility model', 'Identity & Access Management (IAM)', 'Continuous configuration monitoring', 'Encryption and key management'],
        ar: ['نموذج المسؤولية المشتركة', 'إدارة الهوية والوصول (IAM)', 'المراقبة المستمرة للإعدادات', 'التشفير وإدارة المفاتيح']
      }
    },
    {
      id: 'malware', cat: 'threats', icon: 'bi-bug',
      title: { en: 'Malware', ar: 'البرمجيات الخبيثة' },
      short: { en: 'Malicious software — viruses, worms, trojans, spyware — built to damage systems or steal data.', ar: 'برمجيات ضارة مثل الفيروسات والديدان وأحصنة طروادة وبرامج التجسس، صُممت لإتلاف الأنظمة أو سرقة البيانات.' },
      body: { en: 'Malware spreads through infected attachments, malicious downloads, removable media and unpatched software. Layered defenses and good habits stop most infections.', ar: 'تنتشر البرمجيات الخبيثة عبر المرفقات المصابة والتنزيلات الضارة والوسائط القابلة للإزالة والبرامج غير المحدّثة، وتوقف الدفاعات المتعددة والعادات الجيدة معظم الإصابات.' },
      points: {
        en: ['Types: virus, worm, trojan, spyware, rootkit', 'Keep systems and software patched', 'Use reputable endpoint protection (EDR / AV)', 'Never run files from unknown sources'],
        ar: ['الأنواع: فيروس، دودة، حصان طروادة، برامج تجسس، Rootkit', 'حافظ على تحديث الأنظمة والبرامج', 'استخدم حلول حماية موثوقة للأجهزة (EDR / AV)', 'لا تشغّل ملفات من مصادر مجهولة']
      }
    },
    {
      id: 'phishing', cat: 'threats', icon: 'bi-envelope-exclamation',
      title: { en: 'Phishing', ar: 'التصيّد الاحتيالي' },
      short: { en: 'Deceptive messages that trick people into revealing credentials or clicking malicious links.', ar: 'رسائل مخادعة تستدرج الأشخاص للكشف عن بيانات الدخول أو النقر على روابط ضارة.' },
      body: { en: 'Phishing imitates trusted brands, colleagues or services. It relies on urgency and fear, and arrives by email, SMS (smishing) or voice calls (vishing).', ar: 'ينتحل التصيّد الاحتيالي صفة جهات أو زملاء أو خدمات موثوقة، ويعتمد على الاستعجال والتخويف، ويصل عبر البريد الإلكتروني أو الرسائل النصية أو المكالمات الهاتفية.' },
      points: {
        en: ['Inspect the sender address and link targets', 'Be suspicious of urgency and pressure', 'Enable MFA to limit stolen-password damage', 'Report suspicious messages to your security team'],
        ar: ['افحص عنوان المرسل ووجهة الروابط', 'احذر من رسائل الاستعجال والضغط', 'فعّل المصادقة متعددة العوامل للحد من ضرر سرقة كلمة المرور', 'أبلغ فريق الأمن عن الرسائل المشبوهة']
      }
    },
    {
      id: 'ransomware', cat: 'threats', icon: 'bi-file-lock2',
      title: { en: 'Ransomware', ar: 'برامج الفدية' },
      short: { en: 'Malware that encrypts files and demands payment, often combined with data theft and extortion.', ar: 'برمجيات خبيثة تشفّر الملفات وتطالب بفدية، وغالباً ما تقترن بسرقة البيانات والابتزاز.' },
      body: { en: 'Ransomware can halt hospitals, factories and governments. Preparation — backups, patching and segmentation — is far cheaper than recovery.', ar: 'قد تشلّ برامج الفدية المستشفيات والمصانع والحكومات، والاستعداد المسبق عبر النسخ الاحتياطي والتحديث وتقسيم الشبكة أقل تكلفة بكثير من التعافي.' },
      points: {
        en: ['Offline, tested backups (3-2-1 rule)', 'Patch internet-facing services quickly', 'Segment networks to limit spread', 'Maintain and rehearse an incident response plan'],
        ar: ['نسخ احتياطية غير متصلة ومختبرة (قاعدة 3-2-1)', 'تحديث الخدمات المكشوفة على الإنترنت بسرعة', 'تقسيم الشبكة للحد من الانتشار', 'إعداد خطة استجابة للحوادث والتدرّب عليها']
      }
    },
    {
      id: 'social', cat: 'threats', icon: 'bi-people',
      title: { en: 'Social Engineering', ar: 'الهندسة الاجتماعية' },
      short: { en: 'Manipulating human trust and emotion to bypass technical security controls.', ar: 'التلاعب بثقة الإنسان ومشاعره لتجاوز الضوابط الأمنية التقنية.' },
      body: { en: 'Attackers pose as IT staff, suppliers or executives to obtain access. Verification procedures and a culture that encourages questions are the best defense.', ar: 'ينتحل المهاجمون صفة موظفي الدعم الفني أو الموردين أو المديرين للحصول على الوصول، وأفضل دفاع هو إجراءات التحقق وثقافة تشجّع على السؤال.' },
      points: {
        en: ['Pretexting, baiting, tailgating and vishing', 'Verify identities through a separate channel', 'Regular security awareness training', 'Encourage reporting without blame'],
        ar: ['الذرائع الكاذبة والإغراء والتتبع الجسدي والتصيّد الصوتي', 'تحقّق من الهوية عبر قناة منفصلة', 'تدريب دوري على الوعي الأمني', 'شجّع الإبلاغ دون لوم']
      }
    }
  ];

  /* ---------------------------------------------------------
     3. ETHICAL HACKING MODULES
     --------------------------------------------------------- */
  const HACK_MODULES = [
    {
      id: 'intro', icon: 'bi-mortarboard', accent: 'var(--green)',
      title: { en: 'Introduction to Ethical Hacking', ar: 'مقدمة في الاختراق الأخلاقي' },
      body: { en: 'Ethical hacking is the authorized practice of testing systems to find weaknesses before criminals do. Ethical hackers work within a legal scope, document every step and report findings responsibly so they can be fixed.', ar: 'الاختراق الأخلاقي ممارسة مصرّح بها لاختبار الأنظمة واكتشاف نقاط ضعفها قبل أن يستغلها المجرمون. يعمل المخترق الأخلاقي ضمن نطاق قانوني محدد، ويوثّق كل خطوة، ويبلغ عن النتائج بمسؤولية حتى يتم إصلاحها.' },
      points: {
        en: ['Obtain written authorization before any test', 'Agree on scope and rules of engagement', 'Handle all findings confidentially', 'Report responsibly and support remediation'],
        ar: ['الحصول على تصريح كتابي قبل أي اختبار', 'الاتفاق على النطاق وقواعد الاشتباك', 'التعامل مع جميع النتائج بسرية تامة', 'الإبلاغ بمسؤولية ودعم المعالجة']
      }
    },
    {
      id: 'red', icon: 'bi-crosshair', accent: 'var(--red)',
      title: { en: 'Red Team', ar: 'الفريق الأحمر' },
      body: { en: 'Red teams emulate real-world adversaries in authorized, goal-driven exercises. Their purpose is not to “win” but to measure how well an organization prevents, detects and responds to realistic attacks.', ar: 'يحاكي الفريق الأحمر الخصوم الحقيقيين في تمارين مصرّح بها وموجهة نحو أهداف محددة، والغاية ليست “الفوز” بل قياس قدرة المؤسسة على منع الهجمات الواقعية واكتشافها والاستجابة لها.' },
      points: {
        en: ['Adversary emulation using frameworks like MITRE ATT&CK', 'Tests people, processes and technology together', 'Objective-based, stealthy engagements', 'Ends with a detailed debrief for defenders'],
        ar: ['محاكاة الخصوم باستخدام أطر مثل MITRE ATT&CK', 'اختبار الأشخاص والعمليات والتقنيات معاً', 'مهام موجهة بالأهداف تعتمد على التخفي', 'تنتهي بجلسة استخلاص مفصّلة لفريق الدفاع']
      }
    },
    {
      id: 'blue', icon: 'bi-shield-check', accent: 'var(--blue)',
      title: { en: 'Blue Team', ar: 'الفريق الأزرق' },
      body: { en: 'Blue teams are the defenders. They monitor systems around the clock, detect and investigate suspicious activity, respond to incidents and continuously harden the environment.', ar: 'الفريق الأزرق هو خط الدفاع؛ يراقب الأنظمة على مدار الساعة، ويكتشف النشاط المريب ويحقق فيه، ويستجيب للحوادث، ويعمل باستمرار على تقوية البيئة.' },
      points: {
        en: ['Security monitoring with a SIEM in the SOC', 'Incident response and recovery', 'Proactive threat hunting', 'System hardening and patch management'],
        ar: ['المراقبة الأمنية عبر SIEM في مركز العمليات', 'الاستجابة للحوادث والتعافي منها', 'البحث الاستباقي عن التهديدات', 'تقوية الأنظمة وإدارة التحديثات']
      }
    },
    {
      id: 'purple', icon: 'bi-intersect', accent: 'var(--purple)',
      title: { en: 'Purple Team', ar: 'الفريق البنفسجي' },
      body: { en: 'Purple teaming turns red and blue into one feedback loop. Attackers share techniques openly while defenders tune detections in real time, so every exercise produces measurable improvements.', ar: 'يحوّل الفريق البنفسجي جهود الفريقين الأحمر والأزرق إلى حلقة تغذية راجعة واحدة؛ إذ يشارك المهاجمون أساليبهم بشفافية بينما يضبط المدافعون آليات الكشف فورياً، فينتج كل تمرين تحسينات قابلة للقياس.' },
      points: {
        en: ['Shared goals between offense and defense', 'Real-time detection tuning', 'Measurable security improvements', 'Continuous knowledge transfer'],
        ar: ['أهداف مشتركة بين الهجوم والدفاع', 'ضبط آليات الكشف في الوقت الفعلي', 'تحسينات أمنية قابلة للقياس', 'نقل مستمر للمعرفة']
      }
    },
    {
      id: 'pentest', icon: 'bi-bullseye', accent: 'var(--amber)',
      title: { en: 'Penetration Testing', ar: 'اختبار الاختراق' },
      body: { en: 'A penetration test is a structured, authorized simulation of attacks against a clearly defined scope. It proves which weaknesses are truly exploitable and explains their business impact so they can be fixed.', ar: 'اختبار الاختراق محاكاة منظمة ومصرّح بها لهجمات على نطاق محدد بوضوح، تثبت أي نقاط الضعف قابلة للاستغلال فعلياً وتوضح أثرها على الأعمال حتى يتم إصلاحها.' },
      steps: {
        en: ['Planning & scoping', 'Reconnaissance', 'Scanning & enumeration', 'Exploitation (in scope only)', 'Reporting', 'Remediation & retest'],
        ar: ['التخطيط وتحديد النطاق', 'الاستطلاع وجمع المعلومات', 'الفحص والحصر', 'الاستغلال (ضمن النطاق فقط)', 'إعداد التقرير', 'المعالجة وإعادة الاختبار']
      }
    },
    {
      id: 'vuln', icon: 'bi-clipboard-data', accent: '#00e0c6',
      title: { en: 'Vulnerability Assessment', ar: 'تقييم الثغرات' },
      body: { en: 'A vulnerability assessment systematically identifies, classifies and prioritizes weaknesses across your assets. It favors breadth over depth and is usually repeated on a regular schedule.', ar: 'يحدد تقييم الثغرات نقاط الضعف في الأصول ويصنفها ويرتبها حسب الأولوية بشكل منهجي، ويركّز على الشمولية أكثر من العمق، وعادةً ما يتكرر وفق جدول دوري.' },
      points: {
        en: ['Asset discovery and inventory', 'Automated and manual scanning', 'Risk scoring with CVSS', 'A prioritized remediation plan'],
        ar: ['اكتشاف الأصول وحصرها', 'الفحص الآلي واليدوي', 'تقييم الخطورة باستخدام CVSS', 'خطة معالجة مرتبة حسب الأولوية']
      }
    },
    {
      id: 'owasp', icon: 'bi-list-ol', accent: 'var(--green)',
      title: { en: 'OWASP Top 10', ar: 'قائمة OWASP Top 10' },
      body: { en: 'The OWASP Top 10 is the industry-standard awareness document for the most critical web application security risks. The list below is the 2021 edition.', ar: 'قائمة OWASP Top 10 هي الوثيقة المرجعية في الصناعة للتوعية بأخطر مخاطر أمن تطبيقات الويب، والقائمة أدناه هي إصدار 2021.' },
      owasp: [
        { code: 'A01', name: { en: 'Broken Access Control', ar: 'كسر التحكم في الوصول' } },
        { code: 'A02', name: { en: 'Cryptographic Failures', ar: 'إخفاقات التشفير' } },
        { code: 'A03', name: { en: 'Injection', ar: 'الحقن' } },
        { code: 'A04', name: { en: 'Insecure Design', ar: 'التصميم غير الآمن' } },
        { code: 'A05', name: { en: 'Security Misconfiguration', ar: 'سوء إعدادات الأمان' } },
        { code: 'A06', name: { en: 'Vulnerable & Outdated Components', ar: 'المكوّنات الضعيفة والقديمة' } },
        { code: 'A07', name: { en: 'Identification & Authentication Failures', ar: 'إخفاقات التعريف والمصادقة' } },
        { code: 'A08', name: { en: 'Software & Data Integrity Failures', ar: 'إخفاقات سلامة البرمجيات والبيانات' } },
        { code: 'A09', name: { en: 'Security Logging & Monitoring Failures', ar: 'إخفاقات التسجيل والمراقبة الأمنية' } },
        { code: 'A10', name: { en: 'Server-Side Request Forgery (SSRF)', ar: 'تزوير الطلبات من جهة الخادم (SSRF)' } }
      ]
    },
    {
      id: 'awareness', icon: 'bi-lightbulb', accent: '#ffd23f',
      title: { en: 'Security Awareness', ar: 'الوعي الأمني' },
      body: { en: 'People are the first line of defense. Awareness programs build everyday habits that stop most attacks before they begin — from spotting phishing to reporting incidents quickly.', ar: 'الإنسان هو خط الدفاع الأول، وتبني برامج التوعية عادات يومية توقف معظم الهجمات قبل أن تبدأ، بدءاً من اكتشاف رسائل التصيّد وحتى الإبلاغ السريع عن الحوادث.' },
      points: {
        en: ['Use strong, unique passwords and a password manager', 'Enable multi-factor authentication everywhere', 'Think before you click links or attachments', 'Keep devices and apps updated', 'Report incidents immediately'],
        ar: ['استخدم كلمات مرور قوية وفريدة مع مدير كلمات مرور', 'فعّل المصادقة متعددة العوامل في كل مكان', 'فكّر قبل النقر على الروابط أو المرفقات', 'حافظ على تحديث الأجهزة والتطبيقات', 'أبلغ عن الحوادث فوراً']
      }
    }
  ];

  /* ---------------------------------------------------------
     4. TOOLS LIBRARY
     --------------------------------------------------------- */
  const TOOL_CATEGORIES = {
    os: { en: 'Operating System', ar: 'نظام تشغيل' },
    recon: { en: 'Reconnaissance', ar: 'الاستطلاع' },
    analysis: { en: 'Traffic Analysis', ar: 'تحليل الحركة' },
    web: { en: 'Web Security', ar: 'أمن الويب' },
    exploit: { en: 'Exploitation', ar: 'الاستغلال' },
    password: { en: 'Password Auditing', ar: 'تدقيق كلمات المرور' },
    wireless: { en: 'Wireless', ar: 'الشبكات اللاسلكية' },
    vuln: { en: 'Vulnerability Scanning', ar: 'فحص الثغرات' },
    ids: { en: 'Intrusion Detection', ar: 'كشف التسلل' }
  };

  const FREE_OSS = { en: 'Free & open source', ar: 'مجاني ومفتوح المصدر' };
  const CROSS = { en: 'Windows, Linux, macOS', ar: 'ويندوز، لينكس، ماك' };

  const TOOLS = [
    {
      id: 'kali', name: 'Kali Linux', cat: 'os', icon: 'bi-pc-display', level: 2,
      url: 'https://www.kali.org/', license: FREE_OSS,
      platform: { en: 'Bare metal, virtual machine, WSL, cloud, ARM', ar: 'تثبيت مباشر، آلة افتراضية، WSL، السحابة، ARM' },
      short: { en: 'A Debian-based Linux distribution maintained by OffSec, pre-loaded with hundreds of security tools.', ar: 'توزيعة لينكس مبنية على Debian تطوّرها OffSec، وتأتي مزودة بمئات الأدوات الأمنية.' },
      func: { en: 'Penetration testing & security research platform', ar: 'منصة لاختبار الاختراق والبحث الأمني' },
      body: { en: 'Kali Linux is a Debian-based distribution maintained by OffSec. It ships with hundreds of preconfigured security tools and is the most common base for learning labs and professional assessments.', ar: 'كالي لينكس توزيعة مبنية على Debian تطوّرها OffSec، وتضم مئات الأدوات الأمنية المهيأة مسبقاً، وهي الأساس الأكثر شيوعاً لمختبرات التعلّم والتقييمات الاحترافية.' },
      uses: { en: ['Building a personal security lab', 'Running authorized penetration tests', 'Digital forensics and research'], ar: ['بناء مختبر أمني شخصي', 'تنفيذ اختبارات اختراق مصرّح بها', 'التحليل الجنائي الرقمي والبحث'] }
    },
    {
      id: 'nmap', name: 'Nmap', cat: 'recon', icon: 'bi-radar', level: 1,
      url: 'https://nmap.org/', license: FREE_OSS, platform: CROSS,
      short: { en: 'An open-source network scanner for host discovery and port and service enumeration.', ar: 'ماسح شبكات مفتوح المصدر لاكتشاف الأجهزة وحصر المنافذ والخدمات.' },
      func: { en: 'Network discovery & security auditing', ar: 'اكتشاف الشبكات والتدقيق الأمني' },
      body: { en: 'Nmap (“Network Mapper”) discovers hosts and services on a network by sending packets and analyzing the responses. Its scripting engine (NSE) extends it for many auditing tasks.', ar: 'يكتشف Nmap (“مخطِّط الشبكة”) الأجهزة والخدمات على الشبكة عبر إرسال الحزم وتحليل الاستجابات، ويوسّع محرك السكربتات NSE قدراته لمهام تدقيق كثيرة.' },
      uses: { en: ['Network inventory and asset discovery', 'Identifying open ports and running services', 'Verifying firewall rules'], ar: ['حصر الشبكة واكتشاف الأصول', 'تحديد المنافذ المفتوحة والخدمات العاملة', 'التحقق من قواعد الجدار الناري'] }
    },
    {
      id: 'wireshark', name: 'Wireshark', cat: 'analysis', icon: 'bi-activity', level: 2,
      url: 'https://www.wireshark.org/', license: FREE_OSS, platform: CROSS,
      short: { en: 'The world’s most popular network protocol analyzer for capturing and inspecting packets.', ar: 'أشهر محلل لبروتوكولات الشبكات في العالم لالتقاط الحزم وفحصها.' },
      func: { en: 'Packet capture & traffic analysis', ar: 'التقاط الحزم وتحليل الحركة' },
      body: { en: 'Wireshark captures network traffic and decodes hundreds of protocols, letting you inspect every packet in detail. It is essential for troubleshooting and for learning how protocols really work.', ar: 'يلتقط Wireshark حركة الشبكة ويفك ترميز مئات البروتوكولات، ما يتيح فحص كل حزمة بالتفصيل، وهو أساسي لاستكشاف الأعطال وفهم طريقة عمل البروتوكولات فعلياً.' },
      uses: { en: ['Troubleshooting network problems', 'Learning protocol internals', 'Investigating suspicious traffic'], ar: ['استكشاف مشكلات الشبكة', 'فهم البنية الداخلية للبروتوكولات', 'التحقيق في الحركة المشبوهة'] }
    },
    {
      id: 'burp', name: 'Burp Suite', cat: 'web', icon: 'bi-globe2', level: 2,
      url: 'https://portswigger.net/burp', platform: CROSS,
      license: { en: 'Community (free) & Professional (commercial)', ar: 'إصدار مجتمعي مجاني وإصدار احترافي تجاري' },
      short: { en: 'An integrated platform by PortSwigger for testing the security of web applications.', ar: 'منصة متكاملة من PortSwigger لاختبار أمان تطبيقات الويب.' },
      func: { en: 'Intercepting proxy & web app testing', ar: 'وسيط اعتراض واختبار تطبيقات الويب' },
      body: { en: 'Burp Suite sits between your browser and a web application as an intercepting proxy, letting testers inspect and modify requests. It includes tools for mapping, scanning and manual testing.', ar: 'يعمل Burp Suite كوسيط اعتراض بين المتصفح وتطبيق الويب، ما يتيح للمختبرين فحص الطلبات وتعديلها، ويضم أدوات لرسم خريطة التطبيق وفحصه واختباره يدوياً.' },
      uses: { en: ['Intercepting and analyzing HTTP traffic', 'Testing authentication and session handling', 'Finding web vulnerabilities in authorized scopes'], ar: ['اعتراض حركة HTTP وتحليلها', 'اختبار المصادقة وإدارة الجلسات', 'اكتشاف ثغرات الويب ضمن نطاقات مصرّح بها'] }
    },
    {
      id: 'metasploit', name: 'Metasploit', cat: 'exploit', icon: 'bi-boxes', level: 3,
      url: 'https://www.metasploit.com/', platform: CROSS,
      license: { en: 'Framework (open source) & Pro (commercial)', ar: 'إطار مفتوح المصدر وإصدار Pro تجاري' },
      short: { en: 'A penetration testing framework for validating vulnerabilities in authorized engagements.', ar: 'إطار لاختبار الاختراق يُستخدم للتحقق من الثغرات ضمن مهام مصرّح بها.' },
      func: { en: 'Vulnerability validation & assessment', ar: 'التحقق من الثغرات وتقييمها' },
      body: { en: 'The Metasploit Framework, developed by Rapid7 and the community, provides a structured way to validate whether vulnerabilities are truly exploitable — strictly within authorized engagements and isolated labs.', ar: 'يوفّر إطار Metasploit، الذي تطوّره Rapid7 والمجتمع، طريقة منظمة للتحقق مما إذا كانت الثغرات قابلة للاستغلال فعلاً — حصرياً ضمن مهام مصرّح بها ومختبرات معزولة.' },
      uses: { en: ['Validating vulnerability findings', 'Demonstrating risk to stakeholders', 'Training in isolated lab environments'], ar: ['التحقق من نتائج فحص الثغرات', 'توضيح المخاطر لأصحاب القرار', 'التدريب في بيئات مختبرية معزولة'] }
    },
    {
      id: 'john', name: 'John the Ripper', cat: 'password', icon: 'bi-key', level: 2,
      url: 'https://www.openwall.com/john/', platform: CROSS,
      license: { en: 'Free & open source (Pro edition available)', ar: 'مجاني ومفتوح المصدر (يتوفر إصدار Pro)' },
      short: { en: 'An open-source password security auditing and recovery tool.', ar: 'أداة مفتوحة المصدر لتدقيق أمان كلمات المرور واستعادتها.' },
      func: { en: 'Password strength auditing', ar: 'تدقيق قوة كلمات المرور' },
      body: { en: 'John the Ripper audits password strength by testing password hashes against wordlists and rules. Organizations use it to find weak passwords before attackers do.', ar: 'يدقق John the Ripper قوة كلمات المرور عبر اختبار قيم التجزئة مقابل قوائم كلمات وقواعد، وتستخدمه المؤسسات لاكتشاف كلمات المرور الضعيفة قبل المهاجمين.' },
      uses: { en: ['Auditing password policy strength', 'Recovering access to your own files', 'Security training labs'], ar: ['تدقيق قوة سياسة كلمات المرور', 'استعادة الوصول إلى ملفاتك الخاصة', 'مختبرات التدريب الأمني'] }
    },
    {
      id: 'aircrack', name: 'Aircrack-ng', cat: 'wireless', icon: 'bi-wifi', level: 3,
      url: 'https://www.aircrack-ng.org/', license: FREE_OSS,
      platform: { en: 'Linux (primary), Windows, macOS', ar: 'لينكس (أساسي)، ويندوز، ماك' },
      short: { en: 'A suite of tools for assessing Wi-Fi network security.', ar: 'مجموعة أدوات لتقييم أمان شبكات Wi-Fi.' },
      func: { en: 'Wireless monitoring, testing & auditing', ar: 'مراقبة الشبكات اللاسلكية واختبارها وتدقيقها' },
      body: { en: 'Aircrack-ng is a suite for monitoring, testing and auditing Wi-Fi security. It requires compatible wireless adapters and must only be used on networks you own or are authorized to test.', ar: 'Aircrack-ng مجموعة أدوات لمراقبة أمان شبكات Wi-Fi واختبارها وتدقيقها، وتتطلب بطاقات لاسلكية متوافقة، ويجب استخدامها فقط على الشبكات التي تملكها أو المصرّح لك باختبارها.' },
      uses: { en: ['Auditing your own Wi-Fi security', 'Capturing wireless traffic for analysis', 'Testing WPA/WPA2 passphrase strength'], ar: ['تدقيق أمان شبكة Wi-Fi الخاصة بك', 'التقاط الحركة اللاسلكية لتحليلها', 'اختبار قوة كلمات مرور WPA/WPA2'] }
    },
    {
      id: 'zap', name: 'OWASP ZAP', cat: 'web', icon: 'bi-lightning-charge', level: 1,
      url: 'https://www.zaproxy.org/', license: FREE_OSS, platform: CROSS,
      short: { en: 'A free, open-source web application security scanner, originally an OWASP flagship project.', ar: 'ماسح مجاني ومفتوح المصدر لأمان تطبيقات الويب، بدأ كمشروع رائد في OWASP.' },
      func: { en: 'Automated & manual web vulnerability scanning', ar: 'فحص آلي ويدوي لثغرات الويب' },
      body: { en: 'ZAP (Zed Attack Proxy) is a beginner-friendly web application scanner. It works as a proxy for manual testing and integrates well into CI/CD pipelines for automated security checks.', ar: 'ZAP (Zed Attack Proxy) ماسح لتطبيقات الويب مناسب للمبتدئين، يعمل كوسيط للاختبار اليدوي ويتكامل بسهولة مع خطوط CI/CD لإجراء فحوصات أمنية آلية.' },
      uses: { en: ['Automated web vulnerability scanning', 'Security testing in CI/CD pipelines', 'Learning web application security'], ar: ['الفحص الآلي لثغرات الويب', 'الاختبار الأمني ضمن خطوط CI/CD', 'تعلّم أمن تطبيقات الويب'] }
    },
    {
      id: 'nessus', name: 'Nessus', cat: 'vuln', icon: 'bi-clipboard2-pulse', level: 1,
      url: 'https://www.tenable.com/products/nessus', platform: CROSS,
      license: { en: 'Commercial (free Essentials edition for limited use)', ar: 'تجاري (يتوفر إصدار Essentials مجاني للاستخدام المحدود)' },
      short: { en: 'A widely used vulnerability scanner developed by Tenable.', ar: 'ماسح ثغرات واسع الانتشار من تطوير Tenable.' },
      func: { en: 'Vulnerability assessment & compliance checks', ar: 'تقييم الثغرات وفحوصات الامتثال' },
      body: { en: 'Nessus scans systems for known vulnerabilities, missing patches and misconfigurations, then ranks findings by severity to guide remediation.', ar: 'يفحص Nessus الأنظمة بحثاً عن الثغرات المعروفة والتحديثات الناقصة وأخطاء الإعداد، ثم يرتب النتائج حسب الخطورة لتوجيه المعالجة.' },
      uses: { en: ['Regular vulnerability assessments', 'Patch and configuration auditing', 'Compliance checks'], ar: ['تقييمات دورية للثغرات', 'تدقيق التحديثات والإعدادات', 'فحوصات الامتثال'] }
    },
    {
      id: 'snort', name: 'Snort', cat: 'ids', icon: 'bi-shield-exclamation', level: 3,
      url: 'https://www.snort.org/', license: FREE_OSS,
      platform: { en: 'Linux, Windows', ar: 'لينكس، ويندوز' },
      short: { en: 'An open-source intrusion prevention system maintained by Cisco.', ar: 'نظام مفتوح المصدر لمنع التسلل تطوّره Cisco.' },
      func: { en: 'Real-time traffic analysis & intrusion detection', ar: 'تحليل الحركة وكشف التسلل في الوقت الفعلي' },
      body: { en: 'Snort analyzes network traffic in real time and matches it against rules to detect — and optionally block — malicious activity. Writing rules is a core skill for detection engineers.', ar: 'يحلل Snort حركة الشبكة في الوقت الفعلي ويطابقها مع قواعد لاكتشاف النشاط الضار ومنعه اختيارياً، وتُعد كتابة القواعد مهارة أساسية لمهندسي الكشف.' },
      uses: { en: ['Network intrusion detection (IDS)', 'Inline intrusion prevention (IPS)', 'Writing custom detection rules'], ar: ['كشف التسلل في الشبكة (IDS)', 'منع التسلل المباشر (IPS)', 'كتابة قواعد كشف مخصصة'] }
    }
  ];

  /* ---------------------------------------------------------
     5. NETWORK LAB
     --------------------------------------------------------- */
  const NET_CONCEPTS = [
    {
      id: 'ip', icon: 'bi-geo-alt', title: { en: 'IP Address', ar: 'عنوان IP' },
      body: { en: 'An IP address is a logical identifier that lets devices find each other across networks. IPv4 uses 32 bits (four octets) while IPv6 uses 128 bits to provide a virtually unlimited address space.', ar: 'عنوان IP معرّف منطقي يتيح للأجهزة العثور على بعضها عبر الشبكات. يستخدم IPv4 طول 32 بت (أربعة أجزاء)، بينما يستخدم IPv6 طول 128 بت لتوفير مساحة عناوين شبه غير محدودة.' },
      points: {
        en: ['Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16', 'The subnet mask separates network and host parts', 'Assigned statically or dynamically via DHCP', 'Works at OSI Layer 3 (Network)'],
        ar: ['النطاقات الخاصة: 10.0.0.0/8 و172.16.0.0/12 و192.168.0.0/16', 'يفصل قناع الشبكة بين جزء الشبكة وجزء الجهاز', 'يُعيَّن يدوياً أو تلقائياً عبر DHCP', 'يعمل في الطبقة الثالثة من OSI (الشبكة)']
      },
      example: 'IPv4   192.168.1.24/24\nMask   255.255.255.0\nIPv6   2001:db8:85a3::8a2e:370:7334'
    },
    {
      id: 'mac', icon: 'bi-cpu', title: { en: 'MAC Address', ar: 'عنوان MAC' },
      body: { en: 'A MAC address is a 48-bit hardware identifier assigned to a network interface. Switches use it to deliver frames to the right device inside a local network.', ar: 'عنوان MAC معرّف مادي بطول 48 بت يُخصَّص لواجهة الشبكة، وتستخدمه المبدّلات لتوصيل الإطارات إلى الجهاز الصحيح داخل الشبكة المحلية.' },
      points: {
        en: ['Written as six hexadecimal pairs', 'The first 24 bits (OUI) identify the manufacturer', 'Only meaningful within the local segment', 'Works at OSI Layer 2 (Data Link)'],
        ar: ['يُكتب على شكل ستة أزواج سداسية عشرية', 'أول 24 بت (OUI) تحدد الشركة المصنّعة', 'له معنى داخل الشبكة المحلية فقط', 'يعمل في الطبقة الثانية من OSI (ربط البيانات)']
      },
      example: '00:1A:2B:3C:4D:5E\n└─ OUI ─┘ └─ NIC ─┘\nvendor     device'
    },
    {
      id: 'ports', icon: 'bi-door-open', title: { en: 'Ports', ar: 'المنافذ' },
      body: { en: 'Ports are numbered endpoints (0–65535) that let one device run many network services at once. Combined with an IP address, a port identifies a specific application.', ar: 'المنافذ نقاط اتصال مرقّمة (0–65535) تتيح لجهاز واحد تشغيل عدة خدمات شبكية في الوقت نفسه، ومع عنوان IP يحدد المنفذ تطبيقاً بعينه.' },
      points: {
        en: ['0–1023: well-known ports', '1024–49151: registered ports', '49152–65535: dynamic / private ports', 'Close every port you do not need'],
        ar: ['0–1023: المنافذ المعروفة', '1024–49151: المنافذ المسجّلة', '49152–65535: المنافذ الديناميكية والخاصة', 'أغلق كل منفذ لا تحتاج إليه']
      },
      example: '22   SSH      53   DNS\n80   HTTP     443  HTTPS\n25   SMTP     3389 RDP'
    },
    {
      id: 'tcpudp', icon: 'bi-arrow-left-right', title: { en: 'TCP / UDP', ar: 'TCP / UDP' },
      body: { en: 'TCP and UDP are transport protocols. TCP is connection-oriented and reliable, using a three-way handshake; UDP is connectionless and faster, which suits real-time traffic.', ar: 'بروتوكولا TCP وUDP من بروتوكولات النقل؛ يعتمد TCP على الاتصال ويضمن الموثوقية عبر المصافحة الثلاثية، بينما UDP لا يعتمد على الاتصال وأسرع، ما يناسب الحركة الفورية.' },
      points: {
        en: ['TCP: ordered, reliable delivery with acknowledgments', 'UDP: low latency, no delivery guarantee', 'TCP examples: web, email, file transfer', 'UDP examples: DNS, VoIP, streaming, gaming'],
        ar: ['TCP: توصيل مرتب وموثوق مع إشعارات استلام', 'UDP: زمن استجابة منخفض دون ضمان للتوصيل', 'أمثلة TCP: الويب والبريد ونقل الملفات', 'أمثلة UDP: DNS والاتصال الصوتي والبث والألعاب']
      },
      example: 'TCP three-way handshake\nClient ──SYN────▶ Server\nClient ◀─SYN/ACK── Server\nClient ──ACK────▶ Server'
    },
    {
      id: 'dns', icon: 'bi-signpost-split', title: { en: 'DNS', ar: 'نظام DNS' },
      body: { en: 'The Domain Name System translates human-friendly names into IP addresses — the phonebook of the internet. Securing it prevents users from being silently redirected to malicious sites.', ar: 'يترجم نظام أسماء النطاقات الأسماء السهلة إلى عناوين IP، فهو دليل هاتف الإنترنت، وتأمينه يمنع إعادة توجيه المستخدمين خفية إلى مواقع ضارة.' },
      points: {
        en: ['Resolvers query root, TLD and authoritative servers', 'Common records: A, AAAA, CNAME, MX, TXT', 'Uses port 53 over UDP and TCP', 'DNSSEC, DoH and DoT improve DNS security'],
        ar: ['يستعلم المحلّل من خوادم الجذر ثم TLD ثم الخادم المرجعي', 'السجلات الشائعة: A وAAAA وCNAME وMX وTXT', 'يستخدم المنفذ 53 عبر UDP وTCP', 'تعزز DNSSEC وDoH وDoT أمان DNS']
      },
      example: 'www.example.com  CNAME  example.com\nexample.com      A      203.0.113.10\n# 203.0.113.0/24 is a documentation range'
    },
    {
      id: 'http', icon: 'bi-globe', title: { en: 'HTTP / HTTPS', ar: 'HTTP / HTTPS' },
      body: { en: 'HTTP is the protocol of the web. HTTPS wraps HTTP in TLS encryption, protecting data from eavesdropping and tampering and proving the server’s identity with certificates.', ar: 'HTTP هو بروتوكول الويب، ويغلّف HTTPS بروتوكول HTTP بتشفير TLS، فيحمي البيانات من التنصت والتلاعب ويثبت هوية الخادم عبر الشهادات الرقمية.' },
      points: {
        en: ['HTTP uses port 80, HTTPS uses port 443', 'TLS provides encryption, integrity and authentication', 'Common methods: GET, POST, PUT, DELETE', 'Always prefer HTTPS and enable HSTS'],
        ar: ['يستخدم HTTP المنفذ 80 وHTTPS المنفذ 443', 'يوفر TLS التشفير والسلامة والمصادقة', 'الطرق الشائعة: GET وPOST وPUT وDELETE', 'فضّل HTTPS دائماً وفعّل HSTS']
      },
      example: 'GET /index.html HTTP/1.1\nHost: www.example.com\n\nHTTP/1.1 200 OK\nStrict-Transport-Security: max-age=31536000'
    }
  ];

  /* Topology nodes. x / y are in a 1000 × 720 coordinate space. */
  const NET_NODES = [
    {
      id: 'internet', icon: 'bi-cloud', kind: 'wan', x: 500, y: 70, addr: '203.0.113.1 (WAN)',
      title: { en: 'Internet', ar: 'الإنترنت' }, type: { en: 'Wide Area Network', ar: 'شبكة واسعة' },
      layer: { en: 'Layer 3 · Network', ar: 'الطبقة 3 · الشبكة' },
      role: { en: 'The global network of networks. It is untrusted by default — every inbound connection must be treated with suspicion.', ar: 'شبكة الشبكات العالمية، وهي غير موثوقة افتراضياً، لذا يجب التعامل بحذر مع كل اتصال وارد منها.' },
      security: { en: ['Treat all inbound traffic as untrusted', 'Expose only the services you truly need'], ar: ['اعتبر كل حركة واردة غير موثوقة', 'لا تكشف إلا الخدمات التي تحتاجها فعلاً'] }
    },
    {
      id: 'firewall', icon: 'bi-bricks', kind: 'security', x: 500, y: 205, addr: '203.0.113.2 / 10.0.0.1',
      title: { en: 'Firewall', ar: 'الجدار الناري' }, type: { en: 'Security appliance', ar: 'جهاز أمني' },
      layer: { en: 'Layers 3–7', ar: 'الطبقات 3–7' },
      role: { en: 'Filters traffic between the internet and the internal network according to security rules, blocking anything that is not explicitly allowed.', ar: 'يرشّح الحركة بين الإنترنت والشبكة الداخلية وفق قواعد أمنية، ويحظر كل ما لم يُسمح به صراحةً.' },
      security: { en: ['Use a default-deny inbound policy', 'Log and review blocked connections', 'Keep firmware and rules up to date'], ar: ['اعتمد سياسة الرفض الافتراضي للحركة الواردة', 'سجّل الاتصالات المحظورة وراجعها', 'حدّث البرنامج الثابت والقواعد باستمرار'] }
    },
    {
      id: 'router', icon: 'bi-router', kind: 'net', x: 500, y: 340, addr: '10.0.0.254 / 192.168.1.1',
      title: { en: 'Router', ar: 'الموجّه' }, type: { en: 'Network device', ar: 'جهاز شبكي' },
      layer: { en: 'Layer 3 · Network', ar: 'الطبقة 3 · الشبكة' },
      role: { en: 'Connects different networks and forwards packets toward their destination using routing tables. It often performs NAT for the local network.', ar: 'يربط بين الشبكات المختلفة ويمرر الحزم نحو وجهتها باستخدام جداول التوجيه، وغالباً ما ينفّذ ترجمة العناوين NAT للشبكة المحلية.' },
      security: { en: ['Change default admin credentials', 'Disable remote management if unused', 'Apply firmware updates promptly'], ar: ['غيّر بيانات دخول المسؤول الافتراضية', 'عطّل الإدارة عن بُعد إن لم تكن مستخدمة', 'طبّق تحديثات البرنامج الثابت فوراً'] }
    },
    {
      id: 'switch', icon: 'bi-diagram-3', kind: 'net', x: 290, y: 475, addr: '192.168.1.2 (mgmt)',
      title: { en: 'Switch', ar: 'المبدّل' }, type: { en: 'Network device', ar: 'جهاز شبكي' },
      layer: { en: 'Layer 2 · Data Link', ar: 'الطبقة 2 · ربط البيانات' },
      role: { en: 'Connects wired devices within the same local network and forwards frames to the correct port using its MAC address table.', ar: 'يربط الأجهزة السلكية داخل الشبكة المحلية نفسها، ويمرر الإطارات إلى المنفذ الصحيح باستخدام جدول عناوين MAC.' },
      security: { en: ['Use VLANs to separate traffic', 'Enable port security', 'Disable unused ports'], ar: ['استخدم VLAN لفصل الحركة', 'فعّل أمان المنافذ', 'عطّل المنافذ غير المستخدمة'] }
    },
    {
      id: 'ap', icon: 'bi-broadcast', kind: 'net', x: 720, y: 475, addr: '192.168.1.3',
      title: { en: 'Access Point', ar: 'نقطة الوصول' }, type: { en: 'Wireless device', ar: 'جهاز لاسلكي' },
      layer: { en: 'Layer 2 · Data Link', ar: 'الطبقة 2 · ربط البيانات' },
      role: { en: 'Provides Wi-Fi connectivity, bridging wireless clients into the wired network.', ar: 'يوفّر اتصال Wi-Fi ويربط الأجهزة اللاسلكية بالشبكة السلكية.' },
      security: { en: ['Use WPA3 (or WPA2-AES at minimum)', 'Separate guest Wi-Fi from the internal network', 'Use strong, unique passphrases'], ar: ['استخدم WPA3 (أو WPA2-AES كحد أدنى)', 'افصل شبكة الضيوف عن الشبكة الداخلية', 'استخدم كلمات مرور قوية وفريدة'] }
    },
    {
      id: 'server', icon: 'bi-server', kind: 'host', x: 110, y: 615, addr: '192.168.1.10',
      title: { en: 'Web Server', ar: 'خادم الويب' }, type: { en: 'Server', ar: 'خادم' },
      layer: { en: 'Layer 7 · Application', ar: 'الطبقة 7 · التطبيقات' },
      role: { en: 'Hosts internal applications and services. It is a high-value target that must be hardened and closely monitored.', ar: 'يستضيف التطبيقات والخدمات الداخلية، وهو هدف عالي القيمة يجب تقويته ومراقبته عن كثب.' },
      security: { en: ['Patch regularly', 'Run only the services that are required', 'Forward logs to the SIEM'], ar: ['حدّثه بانتظام', 'شغّل الخدمات الضرورية فقط', 'أرسل السجلات إلى نظام SIEM'] }
    },
    {
      id: 'pc1', icon: 'bi-pc-display', kind: 'host', x: 290, y: 615, addr: '192.168.1.21',
      title: { en: 'Workstation A', ar: 'محطة عمل A' }, type: { en: 'Endpoint', ar: 'جهاز طرفي' },
      layer: { en: 'Endpoint', ar: 'جهاز طرفي' },
      role: { en: 'An employee desktop computer connected by Ethernet to the switch.', ar: 'حاسوب مكتبي لموظف متصل بالمبدّل عبر كابل إيثرنت.' },
      security: { en: ['Endpoint protection (EDR)', 'Standard user rights, not admin', 'Automatic updates enabled'], ar: ['حماية الأجهزة الطرفية (EDR)', 'صلاحيات مستخدم عادي وليست إدارية', 'تفعيل التحديثات التلقائية'] }
    },
    {
      id: 'pc2', icon: 'bi-pc-display-horizontal', kind: 'host', x: 460, y: 615, addr: '192.168.1.22',
      title: { en: 'Workstation B', ar: 'محطة عمل B' }, type: { en: 'Endpoint', ar: 'جهاز طرفي' },
      layer: { en: 'Endpoint', ar: 'جهاز طرفي' },
      role: { en: 'A second wired workstation. Devices on the same VLAN can reach each other directly through the switch.', ar: 'محطة عمل سلكية ثانية، ويمكن للأجهزة في الشبكة الافتراضية نفسها الوصول إلى بعضها مباشرة عبر المبدّل.' },
      security: { en: ['Host firewall enabled', 'Screen lock and disk encryption', 'Least-privilege access'], ar: ['تفعيل الجدار الناري المحلي', 'قفل الشاشة وتشفير القرص', 'الوصول بأقل الصلاحيات'] }
    },
    {
      id: 'laptop', icon: 'bi-laptop', kind: 'host', x: 630, y: 615, addr: '192.168.1.51',
      title: { en: 'Laptop', ar: 'حاسوب محمول' }, type: { en: 'Wireless client', ar: 'عميل لاسلكي' },
      layer: { en: 'Endpoint', ar: 'جهاز طرفي' },
      role: { en: 'A wireless client connected through the access point. Laptops leave the office, so they need strong protection everywhere.', ar: 'عميل لاسلكي متصل عبر نقطة الوصول، ولأن الحواسيب المحمولة تغادر المكتب فهي تحتاج إلى حماية قوية في كل مكان.' },
      security: { en: ['Full-disk encryption', 'VPN on untrusted networks', 'Automatic updates'], ar: ['تشفير القرص بالكامل', 'استخدام VPN على الشبكات غير الموثوقة', 'التحديثات التلقائية'] }
    },
    {
      id: 'phone', icon: 'bi-phone', kind: 'host', x: 820, y: 615, addr: '192.168.1.52',
      title: { en: 'Smartphone', ar: 'هاتف ذكي' }, type: { en: 'Mobile device', ar: 'جهاز محمول' },
      layer: { en: 'Endpoint', ar: 'جهاز طرفي' },
      role: { en: 'A mobile device on Wi-Fi. Phones hold sensitive data and need management and updates just like computers.', ar: 'جهاز محمول متصل عبر Wi-Fi، وتحمل الهواتف بيانات حساسة وتحتاج إلى الإدارة والتحديث تماماً مثل الحواسيب.' },
      security: { en: ['Install apps from official stores only', 'Enable screen lock and biometrics', 'Keep the OS updated'], ar: ['ثبّت التطبيقات من المتاجر الرسمية فقط', 'فعّل قفل الشاشة والقياسات الحيوية', 'حدّث نظام التشغيل باستمرار'] }
    }
  ];

  const NET_LINKS = [
    ['internet', 'firewall', 'wired'],
    ['firewall', 'router', 'wired'],
    ['router', 'switch', 'wired'],
    ['router', 'ap', 'wired'],
    ['switch', 'server', 'wired'],
    ['switch', 'pc1', 'wired'],
    ['switch', 'pc2', 'wired'],
    ['ap', 'laptop', 'wireless'],
    ['ap', 'phone', 'wireless']
  ];

  /* ---------------------------------------------------------
     6. ACADEMY COURSES  (demoDone = lessons completed by default)
     --------------------------------------------------------- */
  const COURSES = [
    {
      id: 'fundamentals', icon: 'bi-shield-lock', level: 1, hours: 12, demoDone: 4,
      title: { en: 'Cybersecurity Fundamentals', ar: 'أساسيات الأمن السيبراني' },
      desc: { en: 'Build a solid foundation: core principles, threats, risk and the frameworks professionals use.', ar: 'ابنِ أساساً متيناً: المبادئ الأساسية والتهديدات والمخاطر والأطر التي يعتمدها المحترفون.' },
      lessons: {
        en: ['CIA Triad & Core Principles', 'Threats, Vulnerabilities & Risk', 'Authentication & Access Control', 'Cryptography Basics', 'Security Policies & Frameworks (NIST CSF)', 'Incident Response Overview'],
        ar: ['ثلاثية CIA والمبادئ الأساسية', 'التهديدات والثغرات والمخاطر', 'المصادقة والتحكم في الوصول', 'أساسيات التشفير', 'السياسات الأمنية والأطر (NIST CSF)', 'نظرة عامة على الاستجابة للحوادث']
      }
    },
    {
      id: 'networking', icon: 'bi-diagram-3', level: 1, hours: 16, demoDone: 3,
      title: { en: 'Networking Fundamentals', ar: 'أساسيات الشبكات' },
      desc: { en: 'Understand how data moves: models, addressing, switching, routing and core services.', ar: 'افهم كيف تنتقل البيانات: النماذج والعناوين والتبديل والتوجيه والخدمات الأساسية.' },
      lessons: {
        en: ['OSI & TCP/IP Models', 'IP Addressing & Subnetting', 'Switching & VLANs', 'Routing Basics', 'DNS, DHCP & NAT', 'Wireless Networking', 'Network Troubleshooting'],
        ar: ['نموذجا OSI وTCP/IP', 'عناوين IP وتقسيم الشبكات', 'التبديل والشبكات الافتراضية VLAN', 'أساسيات التوجيه', 'خدمات DNS وDHCP وNAT', 'الشبكات اللاسلكية', 'استكشاف أعطال الشبكات وإصلاحها']
      }
    },
    {
      id: 'linux', icon: 'bi-terminal', level: 1, hours: 14, demoDone: 5,
      title: { en: 'Linux Fundamentals', ar: 'أساسيات لينكس' },
      desc: { en: 'Master the command line and the Linux system that powers most security tooling.', ar: 'أتقن سطر الأوامر ونظام لينكس الذي تعمل عليه معظم أدوات الأمن.' },
      lessons: {
        en: ['Linux Filesystem Hierarchy', 'Essential Shell Commands', 'Users, Groups & Permissions', 'Processes & Services', 'Package Management', 'Bash Scripting Basics', 'Logs & System Hardening'],
        ar: ['هيكلية نظام الملفات في لينكس', 'أوامر الصدفة الأساسية', 'المستخدمون والمجموعات والصلاحيات', 'العمليات والخدمات', 'إدارة الحزم', 'أساسيات برمجة Bash', 'السجلات وتقوية النظام']
      }
    },
    {
      id: 'python', icon: 'bi-filetype-py', level: 2, hours: 18, demoDone: 2,
      title: { en: 'Python for Cybersecurity', ar: 'بايثون للأمن السيبراني' },
      desc: { en: 'Automate security tasks with Python: parsing logs and working with sockets and APIs.', ar: 'أتمتة المهام الأمنية باستخدام بايثون: تحليل السجلات والتعامل مع المقابس وواجهات البرمجة.' },
      lessons: {
        en: ['Python Refresher', 'Working with Files & Logs', 'Sockets & Networking', 'Automating Tasks with Scripts', 'Parsing Data (JSON, CSV, Regex)', 'Building a Log Analyzer', 'Working with APIs Securely'],
        ar: ['مراجعة سريعة لبايثون', 'التعامل مع الملفات والسجلات', 'المقابس والشبكات', 'أتمتة المهام بالسكربتات', 'تحليل البيانات (JSON وCSV والتعابير النمطية)', 'بناء أداة لتحليل السجلات', 'التعامل الآمن مع واجهات البرمجة']
      }
    },
    {
      id: 'web', icon: 'bi-globe2', level: 2, hours: 20, demoDone: 4,
      title: { en: 'Web Security', ar: 'أمن الويب' },
      desc: { en: 'Learn how web applications are attacked and, more importantly, how to defend them.', ar: 'تعلّم كيف تُهاجَم تطبيقات الويب، والأهم من ذلك كيف تُحمى.' },
      lessons: {
        en: ['How the Web Works (HTTP)', 'Authentication & Sessions', 'Injection Flaws & Prevention', 'Cross-Site Scripting (XSS) Defense', 'Access Control Issues', 'Security Headers & HTTPS', 'Secure Development Lifecycle'],
        ar: ['كيف يعمل الويب (HTTP)', 'المصادقة والجلسات', 'ثغرات الحقن والوقاية منها', 'الحماية من XSS', 'مشكلات التحكم في الوصول', 'ترويسات الأمان وHTTPS', 'دورة حياة التطوير الآمن']
      }
    },
    {
      id: 'hacking', icon: 'bi-incognito', level: 3, hours: 24, demoDone: 1,
      title: { en: 'Ethical Hacking', ar: 'الاختراق الأخلاقي' },
      desc: { en: 'A legal, methodology-driven introduction to ethical hacking inside your own lab.', ar: 'مقدمة قانونية ومنهجية في الاختراق الأخلاقي داخل مختبرك الخاص.' },
      lessons: {
        en: ['Ethics, Law & Rules of Engagement', 'Reconnaissance Methodology', 'Scanning & Enumeration in Labs', 'Vulnerability Analysis', 'Exploitation Concepts in Lab Environments', 'Post-Assessment Reporting', 'Building a Home Lab'],
        ar: ['الأخلاقيات والقانون وقواعد الاشتباك', 'منهجية الاستطلاع', 'الفحص والحصر في المختبر', 'تحليل الثغرات', 'مفاهيم الاستغلال في بيئات المختبر', 'إعداد تقرير ما بعد التقييم', 'بناء مختبر منزلي']
      }
    },
    {
      id: 'forensics', icon: 'bi-fingerprint', level: 3, hours: 18, demoDone: 0,
      title: { en: 'Digital Forensics', ar: 'التحليل الجنائي الرقمي' },
      desc: { en: 'Collect, preserve and analyze digital evidence using sound forensic principles.', ar: 'اجمع الأدلة الرقمية واحفظها وحللها وفق مبادئ جنائية سليمة.' },
      lessons: {
        en: ['Forensic Principles & Chain of Custody', 'Disk Imaging & Evidence Handling', 'File System Analysis', 'Memory Forensics Basics', 'Timeline Analysis', 'Writing Forensic Reports'],
        ar: ['مبادئ التحليل الجنائي وسلسلة الحيازة', 'نسخ الأقراص والتعامل مع الأدلة', 'تحليل أنظمة الملفات', 'أساسيات تحليل الذاكرة', 'تحليل الخط الزمني', 'كتابة التقارير الجنائية']
      }
    },
    {
      id: 'soc', icon: 'bi-display', level: 2, hours: 16, demoDone: 2,
      title: { en: 'SOC Analyst Fundamentals', ar: 'أساسيات محلل مركز العمليات الأمنية' },
      desc: { en: 'Step into the SOC: triage alerts, apply SIEM concepts and handle incidents.', ar: 'ادخل إلى مركز العمليات الأمنية: فرز التنبيهات وتطبيق مفاهيم SIEM والتعامل مع الحوادث.' },
      lessons: {
        en: ['Inside a Security Operations Center', 'SIEM Concepts & Log Sources', 'Alert Triage & Prioritization', 'Threat Intelligence Basics', 'MITRE ATT&CK for Analysts', 'Incident Handling Workflow', 'Writing Incident Reports'],
        ar: ['داخل مركز العمليات الأمنية', 'مفاهيم SIEM ومصادر السجلات', 'فرز التنبيهات وترتيب أولوياتها', 'أساسيات استخبارات التهديدات', 'إطار MITRE ATT&CK للمحللين', 'سير عمل التعامل مع الحوادث', 'كتابة تقارير الحوادث']
      }
    }
  ];

  /* ---------------------------------------------------------
     7. DASHBOARD DEMO DATA  (simulated — not real monitoring)
     --------------------------------------------------------- */
  const DASH = {
    services: [
      { id: 'core', name: { en: 'Core Router', ar: 'الموجّه الرئيسي' }, status: 'online', latency: 2 },
      { id: 'fw', name: { en: 'Edge Firewall', ar: 'الجدار الناري الطرفي' }, status: 'online', latency: 3 },
      { id: 'web', name: { en: 'Web Server', ar: 'خادم الويب' }, status: 'online', latency: 18 },
      { id: 'mail', name: { en: 'Mail Gateway', ar: 'بوابة البريد' }, status: 'warning', latency: 64 },
      { id: 'vpn', name: { en: 'VPN Gateway', ar: 'بوابة VPN' }, status: 'online', latency: 24 },
      { id: 'backup', name: { en: 'Backup Server', ar: 'خادم النسخ الاحتياطي' }, status: 'maintenance', latency: 0 }
    ],
    categories: [
      { key: 'malware', value: 32 },
      { key: 'phishing', value: 27 },
      { key: 'ddos', value: 14 },
      { key: 'brute', value: 12 },
      { key: 'web', value: 10 },
      { key: 'other', value: 5 }
    ],
    weekly: {
      detected: [412, 389, 455, 498, 430, 268, 241],
      mitigated: [405, 384, 449, 487, 426, 266, 239]
    },
    /* Documentation-only IP ranges (RFC 5737) — never real hosts. */
    ipPools: ['192.0.2.', '198.51.100.', '203.0.113.'],
    events: [
      { sev: 'critical', en: 'Ransomware signature detected and quarantined on endpoint', ar: 'رُصد توقيع برنامج فدية وتم عزله على جهاز طرفي' },
      { sev: 'high', en: 'Multiple failed SSH logins — source blocked', ar: 'محاولات دخول SSH فاشلة متعددة — تم حظر المصدر' },
      { sev: 'high', en: 'Outbound connection to known malicious domain blocked', ar: 'تم حظر اتصال صادر بنطاق ضار معروف' },
      { sev: 'medium', en: 'Phishing email quarantined by mail gateway', ar: 'تم عزل رسالة تصيّد بواسطة بوابة البريد' },
      { sev: 'medium', en: 'Port scan detected from external host', ar: 'رُصد فحص منافذ من مضيف خارجي' },
      { sev: 'medium', en: 'SQL injection attempt blocked by WAF', ar: 'تم حظر محاولة حقن SQL بواسطة جدار حماية التطبيقات' },
      { sev: 'low', en: 'Security policy updated successfully', ar: 'تم تحديث السياسة الأمنية بنجاح' },
      { sev: 'low', en: 'New device joined the corporate Wi-Fi', ar: 'انضم جهاز جديد إلى شبكة Wi-Fi الخاصة بالمؤسسة' },
      { sev: 'low', en: 'Antivirus signatures updated', ar: 'تم تحديث تواقيع مكافحة الفيروسات' },
      { sev: 'high', en: 'Privilege escalation attempt detected', ar: 'رُصدت محاولة لرفع الصلاحيات' }
    ],
    logs: [
      { lvl: 'AUTH', en: 'analyst01 signed in to the SIEM console', ar: 'سجّل analyst01 الدخول إلى منصة SIEM' },
      { lvl: 'INFO', en: 'Firewall rule set reloaded', ar: 'تمت إعادة تحميل قواعد الجدار الناري' },
      { lvl: 'INFO', en: 'Nightly backup job completed', ar: 'اكتملت مهمة النسخ الاحتياطي الليلية' },
      { lvl: 'INFO', en: 'Threat intelligence feed synchronized', ar: 'تمت مزامنة مصدر استخبارات التهديدات' },
      { lvl: 'WARN', en: 'Certificate expires in 21 days on mail gateway', ar: 'تنتهي صلاحية شهادة بوابة البريد خلال 21 يوماً' },
      { lvl: 'INFO', en: 'Vulnerability scan scheduled for 192.168.1.0/24', ar: 'تمت جدولة فحص ثغرات للشبكة 192.168.1.0/24' },
      { lvl: 'AUTH', en: 'Session timed out for user guest', ar: 'انتهت جلسة المستخدم guest' },
      { lvl: 'INFO', en: 'IDS signatures updated', ar: 'تم تحديث تواقيع نظام كشف التسلل' },
      { lvl: 'WARN', en: 'High CPU usage on web server', ar: 'استخدام مرتفع للمعالج على خادم الويب' }
    ]
  };

  /* ---------------------------------------------------------
     8. TERMINAL CONTENT  (English — like a real shell)
     --------------------------------------------------------- */
  const TERMINAL = {
    boot: [
      { text: '> Initializing CYBER SECURITY MHK core ........ [OK]', cls: 't-ok' },
      { text: '> Loading security modules (9/9) ............. [OK]', cls: 't-ok' },
      { text: '> Syncing threat intelligence (demo feed) .... [OK]', cls: 't-ok' },
      { text: '> Establishing encrypted channel (TLS 1.3) ... [OK]', cls: 't-info' },
      { text: '> Calibrating SOC dashboard .................. [OK]', cls: 't-ok' },
      { text: '> Access granted. Welcome, analyst.', cls: 't-str' }
    ],
    hero: [
      { cmd: 'whoami', out: [['analyst@mhk-soc  (demo session)', 't-ok']] },
      {
        cmd: './system-check --all', out: [
          ['[ OK ] Firewall ............ active', 't-ok'],
          ['[ OK ] IDS / IPS ........... monitoring', 't-ok'],
          ['[ OK ] TLS 1.3 ............. enforced', 't-ok'],
          ['[WARN] 2 patches pending ... scheduled', 't-warn']
        ]
      },
      { cmd: 'threat-intel --summary', out: [['Threat level: LOW  |  feeds synced: 12', 't-info'], ['Top category: phishing (27%)', 't-muted']] },
      { cmd: 'echo "SECURE THE DIGITAL WORLD."', out: [['SECURE THE DIGITAL WORLD.', 't-str']] }
    ],
    banner: [
      ' ███╗   ███╗██╗  ██╗██╗  ██╗',
      ' ████╗ ████║██║  ██║██║ ██╔╝',
      ' ██╔████╔██║███████║█████╔╝ ',
      ' ██║╚██╔╝██║██╔══██║██╔═██╗ ',
      ' ██║ ╚═╝ ██║██║  ██║██║  ██╗',
      ' ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝'
    ],
    tips: [
      'Enable multi-factor authentication on every account that supports it.',
      'Use a password manager and a unique password for every service.',
      'Patch early: many breaches exploit vulnerabilities that already had fixes.',
      'Back up using the 3-2-1 rule: 3 copies, 2 media types, 1 offline.',
      'Hover over links before clicking to check where they really go.',
      'Apply least privilege: give users only the access they need.',
      'Segment your network so one compromise cannot reach everything.',
      'Log centrally and actually review the alerts.',
      'Disable services and ports you do not use.',
      'Only test systems you own or are authorized in writing to test.'
    ],
    files: {
      'readme.txt': [
        'CYBER SECURITY MHK — Terminal Simulator',
        'This shell runs entirely inside your browser.',
        'No real commands are executed on your device or network.',
        'Type "help" to list the available commands.'
      ],
      'ports.txt': [
        'PORT   PROTO  SERVICE',
        '22     TCP    SSH',
        '25     TCP    SMTP',
        '53     UDP    DNS',
        '80     TCP    HTTP',
        '443    TCP    HTTPS',
        '3389   TCP    RDP'
      ],
      'owasp.txt': [
        'OWASP Top 10 (2021)',
        'A01 Broken Access Control',
        'A02 Cryptographic Failures',
        'A03 Injection',
        'A04 Insecure Design',
        'A05 Security Misconfiguration',
        'A06 Vulnerable and Outdated Components',
        'A07 Identification and Authentication Failures',
        'A08 Software and Data Integrity Failures',
        'A09 Security Logging and Monitoring Failures',
        'A10 Server-Side Request Forgery (SSRF)'
      ],
      'ethics.txt': [
        'Rule 1: Only test what you own or are authorized in writing to test.',
        'Rule 2: Stay inside the agreed scope.',
        'Rule 3: Protect any data you encounter.',
        'Rule 4: Report findings responsibly.'
      ]
    }
  };

  return Object.freeze({ I18N, TOPICS, HACK_MODULES, TOOL_CATEGORIES, TOOLS, NET_CONCEPTS, NET_NODES, NET_LINKS, COURSES, DASH, TERMINAL });
})();
