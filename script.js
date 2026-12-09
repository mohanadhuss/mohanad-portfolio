/* ============================================================
   Mohanad Hussein — Portfolio
   Language toggle (EN / AR + RTL), navigation, lightbox, reveal
   ============================================================ */

const translations = {
  en: {
    "meta.title": "Mohanad Hussein — Junior Frontend Developer & AI Automation",
    "meta.description": "Portfolio of Mohanad Hussein, a junior frontend developer in Amman, Jordan. Responsive JavaScript interfaces and AI automation with n8n, OpenAI, Pinecone RAG and Supabase.",

    "skip": "Skip to content",
    "nav.aria": "Main navigation",
    "nav.menu": "Menu",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.cv": "CV",
    "logo.aria": "MH. Mohanad Hussein — back to top",

    "hero.available": "Open to junior roles & freelance",
    "hero.name": "Mohanad Hussein",
    "hero.title": "Junior Frontend Developer · AI Automation & n8n",
    "hero.bio": "I build responsive web interfaces with JavaScript, HTML and CSS, and practical AI workflows with n8n, OpenAI and Supabase. My projects include Taskora, a task manager with full CRUD and Local Storage, and N-Pulse AI, a citizen-report triage system with RAG classification and JWT-protected updates.",
    "hero.focusAria": "Focus areas",
    "hero.focus1": "Frontend interfaces",
    "hero.focus2": "n8n workflows",
    "hero.focus3": "RAG / OpenAI",
    "hero.focus4": "Supabase",
    "hero.ctaProjects": "View projects",
    "hero.ctaCV": "Download CV",
    "hero.meta": "Amman, Jordan · Remote-friendly · Arabic / English",
    "link.email": "Email",

    "about.label": "About",
    "about.title": "Frontend interfaces, practical automation",
    "about.p1": "I am a Computer Science graduate and junior frontend developer based in Amman. I build responsive interfaces with JavaScript, HTML and CSS, and I have hands-on experience building AI automation with n8n, OpenAI and Pinecone RAG.",
    "about.p2": "My main projects are Taskora, a task manager with full CRUD, search, filtering and Local Storage, and N-Pulse AI, a citizen-report triage system with AI classification, a five-document RAG knowledge base, Supabase storage, and JWT-authenticated employee updates with department-level authorization.",
    "about.p3": "I am looking for a junior frontend or AI automation role where I can keep learning and ship clean, useful work.",
    "about.factsAria": "Quick facts",
    "about.focusLabel": "Focus",
    "about.focusValue": "Frontend development & AI workflow automation",
    "about.basedLabel": "Based in",
    "about.based": "Amman, Jordan",
    "about.langsTitle": "Languages",
    "about.arabic": "Arabic — Native",
    "about.english": "English — Intermediate (strong written communication)",
    "about.statusTitle": "Availability",
    "about.status": "Junior roles & freelance",
    "about.cvLabel": "CVs",
    "about.cvFrontend": "Frontend CV",
    "about.cvAutomation": "Automation CV",

    "projects.label": "Projects",
    "projects.title": "Selected projects",
    "projects.intro": "Two personal projects that show frontend implementation and AI workflow design. Both are open source.",
    "projects.techAria": "Technologies used",

    "npulse.status": "Personal project · 2026",
    "npulse.sub": "AI citizen-report intake & triage system",
    "npulse.problemLabel": "The problem",
    "npulse.problem": "Citizen reports arrive as free text through different channels, so staff have to read, classify, prioritize and route each one manually.",
    "npulse.solutionLabel": "The solution",
    "npulse.solution": "An n8n-based intake and triage pipeline. A public form captures the report, an OpenAI agent grounded in a five-document Pinecone knowledge base suggests the department, priority and category, and the report is stored, tracked and sent to the responsible employee.",
    "npulse.featuresLabel": "Key features",
    "npulse.f1": "Public n8n form for citizen details, issue type, location and an optional photo.",
    "npulse.f2": "AI agent using OpenAI and Pinecone RAG to suggest department, priority and category from free text.",
    "npulse.f3": "Unique tracking ID, Supabase record and Google Sheets backup.",
    "npulse.f4": "Arabic RTL confirmation email to the citizen and an instant alert to the assigned employee.",
    "npulse.f5": "JWT-verified employee update webhook with department-level authorization and 400/401/403/404 responses.",
    "npulse.f6": "Separate knowledge-ingestion workflow that embeds and indexes five guidance documents into Pinecone.",
    "npulse.roleLabel": "My contribution",
    "npulse.role": "I designed and built the workflows, validation logic, RAG knowledge base, Supabase storage, Google Sheets backup, Gmail notifications and the authenticated update API as a personal project.",
    "npulse.note": "Open source: all four n8n workflows, the five knowledge-base documents and a setup guide are in the repository.",
    "npulse.repo": "GitHub repository",
    "npulse.workflows": "View workflows",
    "npulse.kb": "Knowledge base",
    "npulse.how": "Runtime workflows",
    "npulse.howSub": "Three runtime workflows behind the platform — plus a separate knowledge-ingestion workflow. Select a step to preview it.",
    "npulse.tab1": "Report intake",
    "npulse.tab2": "Employee update",
    "npulse.tab3": "Alerting",
    "npulse.cap1": "Citizens submit a report, the AI classifies it with the RAG knowledge base, then it is stored and a confirmation is sent.",
    "npulse.cap2": "The employee's identity and department are verified, the report is updated, the citizen is notified and a backup is saved.",
    "npulse.cap3": "A new report triggers a lookup for the responsible employee and sends an instant email alert with the report details.",

    "taskora.status": "Personal project · 2026",
    "taskora.sub": "Task management web application",
    "taskora.problemLabel": "The problem",
    "taskora.problem": "Simple task lists are easy to start but hard to keep organized without search, filtering and persistence.",
    "taskora.solutionLabel": "The solution",
    "taskora.solution": "A single-page task manager built with vanilla JavaScript. Tasks are created, edited, completed and deleted in the browser, saved to Local Storage, and filtered or searched without a page reload.",
    "taskora.featuresLabel": "Key features",
    "taskora.f1": "Create, edit, complete and delete tasks.",
    "taskora.f2": "Search tasks as you type.",
    "taskora.f3": "Filter by All, Completed or Pending.",
    "taskora.f4": "Persist tasks in Local Storage between browser sessions.",
    "taskora.f5": "Switch between dark and light themes; the choice is saved.",
    "taskora.f6": "Live totals for total, completed and pending tasks.",
    "taskora.f7": "Responsive layout with a mobile breakpoint at 480px.",
    "taskora.roleLabel": "My contribution",
    "taskora.role": "I built the interface and all application logic: DOM rendering, CRUD actions, search, filters, Local Storage persistence and the saved theme toggle.",
    "taskora.demo": "Live demo",
    "taskora.repo": "GitHub repository",
    "taskora.how": "How it looks",
    "taskora.howSub": "Two themes, one task manager — select a tab to preview it.",
    "taskora.tab1": "Dark mode",
    "taskora.tab2": "Light mode",
    "taskora.cap1": "Taskora interface — dark mode",
    "taskora.cap2": "Taskora interface — light mode",

    "skills.label": "Skills",
    "skills.title": "Skills, grouped by how I use them",
    "skills.intro": "Only tools and concepts I have used in the projects above. No percentages or self-assigned levels.",
    "skills.languages": "Programming Languages",
    "skills.frontend": "Frontend Development",
    "skills.ai": "AI & Automation",
    "skills.backend": "Backend & Databases",
    "skills.tools": "Development Tools",
    "skill.responsive": "Responsive Web Design",
    "skill.dom": "DOM Manipulation",
    "skill.semantic": "Semantic HTML",
    "skill.theming": "Theme switching",
    "skill.crudUi": "CRUD interfaces",
    "skill.storage": "Local Storage",
    "skill.agents": "AI agents",
    "skill.rag": "Pinecone (RAG)",
    "skill.prompts": "Prompt / system message design",
    "skill.webhooks": "Webhooks & JSON",
    "skill.orchestration": "Workflow orchestration",
    "skill.gmail": "Gmail integration",
    "skill.supabase": "Supabase (database, auth, storage)",
    "skill.apis": "REST / HTTP APIs",
    "skill.jwt": "JWT authentication",
    "skill.deptAuth": "Department-level authorization",
    "skills.note": "No skill bars or proficiency percentages — just the stack I have actually used.",

    "edu.label": "Education",
    "edu.title": "Education & certifications",
    "edu.period": "Oct 2021 – Sep 2025",
    "edu.degree": "Bachelor of Computer Science",
    "edu.university": "Al-Zarqa Private University — Zarqa, Jordan",
    "edu.certsLabel": "Certifications",
    "cert.apex": "AI Agent — Apex Company | 2026",
    "cert.robotna": "Automation & AI Agents — Robotna | 2026",
    "cert.fcc": "JavaScript Algorithms and Data Structures — freeCodeCamp | 2025",
    "cert.htux": "Front-End Web Development — HTUx (Numo) | 2025",

    "contact.label": "Contact",
    "contact.title": "Let's talk",
    "contact.text": "I am based in Amman, Jordan and open to junior frontend, web development, AI automation and n8n roles — on-site or remote.",
    "contact.emailLabel": "Email",
    "contact.copyEmail": "Copy email",
    "contact.copied": "Email copied",
    "contact.copyFailed": "Couldn't copy automatically — the email is selected, press Ctrl+C.",
    "contact.locationLabel": "Location",
    "contact.location": "Amman, Jordan (UTC+3)",
    "contact.availabilityLabel": "Availability",
    "contact.availability": "Junior roles & freelance",
    "contact.emailBtn": "Send email",
    "contact.linkedinBtn": "LinkedIn",
    "contact.githubBtn": "GitHub",
    "contact.cvLabel": "CVs",
    "contact.cvFrontend": "Frontend CV (PDF)",
    "contact.cvAutomation": "Automation CV (PDF)",

    "footer.top": "Back to top",
    "footer.navAria": "Footer",
    "top.aria": "Back to top",
    "lightbox.close": "Close",
    "lightbox.aria": "Image preview",
    "lightbox.open": "Enlarge image"
  },

  ar: {
    "meta.title": "مهند حسين — مطوّر واجهات أمامية مبتدئ وأتمتة بالذكاء الاصطناعي",
    "meta.description": "موقع مهند حسين، مطوّر واجهات أمامية مبتدئ في عمّان، الأردن. واجهات متجاوبة بـ JavaScript، وأتمتة بالذكاء الاصطناعي باستخدام n8n وOpenAI وPinecone RAG وSupabase.",

    "skip": "انتقل إلى المحتوى",
    "nav.aria": "التنقل الرئيسي",
    "nav.menu": "القائمة",
    "nav.about": "نبذة",
    "nav.projects": "المشاريع",
    "nav.skills": "المهارات",
    "nav.education": "التعليم",
    "nav.contact": "التواصل",
    "nav.cv": "السيرة",
    "logo.aria": "MH. مهند حسين — العودة إلى الأعلى",

    "hero.available": "متاح لوظائف المبتدئين والعمل الحر",
    "hero.name": "مهند حسين",
    "hero.title": "مطوّر واجهات أمامية مبتدئ · أتمتة بالذكاء الاصطناعي وn8n",
    "hero.bio": "أبني واجهات ويب متجاوبة بـ JavaScript وHTML وCSS، وسير عمل عملي بالذكاء الاصطناعي باستخدام n8n وOpenAI وSupabase. من مشاريعي Taskora، تطبيق لإدارة المهام بوظائف CRUD كاملة وحفظ في Local Storage، وN-Pulse AI، نظام لتصنيف بلاغات المواطنين باستخدام RAG وتحديثات محمية بـ JWT.",
    "hero.focusAria": "مجالات التركيز",
    "hero.focus1": "واجهات أمامية",
    "hero.focus2": "سير عمل n8n",
    "hero.focus3": "RAG / OpenAI",
    "hero.focus4": "Supabase",
    "hero.ctaProjects": "عرض المشاريع",
    "hero.ctaCV": "تحميل السيرة",
    "hero.meta": "عمّان، الأردن · مناسب للعمل عن بُعد · العربية / الإنجليزية",
    "link.email": "البريد الإلكتروني",

    "about.label": "نبذة",
    "about.title": "واجهات أمامية وأتمتة عملية",
    "about.p1": "أنا خريج علوم حاسوب ومطوّر واجهات أمامية مبتدئ مقيم في عمّان. أبني واجهات متجاوبة بـ JavaScript وHTML وCSS، ولدي خبرة عملية في بناء أتمتة الذكاء الاصطناعي باستخدام n8n وOpenAI وPinecone RAG.",
    "about.p2": "مشروعاي الرئيسيان هما Taskora، تطبيق لإدارة المهام بوظائف CRUD كاملة وبحث وتصفية وحفظ في Local Storage، وN-Pulse AI، نظام لتصنيف بلاغات المواطنين يشمل تصنيفًا بالذكاء الاصطناعي، وقاعدة معرفة RAG من خمسة مستندات، وتخزينًا في Supabase، وتحديثات للموظفين محمية بـ JWT مع صلاحيات على مستوى القسم.",
    "about.p3": "أبحث عن فرصة مبتدئ في تطوير الواجهات أو أتمتة الذكاء الاصطناعي لأستمر في التعلّم وتقديم عمل نظيف ومفيد.",
    "about.factsAria": "معلومات سريعة",
    "about.focusLabel": "مجال التركيز",
    "about.focusValue": "تطوير الواجهات وأتمتة سير العمل بالذكاء الاصطناعي",
    "about.basedLabel": "مقر الإقامة",
    "about.based": "عمّان، الأردن",
    "about.langsTitle": "اللغات",
    "about.arabic": "العربية — لغة أم",
    "about.english": "الإنجليزية — متوسط (تواصل كتابي قوي)",
    "about.statusTitle": "الإتاحة",
    "about.status": "وظائف مبتدئين وعمل حر",
    "about.cvLabel": "السير الذاتية",
    "about.cvFrontend": "سيرة الواجهات",
    "about.cvAutomation": "سيرة الأتمتة",

    "projects.label": "المشاريع",
    "projects.title": "مشاريع مختارة",
    "projects.intro": "مشروعان شخصيان يوضحان تنفيذ الواجهات وتصميم سير عمل الذكاء الاصطناعي. كلاهما مفتوح المصدر.",
    "projects.techAria": "التقنيات المستخدمة",

    "npulse.status": "مشروع شخصي · 2026",
    "npulse.sub": "نظام استقبال وتصنيف بلاغات المواطنين بالذكاء الاصطناعي",
    "npulse.problemLabel": "المشكلة",
    "npulse.problem": "تصل بلاغات المواطنين كنصوص حرة عبر قنوات مختلفة، ما يضطر الموظفين إلى قراءتها وتصنيفها وتحديد أولويتها وتوجيهها يدويًا.",
    "npulse.solutionLabel": "الحل",
    "npulse.solution": "مسار استقبال وتصنيف مبني على n8n. يلتقط نموذج عام البلاغ، ويقترح وكيل OpenAI مدعوم بقاعدة معرفة Pinecone من خمسة مستندات القسم والأولوية والفئة، ثم يُخزَّن البلاغ ويُتابَع ويُرسَل إلى الموظف المسؤول.",
    "npulse.featuresLabel": "أبرز الميزات",
    "npulse.f1": "نموذج n8n عام لبيانات المواطن ونوع المشكلة والموقع وصورة اختيارية.",
    "npulse.f2": "وكيل ذكاء اصطناعي يستخدم OpenAI وPinecone RAG لاقتراح القسم والأولوية والفئة من النص الحر.",
    "npulse.f3": "رقم تتبع فريد، وسجل في Supabase، ونسخة احتياطية في Google Sheets.",
    "npulse.f4": "بريد تأكيد عربي باتجاه RTL للمواطن، وإشعار فوري للموظف المسؤول.",
    "npulse.f5": "Webhook لتحديث البلاغات محمي بـ JWT، مع صلاحيات على مستوى القسم واستجابات 400/401/403/404.",
    "npulse.f6": "سير عمل مستقل لتضمين خمسة مستندات إرشادية وفهرستها في Pinecone.",
    "npulse.roleLabel": "مساهمتي",
    "npulse.role": "صممت وبنيت سير العمل ومنطق التحقق وقاعدة معرفة RAG وتخزين Supabase والنسخ الاحتياطي في Google Sheets وإشعارات Gmail وواجهة التحديث المحمية، ضمن مشروع شخصي.",
    "npulse.note": "مفتوح المصدر: جميع مسارات n8n الأربعة ومستندات قاعدة المعرفة الخمسة ودليل التركيب متاحة في المستودع.",
    "npulse.repo": "مستودع GitHub",
    "npulse.workflows": "عرض مسارات العمل",
    "npulse.kb": "قاعدة المعرفة",
    "npulse.how": "مسارات العمل التشغيلية",
    "npulse.howSub": "ثلاثة مسارات تشغيلية خلف المنصة، إضافة إلى سير عمل مستقل لتضمين المعرفة. اختر خطوة لعرضها.",
    "npulse.tab1": "استقبال البلاغ",
    "npulse.tab2": "تحديث الموظف",
    "npulse.tab3": "الإشعارات",
    "npulse.cap1": "يرسل المواطن بلاغه، ويصنّفه الذكاء الاصطناعي باستخدام قاعدة معرفة RAG، ثم يُخزَّن البلاغ ويُرسَل تأكيد الاستلام.",
    "npulse.cap2": "يتم التحقق من هوية الموظف وقسمه، ثم تحديث البلاغ وإشعار المواطن وحفظ نسخة احتياطية.",
    "npulse.cap3": "وصول بلاغ جديد يفعّل البحث عن الموظف المسؤول عن القسم وإرسال إشعار فوري بالبريد الإلكتروني.",

    "taskora.status": "مشروع شخصي · 2026",
    "taskora.sub": "تطبيق ويب لإدارة المهام",
    "taskora.problemLabel": "المشكلة",
    "taskora.problem": "قوائم المهام البسيطة سهلة البداية لكن يصعب تنظيمها دون بحث وتصفية وحفظ للبيانات.",
    "taskora.solutionLabel": "الحل",
    "taskora.solution": "تطبيق إدارة مهام من صفحة واحدة مبني بـ JavaScript خام. تُنشأ المهام وتُعدَّل وتُكمَل وتُحذف داخل المتصفح، وتُحفظ في Local Storage، وتُصفَّى أو تُبحث دون إعادة تحميل الصفحة.",
    "taskora.featuresLabel": "أبرز الميزات",
    "taskora.f1": "إنشاء المهام وتعديلها وإكمالها وحذفها.",
    "taskora.f2": "البحث في المهام أثناء الكتابة.",
    "taskora.f3": "التصفية حسب الكل أو المكتمل أو المعلّق.",
    "taskora.f4": "حفظ المهام في Local Storage بين جلسات المتصفح.",
    "taskora.f5": "التبديل بين الوضعين الداكن والفاتح مع حفظ الاختيار.",
    "taskora.f6": "عدّادات مباشرة لإجمالي المهام والمكتملة والمعلّقة.",
    "taskora.f7": "تصميم متجاوب مع نقطة تحوّل للجوال عند 480px.",
    "taskora.roleLabel": "مساهمتي",
    "taskora.role": "بنيت الواجهة وكل منطق التطبيق: عرض DOM، وعمليات CRUD، والبحث، والتصفية، والحفظ في Local Storage، وتبديل الثيم المحفوظ.",
    "taskora.demo": "تجربة مباشرة",
    "taskora.repo": "مستودع GitHub",
    "taskora.how": "شكل التطبيق",
    "taskora.howSub": "ثيمان لتطبيق واحد — اختر تبويبًا لمعاينته.",
    "taskora.tab1": "الوضع الداكن",
    "taskora.tab2": "الوضع الفاتح",
    "taskora.cap1": "واجهة Taskora — الوضع الداكن",
    "taskora.cap2": "واجهة Taskora — الوضع الفاتح",

    "skills.label": "المهارات",
    "skills.title": "المهارات حسب طريقة استخدامي لها",
    "skills.intro": "أدوات ومفاهيم استخدمتها في المشاريع أعلاه فقط. بلا نسب أو مستويات تقييم ذاتي.",
    "skills.languages": "لغات البرمجة",
    "skills.frontend": "تطوير الواجهات الأمامية",
    "skills.ai": "الذكاء الاصطناعي والأتمتة",
    "skills.backend": "الخلفية وقواعد البيانات",
    "skills.tools": "أدوات التطوير",
    "skill.responsive": "التصميم المتجاوب",
    "skill.dom": "التعامل مع DOM",
    "skill.semantic": "HTML الدلالي",
    "skill.theming": "تبديل الثيم",
    "skill.crudUi": "واجهات CRUD",
    "skill.storage": "Local Storage",
    "skill.agents": "وكلاء الذكاء الاصطناعي",
    "skill.rag": "Pinecone (RAG)",
    "skill.prompts": "تصميم الموجهات ورسائل النظام",
    "skill.webhooks": "Webhooks وJSON",
    "skill.orchestration": "تنسيق سير العمل",
    "skill.gmail": "تكامل Gmail",
    "skill.supabase": "Supabase (قاعدة بيانات، مصادقة، تخزين)",
    "skill.apis": "واجهات REST / HTTP",
    "skill.jwt": "مصادقة JWT",
    "skill.deptAuth": "صلاحيات على مستوى القسم",
    "skills.note": "بلا أشرطة مهارات أو نسب مئوية — فقط التقنيات التي استخدمتها فعليًا.",

    "edu.label": "التعليم",
    "edu.title": "التعليم والشهادات",
    "edu.period": "أكتوبر 2021 – سبتمبر 2025",
    "edu.degree": "بكالوريوس علوم الحاسوب",
    "edu.university": "جامعة الزرقاء الخاصة — الزرقاء، الأردن",
    "edu.certsLabel": "الشهادات",
    "cert.apex": "وكيل ذكاء اصطناعي — Apex Company | 2026",
    "cert.robotna": "الأتمتة ووكلاء الذكاء الاصطناعي — Robotna | 2026",
    "cert.fcc": "خوارزميات وهياكل بيانات JavaScript — freeCodeCamp | 2025",
    "cert.htux": "تطوير الويب الأمامي — HTUx (Numo) | 2025",

    "contact.label": "التواصل",
    "contact.title": "لنتحدث",
    "contact.text": "أقيم في عمّان، الأردن، وأبحث عن فرص مبتدئين في تطوير الواجهات أو الويب أو أتمتة الذكاء الاصطناعي أو n8n — حضوريًا أو عن بُعد.",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.copyEmail": "نسخ البريد",
    "contact.copied": "تم نسخ البريد",
    "contact.copyFailed": "تعذّر النسخ تلقائيًا — تم تحديد البريد، اضغط Ctrl+C.",
    "contact.locationLabel": "الموقع",
    "contact.location": "عمّان، الأردن (UTC+3)",
    "contact.availabilityLabel": "الإتاحة",
    "contact.availability": "وظائف مبتدئين وعمل حر",
    "contact.emailBtn": "أرسل بريدًا",
    "contact.linkedinBtn": "LinkedIn",
    "contact.githubBtn": "GitHub",
    "contact.cvLabel": "السير الذاتية",
    "contact.cvFrontend": "سيرة الواجهات (PDF)",
    "contact.cvAutomation": "سيرة الأتمتة (PDF)",

    "footer.top": "العودة إلى الأعلى",
    "footer.navAria": "روابط التذييل",
    "top.aria": "العودة إلى الأعلى",
    "lightbox.close": "إغلاق",
    "lightbox.aria": "معاينة صورة",
    "lightbox.open": "تكبير الصورة"
  }
};

