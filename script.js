/* ============================================================
   Mohanad Hussein — Portfolio
   Language toggle (EN / AR + RTL), mobile nav, scroll reveal
   ============================================================ */

const translations = {
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.available": "Open to work — jobs & freelance",
    "hero.title": "Junior Front-End Developer | AI Automation & n8n Workflows",
    "hero.bio": "Junior front-end developer and AI automation builder. I built N-Pulse AI — an n8n, OpenAI and Pinecone platform that classifies and routes citizen reports — and Taskora, a responsive task manager built with plain JavaScript.",
    "hero.name": "Mohanad Hussein",
    "hero.ctaContact": "Contact me",
    "hero.ctaCVFrontend": "CV — Frontend",
    "hero.ctaCVAutomation": "CV — Automation",
    "link.email": "Email",

    "about.label": "About",
    "about.title": "Practical interfaces and automated workflows",
    "about.p1": "Computer Science graduate and junior front-end developer with hands-on AI automation experience. I build responsive interfaces with JavaScript, HTML and CSS, and end-to-end workflows with n8n, OpenAI and Pinecone RAG — including Taskora, a task manager with full CRUD, search and Local Storage, and the N-Pulse AI reporting portal with token-based authentication and role-based access.",
    "about.p2": "Seeking a junior front-end or AI automation role where I can grow while shipping clean, user-focused products.",
    "about.basedLabel": "Based in",
    "about.langsTitle": "Languages",
    "about.arabic": "Arabic — Native",
    "about.english": "English — Intermediate (Strong Written Communication)",
    "about.statusTitle": "Status",
    "about.status": "Available for junior roles & freelance",

    "projects.label": "Projects",
    "projects.title": "Selected work",

    "npulse.status": "Completed — personal project",
    "npulse.sub": "Municipal Infrastructure Reporting & Triage System",
    "npulse.desc": "A smart neighborhood issue-reporting platform built on n8n. Citizens submit reports (roads, water, electricity, waste, public safety) through a web form, an AI agent classifies each one using a RAG knowledge base, and the report is stored, tracked and routed to the responsible department.",
    "npulse.contrib": "My contribution",
    "npulse.c1": "Built the end-to-end intake workflow: form → validation → AI classification → tracking ID → Supabase, Google Sheets and confirmation email.",
    "npulse.c2": "Designed a five-document RAG knowledge base and a separate ingestion workflow that embeds and indexes it into Pinecone.",
    "npulse.c3": "Implemented an AI agent (OpenAI + Pinecone) that assigns department, priority and category from free-text reports.",
    "npulse.c4": "Built a secure SCRM webhook protected by Supabase JWT, with department authorization and proper 400/401/403/404 responses.",
    "npulse.c5": "Added employee notifications with formatted RTL emails, Supabase Storage image uploads and a Google Sheets backup.",
    "npulse.note": "Open source: every n8n workflow, the RAG knowledge base and a full setup guide are published on GitHub.",
    "npulse.repo": "GitHub repository",
    "npulse.how": "How it works",
    "npulse.howSub": "Three n8n workflows behind the platform — pick a step to preview it.",
    "npulse.tab1": "Report intake",
    "npulse.tab2": "Employee update",
    "npulse.tab3": "Alerting",
    "npulse.cap1": "Citizens submit a report, the AI classifies it with the RAG knowledge base, then it is stored and a confirmation is sent.",
    "npulse.cap2": "The employee's identity and department are verified, the report is updated, the citizen is notified and a backup is saved.",
    "npulse.cap3": "A new report triggers a lookup for the responsible employee and sends an instant email alert with the report details.",

    "taskora.status": "Completed — personal project",
    "taskora.sub": "Task Management Web Application",
    "taskora.desc": "A responsive task management web app built with plain HTML, CSS and JavaScript, with a clean interface that supports dark and light mode.",
    "taskora.features": "Features",
    "taskora.c1": "Full CRUD functionality: create, read, update and delete tasks.",
    "taskora.c2": "Real-time search and a filtering system for easy task navigation.",
    "taskora.c3": "Data persistence with Local Storage, kept after closing the browser.",
    "taskora.c4": "Interactive UI behaviour through DOM manipulation and event-driven JavaScript.",
    "taskora.demo": "Live demo",
    "taskora.repo": "GitHub repository",
    "taskora.how": "How it looks",
    "taskora.howSub": "Two themes, one task manager — tap a tab to preview it.",
    "taskora.tab1": "Dark mode",
    "taskora.tab2": "Light mode",
    "taskora.cap1": "Taskora interface — dark mode",
    "taskora.cap2": "Taskora interface — light mode",

    "skills.label": "Skills",
    "skills.title": "My skills at their current levels",
    "skills.frontend": "Front-End",
    "skills.ai": "AI & Automation",
    "skills.tools": "Tools",
    "skills.note": "Levels reflect my current hands-on experience — not future goals.",

    "skill.responsive": "Responsive Web Design",
    "skill.js": "JavaScript (ES6+)",
    "skill.dom": "DOM Manipulation",
    "skill.storage": "Local Storage",
    "skill.crud": "CRUD Operations",
    "skill.n8n": "n8n & Workflow Automation",
    "skill.openai": "OpenAI & AI Agents",
    "skill.prompts": "System Prompts",
    "skill.integrations": "Google Sheets Integrations",
    "skill.webhooks": "Webhooks & JSON",
    "skill.memory": "Conversation Memory & Debugging",
    "skill.agents": "AI Agents",
    "skill.rag": "Pinecone (RAG)",
    "skill.jwt": "JWT / Token-Based Auth & RBAC",
    "skill.gmail": "Gmail API",
    "skills.alsoLabel": "Also working with:",

    "level.basic": "Basic",
    "level.intermediate": "Intermediate",
    "level.strong": "Strong",
    "level.learning": "Learning & improving",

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
    "contact.title": "Get in touch",
    "contact.text": "I am available for junior developer roles and freelance work — in Jordan or remotely. Feel free to reach out.",
    "contact.emailBtn": "Send an email",
    "contact.linkedinBtn": "View LinkedIn",

    "lightbox.close": "Close",
    "lightbox.aria": "Image preview",
    "top.aria": "Back to top",
  },

  ar: {
    "nav.about": "نبذة",
    "nav.projects": "المشاريع",
    "nav.skills": "المهارات",
    "nav.education": "التعليم",
    "nav.contact": "التواصل",

    "hero.available": "متاح للعمل — وظائف ومشاريع حرّة",
    "hero.title": "مطوّر واجهات أمامية مبتدئ | أتمتة بالذكاء الاصطناعي وn8n",
    "hero.bio": "مطوّر واجهات أمامية مبتدئ وأعمل على أتمتة سير العمل بالذكاء الاصطناعي. أنجزت N-Pulse AI، منصة بلاغات مواطنين مبنية على n8n وOpenAI وPinecone تصنّف البلاغات وتوجّهها، وTaskora، تطبيق إدارة مهام متجاوب بـ JavaScript خام.",
    "hero.name": "مهند حسين",
    "hero.ctaContact": "تواصل معي",
    "hero.ctaCVFrontend": "السيرة — واجهات",
    "hero.ctaCVAutomation": "السيرة — أتمتة",
    "link.email": "البريد الإلكتروني",

    "about.label": "نبذة",
    "about.title": "واجهات عملية وسير عمل مؤتمت",
    "about.p1": "خريج علوم حاسوب ومطوّر واجهات أمامية مبتدئ بخبرة عملية في أتمتة الذكاء الاصطناعي. أبني واجهات متجاوبة بـ JavaScript وHTML وCSS، وسير عمل متكامل بـ n8n وOpenAI وPinecone RAG — بما فيها Taskora، تطبيق إدارة مهام بوظائف CRUD كاملة وبحث وحفظ في Local Storage، وN-Pulse AI، بوابة تقارير بنظام مصادقة بالتوكن وصلاحيات حسب القسم.",
    "about.p2": "أبحث عن فرصة مبتدئ في تطوير الواجهات أو أتمتة الذكاء الاصطناعي، أنمو فيها من خلال بناء منتجات نظيفة تخدم المستخدم أولًا.",
    "about.basedLabel": "مقر الإقامة",
    "about.langsTitle": "اللغات",
    "about.arabic": "العربية — لغة أم",
    "about.english": "الإنجليزية — متوسط (تواصل كتابي قوي)",
    "about.statusTitle": "الحالة",
    "about.status": "متاح لوظائف المبتدئين والعمل الحر",

    "projects.label": "المشاريع",
    "projects.title": "أعمال مختارة",

    "npulse.status": "مكتمل — مشروع شخصي",
    "npulse.sub": "نظام بلاغات البنية التحتية البلدية وتصنيفها",
    "npulse.desc": "منصة ذكية لبلاغات الأحياء مبنية على n8n. يرسل المواطن بلاغه (طرق، مياه، كهرباء، نفايات، أمن عام) عبر نموذج ويب، ويصنّفه وكيل ذكاء اصطناعي بالاعتماد على قاعدة معرفة RAG، ثم يُحفظ البلاغ ويُتابَع ويُوجّه إلى القسم المسؤول.",
    "npulse.contrib": "مساهمتي في المشروع",
    "npulse.c1": "بناء سير عمل الاستقبال من البداية للنهاية: النموذج ← التحقق ← التصنيف الذكي ← رقم التتبع ← Supabase وGoogle Sheets وإيميل التأكيد.",
    "npulse.c2": "تصميم قاعدة معرفة RAG من خمسة مستندات وسير عمل مستقل لتضمينها وفهرستها في Pinecone.",
    "npulse.c3": "تطوير وكيل ذكي (OpenAI + Pinecone) يحدّد القسم والأولوية والفئة من نص البلاغ الحر.",
    "npulse.c4": "بناء Webhook آمن لتحديث البلاغات محمي بـ Supabase JWT، مع التحقق من صلاحية القسم واستجابات 400/401/403/404.",
    "npulse.c5": "إضافة إشعارات الموظفين عبر إيميلات HTML منسّقة (RTL)، ورفع الصور إلى Supabase Storage، ونسخة احتياطية على Google Sheets.",
    "npulse.note": "مفتوح المصدر: كل سير عمل n8n وقاعدة المعرفة ودليل تركيب كامل منشورة على GitHub.",
    "npulse.repo": "مستودع GitHub",
    "npulse.how": "كيف يعمل",
    "npulse.howSub": "ثلاثة مسارات عمل في n8n خلف المنصة — اختر خطوة لعرضها.",
    "npulse.tab1": "استقبال البلاغ",
    "npulse.tab2": "تحديث الموظف",
    "npulse.tab3": "الإشعارات",
    "npulse.cap1": "يرسل المواطن بلاغه، ويصنّفه الذكاء الاصطناعي بالاعتماد على قاعدة معرفة RAG، ثم يُخزَّن البلاغ ويُرسَل تأكيد الاستلام.",
    "npulse.cap2": "يتم التحقق من هوية الموظف وقسمه، ثم تحديث البلاغ وإشعار المواطن وحفظ نسخة احتياطية.",
    "npulse.cap3": "وصول بلاغ جديد يفعّل البحث عن الموظف المسؤول عن القسم وإرسال إشعار فوري بالبريد الإلكتروني.",

    "taskora.status": "مكتمل — مشروع شخصي",
    "taskora.sub": "تطبيق ويب لإدارة المهام",
    "taskora.desc": "تطبيق إدارة مهام متجاوب مبني بـ HTML وCSS وJavaScript خام، بواجهة نظيفة تدعم الوضعين الداكن والفاتح.",
    "taskora.features": "الميزات",
    "taskora.c1": "وظائف كاملة: إضافة وقراءة وتعديل وحذف المهام.",
    "taskora.c2": "بحث فوري ونظام تصفية لتسهيل التنقل بين المهام.",
    "taskora.c3": "حفظ البيانات في Local Storage لتدوم بعد إغلاق المتصفح.",
    "taskora.c4": "تفاعل الواجهة عبر DOM manipulation وأحداث JavaScript.",
    "taskora.demo": "تجربة مباشرة",
    "taskora.repo": "مستودع GitHub",
    "taskora.how": "شكل التطبيق",
    "taskora.howSub": "ثيمين لتطبيق واحد — اضغط على تبويب لمعاينته.",
    "taskora.tab1": "الوضع الداكن",
    "taskora.tab2": "الوضع الفاتح",
    "taskora.cap1": "واجهة Taskora — الوضع الداكن",
    "taskora.cap2": "واجهة Taskora — الوضع الفاتح",

    "skills.label": "المهارات",
    "skills.title": "مهاراتي بمستوياتها الحالية",
    "skills.frontend": "الواجهات الأمامية",
    "skills.ai": "الذكاء الاصطناعي والأتمتة",
    "skills.tools": "الأدوات",
    "skills.note": "المستويات تعكس خبرتي العملية الحالية — وليست أهدافًا مستقبلية.",

    "skill.responsive": "التصميم المتجاوب",
    "skill.js": "JavaScript (ES6+)",
    "skill.dom": "التعامل مع DOM",
    "skill.storage": "Local Storage",
    "skill.crud": "عمليات CRUD",
    "skill.n8n": "n8n وأتمتة سير العمل",
    "skill.openai": "OpenAI ووكلاء الذكاء الاصطناعي",
    "skill.prompts": "موجهات النظام (System Prompts)",
    "skill.integrations": "تكاملات Google Sheets",
    "skill.webhooks": "Webhooks وJSON",
    "skill.memory": "ذاكرة المحادثات ومعالجة الأخطاء",
    "skill.agents": "وكلاء الذكاء الاصطناعي",
    "skill.rag": "Pinecone (RAG)",
    "skill.jwt": "JWT / مصادقة بالتوكن وRBAC",
    "skill.gmail": "Gmail API",
    "skills.alsoLabel": "وأعمل أيضًا مع:",

    "level.basic": "أساسي",
    "level.intermediate": "متوسط",
    "level.strong": "قوي",
    "level.learning": "مرحلة التعلّم والتحسين",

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
    "contact.title": "تواصل معي",
    "contact.text": "متاح لوظائف مطوّر مبتدئ ومشاريع عمل حرّة — في الأردن أو عن بُعد. لا تتردد في مراسلتي.",
    "contact.emailBtn": "أرسل بريدًا إلكترونيًا",
    "contact.linkedinBtn": "عرض ملف LinkedIn",

    "lightbox.close": "إغلاق",
    "lightbox.aria": "معاينة صورة",
    "top.aria": "العودة إلى الأعلى"
  }
};

