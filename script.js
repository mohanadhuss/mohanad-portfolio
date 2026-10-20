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
    "hero.title": "Computer Science Graduate | Frontend Developer | Automation & AI Agents",
    "hero.bio": "Computer Science graduate building responsive web applications and AI workflow automation. I shipped an AI sales & support assistant with n8n, OpenAI, Telegram and Google Sheets, and a task management app with plain JavaScript.",
    "hero.name": "Mohanad Hussein",
    "hero.ctaContact": "Contact me",
    "hero.ctaCV": "Download CV",
    "link.email": "Email",

    "about.label": "About",
    "about.title": "Practical interfaces and automated workflows",
    "about.p1": "Computer Science graduate (2025) with hands-on project experience in AI workflow automation and front-end development. I have built two flagship projects end to end: an AI sales & support assistant, and a task management web app.",
    "about.p2": "I am looking for a junior developer opportunity — or freelance work — to apply practical problem-solving skills and build reliable, user-focused solutions.",
    "about.basedLabel": "Based in",
    "about.langsTitle": "Languages",
    "about.arabic": "Arabic — Native",
    "about.english": "English — Intermediate",
    "about.statusTitle": "Status",
    "about.status": "Available for junior roles & freelance",

    "projects.label": "Projects",
    "projects.title": "Selected work",

    "spiron.status": "Completed — personal project",
    "spiron.sub": "AI Sales & Support Automation",
    "spiron.desc": "An AI sales and support assistant that answers customer inquiries using product and service information, connecting Telegram with Google Sheets and OpenAI through n8n workflows.",
    "spiron.contrib": "My contribution",
    "spiron.c1": "Developed the conversation workflow and its integrations (Telegram, Google Sheets, OpenAI).",
    "spiron.c2": "Built a sub-workflow for lead lookup, saving and updating, with conversation memory, returning-customer recognition and confirmation steps.",
    "spiron.c3": "Integrated static and dynamic knowledge sources (products, courses, pricing, availability) through AI agent tools.",
    "spiron.c4": "Used JavaScript in n8n Code nodes for message processing, data transformation and lead ID generation.",
    "spiron.c5": "Refined an existing system prompt, built an end-to-end test scenario, and handled ongoing debugging.",
    "spiron.note": "Note: a private project; the main area for future refinement is updating customer records in Google Sheets.",
    "spiron.private": "Private project — no public demo link is available at the moment.",
    "spiron.capMain": "Main workflow — answering customer inquiries from start to finish",
    "spiron.capSub": "Sub-workflow — lead lookup, saving and updating",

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
    "taskora.caption": "Taskora interface — dark mode",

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
    "skill.integrations": "Telegram & Google Sheets Integrations",
    "skill.webhooks": "Webhooks & JSON",
    "skill.memory": "Conversation Memory & Debugging",
    "skill.agents": "AI Agents",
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

    "footer.built": "Built with plain HTML, CSS & JavaScript."
  },

  ar: {
    "nav.about": "نبذة",
    "nav.projects": "المشاريع",
    "nav.skills": "المهارات",
    "nav.education": "التعليم",
    "nav.contact": "التواصل",

    "hero.available": "متاح للعمل — وظائف ومشاريع حرّة",
    "hero.title": "خريج علوم حاسوب | مطوّر واجهات أمامية | أتمتة ووكلاء ذكاء اصطناعي",
    "hero.bio": "خريج علوم حاسوب أعمل على تطبيقات ويب متجاوبة وأتمتة سير عمل بالذكاء الاصطناعي. أنجزت مساعد مبيعات ودعم باستخدام n8n وOpenAI وTelegram وGoogle Sheets، وتطبيق إدارة مهام بـ JavaScript خام.",
    "hero.name": "مهند حسين",
    "hero.ctaContact": "تواصل معي",
    "hero.ctaCV": "تحميل السيرة الذاتية",
    "link.email": "البريد الإلكتروني",

    "about.label": "نبذة",
    "about.title": "واجهات عملية وسير عمل مؤتمت",
    "about.p1": "خريج علوم حاسوب (2025) بخبرة عملية في أتمتة سير العمل بالذكاء الاصطناعي وتطوير الواجهات الأمامية. أنجزت مشروعين رئيسيين من البداية حتى الاختبار: مساعد مبيعات ودعم بالذكاء الاصطناعي، وتطبيق إدارة مهام.",
    "about.p2": "أبحث عن فرصة كمطوّر مبتدئ — أو مشاريع عمل حرّة — لأطبّق مهاراتي العملية في حل المشكلات وبناء حلول موثوقة تخدم المستخدم أولًا.",
    "about.basedLabel": "مقر الإقامة",
    "about.langsTitle": "اللغات",
    "about.arabic": "العربية — لغة أم",
    "about.english": "الإنجليزية — متوسط",
    "about.statusTitle": "الحالة",
    "about.status": "متاح لوظائف المبتدئين والعمل الحر",

    "projects.label": "المشاريع",
    "projects.title": "أعمال مختارة",

    "spiron.status": "مكتمل — مشروع شخصي",
    "spiron.sub": "أتمتة المبيعات والدعم بالذكاء الاصطناعي",
    "spiron.desc": "مساعد مبيعات ودعم يردّ على استفسارات العملاء اعتمادًا على معلومات المنتجات والخدمات، ويربط Telegram مع Google Sheets وOpenAI عبر سير عمل n8n.",
    "spiron.contrib": "مساهمتي في المشروع",
    "spiron.c1": "تطوير سير عمل المحادثة وتكاملاته (Telegram وGoogle Sheets وOpenAI).",
    "spiron.c2": "بناء سير عمل فرعي لبحث العميل المحتمل وحفظه وتحديثه، مع ذاكرة محادثة وتمييز العملاء العائدين وخطوات تأكيد.",
    "spiron.c3": "دمج مصادر معرفة ثابتة وديناميكية (المنتجات، الدورات، الأسعار، التوفر) عبر أدوات الوكيل الذكي.",
    "spiron.c4": "استخدام JavaScript داخل عقد Code في n8n لمعالجة الرسائل وتحويل البيانات وتوليد معرّفات العملاء.",
    "spiron.c5": "تطوير موجّه النظام (System Prompt) اعتمادًا على نسخة سابقة، وبناء سيناريو اختبار متكامل مع معالجة الأخطاء المستمرة.",
    "spiron.note": "ملاحظة: مشروع خاص؛ وأبرز ما يمكن تحسينه لاحقًا هو تحديث سجلّات العملاء في Google Sheets.",
    "spiron.private": "مشروع خاص — لا يتوفر رابط تجربة عام حاليًا.",
    "spiron.capMain": "سير العمل الرئيسي — الرد على استفسارات العملاء من البداية للنهاية",
    "spiron.capSub": "سير العمل الفرعي — بحث العميل المحتمل وحفظه وتحديثه",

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
    "taskora.caption": "واجهة Taskora — الوضع الداكن",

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
    "skill.integrations": "تكاملات Telegram وGoogle Sheets",
    "skill.webhooks": "Webhooks وJSON",
    "skill.memory": "ذاكرة المحادثات ومعالجة الأخطاء",
    "skill.agents": "وكلاء الذكاء الاصطناعي",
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

    "footer.built": "صُمّم وبُني بـ HTML وCSS وJavaScript خام."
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
}