/* ---------- Language ---------- */
const langBtn = document.getElementById("langBtn");

function currentLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

function updateMeta(dict) {
  document.title = dict["meta.title"];

  const pairs = [
    ['meta[name="description"]', dict["meta.description"]],
    ['meta[property="og:title"]', dict["meta.title"]],
    ['meta[property="og:description"]', dict["meta.description"]],
    ['meta[name="twitter:title"]', dict["meta.title"]],
    ['meta[name="twitter:description"]', dict["meta.description"]]
  ];

  pairs.forEach(([selector, value]) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  });
}

function applyLang(lang) {
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  if (langBtn) {
    // The button shows the *other* language.
    langBtn.textContent = lang === "ar" ? "English" : "العربية";
    langBtn.setAttribute("lang", lang === "ar" ? "en" : "ar");
  }

  updateMeta(dict);

  try { localStorage.setItem("mh-lang", lang); } catch (e) {}

  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}

if (langBtn) {
  langBtn.addEventListener("click", () => {
    applyLang(currentLang() === "ar" ? "en" : "ar");
  });
}

applyLang(currentLang());

/* ---------- Mobile navigation ---------- */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

function closeNav() {
  if (!navMenu || !navToggle) return;
  navMenu.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeNav();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("is-open") &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeNav();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 781px)");
  const syncNavMode = () => { if (desktopQuery.matches) closeNav(); };

  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", syncNavMode);
  else if (desktopQuery.addListener) desktopQuery.addListener(syncNavMode);
}