/* ---------- Language ---------- */
const langBtn = document.getElementById("langBtn");

function currentLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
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

  // Button shows the *other* language
  langBtn.textContent = lang === "ar" ? "English" : "العربية";

  try { localStorage.setItem("mh-lang", lang); } catch (e) {}

  // Let other components (e.g. the skills marquee) react to the switch
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}

langBtn.addEventListener("click", () => {
  applyLang(currentLang() === "ar" ? "en" : "ar");
});

applyLang(currentLang());

/* ---------- Skills marquee: endless auto-scroll + drag (mouse & touch) ---------- */
const marquee = document.querySelector(".marquee");
const marqueeTrack = document.querySelector(".marquee-track");

if (marquee && marqueeTrack) {
  const gap = parseFloat(getComputedStyle(marqueeTrack).columnGap) || 0;

  // Move the cards into one group, then add an identical copy so the
  // loop can wrap without ever showing an empty edge.
  const group = document.createElement("div");
  group.className = "marquee-group";
  while (marqueeTrack.firstElementChild) group.append(marqueeTrack.firstElementChild);
  group.querySelectorAll("img").forEach((img) => { img.alt = ""; });

  const clone = group.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.querySelectorAll("*").forEach((el) => el.setAttribute("aria-hidden", "true"));
  marqueeTrack.append(group, clone);

  const SPEED = 36; // px per second
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let period = 0;    // distance between the two identical copies
  let x = 0;         // current translateX in px, kept within (-period, 0]
  let dragging = false;
  let lastPointerX = 0;
  let lastTime = 0;

  // English: cards travel left -> right. Arabic: cards travel right -> left.
  const direction = () => (document.documentElement.lang === "ar" ? -1 : 1);

  function wrap() {
    if (period <= 0) return;
    while (x > 0) x -= period;
    while (x <= -period) x += period;
  }

  function draw() {
    marqueeTrack.style.transform = "translateX(" + x + "px)";
  }

  // Show the first card where that language starts reading:
  // English at the left edge, Arabic at the right edge.
  function homePhase() {
    const w = marquee.clientWidth;
    const g = group.offsetWidth;
    return direction() === 1 ? 0 : Math.min(0, w - g);
  }

  function measure() {
    period = group.offsetWidth + gap;
    x = homePhase();
    wrap();
    draw();
  }

  measure();

  window.addEventListener("resize", measure, { passive: true });
  document.addEventListener("langchange", () => { measure(); lastTime = 0; });

  function tick(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.1) : 0;
    lastTime = now;
    if (!dragging) {
      x += direction() * SPEED * dt;
      wrap();
      draw();
    }
    requestAnimationFrame(tick);
  }

  if (!reduceMotion) requestAnimationFrame(tick);

  /* Drag to scrub — mouse or touch. Vertical page scrolling stays native. */
  marquee.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    lastPointerX = e.clientX;
    lastTime = 0;
    marquee.classList.add("is-dragging");
    try { marquee.setPointerCapture(e.pointerId); } catch (err) {}
  });

  marquee.addEventListener("pointermove", (e) => {
    if (!dragging || !e.isPrimary) return;
    x += e.clientX - lastPointerX;
    lastPointerX = e.clientX;
    wrap();
    draw();
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    lastTime = 0; // resume the auto-scroll without a time jump
    marquee.classList.remove("is-dragging");
    try { marquee.releasePointerCapture(e.pointerId); } catch (err) {}
  }

  marquee.addEventListener("pointerup", endDrag);
  marquee.addEventListener("pointercancel", endDrag);
  marquee.addEventListener("dragstart", (e) => e.preventDefault());
}

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Lightbox: click a project screenshot to enlarge ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxClose = document.getElementById("lightboxClose");
let lastFocused = null;

function openLightbox(src, alt) {
  lastFocused = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.removeAttribute("src");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".shot img").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img.src, img.alt));
});

lightbox.addEventListener("click", closeLightbox);
lightboxClose.addEventListener("click", (e) => { e.stopPropagation(); closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

/* ---------- Scroll reveal ---------- */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReduced || !("IntersectionObserver" in window)) {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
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

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ---------- Back to top ---------- */
const toTop = document.getElementById("toTop");

if (toTop) {
  const SHOW_AFTER = 420; // px scrolled before the button appears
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
    // Smooth by default (html { scroll-behavior: smooth });
    // instantly when the visitor asked for reduced motion.
    window.scrollTo({ top: 0, left: 0 });

    // Keep keyboard users anchored somewhere sensible after the jump.
    const logo = document.querySelector(".logo");
    if (logo) logo.focus({ preventScroll: true });
  });
}

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