langBtn.addEventListener("click", () => {
  applyLang(currentLang() === "ar" ? "en" : "ar");
});

applyLang(currentLang());

/* ---------- Skills marquee: endless auto-scroll + drag (mouse & touch) ---------- */
const marquee = document.querySelector(".marquee");
const marqueeTrack = document.querySelector(".marquee-track");

if (marquee && marqueeTrack) {
  // Duplicate items so the loop never runs out of content
  const clone = marqueeTrack.cloneNode(true);
  clone.querySelectorAll("*").forEach((el) => el.setAttribute("aria-hidden", "true"));
  marqueeTrack.append(...clone.children);

  const SPEED = 36; // px per second (same pace as the old 45s loop)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let halfWidth = 0; // width of one copy = the loop period
  let x = 0;         // current translateX in px, kept within [-halfWidth, 0]
  let dragging = false;
  let lastPointerX = 0;
  let lastTime = 0;

  function wrap() {
    if (halfWidth <= 0) return;
    while (x >= 0) x -= halfWidth;
    while (x <= -halfWidth) x += halfWidth;
  }

  function draw() {
    marqueeTrack.style.transform = "translateX(" + x + "px)";
  }

  function measure() {
    const prev = halfWidth;
    halfWidth = marqueeTrack.scrollWidth / 2;
    if (prev > 0 && halfWidth > 0) x = (x / prev) * halfWidth; // keep phase on resize
    wrap();
    draw();
  }

  measure();
  if ("ResizeObserver" in window) new ResizeObserver(measure).observe(marqueeTrack);

  function tick(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.1) : 0;
    lastTime = now;
    if (!dragging) {
      // English scrolls left-to-right, Arabic right-to-left
      x += (document.documentElement.lang === "ar" ? -1 : 1) * SPEED * dt;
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

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