/* ---------- Active navigation link ---------- */
const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveSection(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + id;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

if (navSections.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    },
    { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
  );

  navSections.forEach((section) => spy.observe(section));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveSection(link.getAttribute("href").slice(1));
    });
  });

  const logo = document.querySelector(".logo");
  if (logo) logo.addEventListener("click", () => setActiveSection(""));
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
const lightboxClose = document.getElementById("lightboxClose");
const shotImages = Array.from(document.querySelectorAll(".flow .shot img"));
let lastFocused = null;

function labelShotImages() {
  if (!shotImages.length) return;
  const dict = translations[currentLang()];

  shotImages.forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    const alt = img.getAttribute("alt") || "";
    img.setAttribute("aria-label", (dict["lightbox.open"] || "Enlarge image") + ": " + alt);
  });
}

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImg || !lightboxClose) return;
  lastFocused = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  if (lightboxImg) {
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
  }
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  lastFocused = null;
}

if (lightbox && lightboxClose) {
  shotImages.forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.src, img.alt));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(img.src, img.alt);
      }
    });
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
    }

    if (e.key === "Tab") {
      // The close button is the only control in the dialog.
      e.preventDefault();
      lightboxClose.focus();
    }
  });
}

document.addEventListener("langchange", labelShotImages);
labelShotImages();

/* ---------- Copy email ---------- */
const copyEmailBtn = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");
let copyTimer = null;

function showCopyStatus(text) {
  if (!copyStatus) return;
  copyStatus.textContent = text;
  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    copyStatus.textContent = "";
  }, 2500);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      return ok;
    } catch (err) {
      return false;
    }
  }
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "";
    const ok = await copyText(email);
    const dict = translations[currentLang()];

    if (!ok) {
      // Keep the address reachable if the browser blocks clipboard access.
      const link = document.querySelector(".contact-value a");
      if (link && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(link);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }

    if (copyStatus) {
      copyStatus.classList.toggle("is-ok", ok);
      copyStatus.classList.toggle("is-error", !ok);
    }
    showCopyStatus(ok ? dict["contact.copied"] : dict["contact.copyFailed"]);
  });
}

document.addEventListener("langchange", () => {
  if (copyStatus) {
    copyStatus.textContent = "";
    copyStatus.classList.remove("is-ok", "is-error");
  }
});

/* ---------- Scroll reveal ---------- */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = Array.from(document.querySelectorAll(".reveal"));

if (prefersReduced || !("IntersectionObserver" in window)) {
  revealElements.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ---------- Back to top ---------- */
const toTop = document.getElementById("toTop");

if (toTop) {
  const SHOW_AFTER = 420;
  let ticking = false;

  function syncToTop() {
    toTop.classList.toggle("is-visible", window.scrollY > SHOW_AFTER);
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(syncToTop);
  }, { passive: true });

  syncToTop();

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, left: 0 });
    setActiveSection("");

    const logo = document.querySelector(".logo");
    if (logo) logo.focus({ preventScroll: true });
  });
}

/* ---------- Footer year ---------- */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
