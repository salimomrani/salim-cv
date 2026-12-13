const html = document.documentElement;

// Translations
const translations = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "hero.badge": "Currently on assignment, open to conversations",
    "hero.tagline":
      "I lead development of the <em>BRED</em> CRM using Angular, Spring Boot and Codex. At Saint-Gobain, I cut Jest test time from <em>30 to 14 minutes</em>.",
    "hero.stats.years": "years of experience",
    "hero.stats.companies": "companies",
    "hero.cta.contact": "Contact me",
    "hero.cta.download": "Download CV",
    "hero.scroll": "Explore",
    "hero.role": "Senior full-stack developer",
    "about.title": "About",
    "about.intro":
      "I’m a freelance developer specializing in <strong>Angular and Java / Spring Boot</strong> with over 10 years of experience in banking, distribution, energy, insurance and manufacturing.",
    "about.body":
      "At Saint-Gobain, I led the Angular 9 to 15 migration for an ERP used by <strong>15,000 people</strong>. At BRED, I use OpenSpec to define business requirements and Codex to implement, test and review changes before acceptance testing.",
    "about.location": "Location",
    "about.education": "Education",
    "about.educationValue": "Master IT & IS Expert",
    "about.languages": "Languages",
    "about.languagesValue": "FR native • EN professional (TOEIC 885)",
    "skills.title": "Tech Stack",
    "skills.methodologies": "Methodologies",
    "experience.title": "Experience",
    "experience.bred.duration": "Current",
    "experience.bred.date": "May 2026 – Present",
    "experience.bred.project": "Enterprise CRM design and development",
    "experience.bred.achievement1": "Leading development with OpenAI Codex across Angular micro-frontends (Native Federation) and Java / Spring Boot services",
    "experience.bred.achievement2": "Translating business needs into OpenSpec specifications covering architecture, API contracts, tasks, acceptance criteria and tests",
    "experience.bred.achievement3": "Tracking requirements through acceptance testing and using AI for code reviews, testing, deployment and troubleshooting",
    "experience.sg.duration": "3 yrs",
    "experience.sg.date": "Apr 2022 – May 2025",
    "experience.sg.role":
      "Front-End Angular Developer (70%) / Back-End Java (30%)",
    "experience.sg.project":
      "ERP ATLAS Project — <strong>15,000 users</strong>",
    "experience.sg.achievement1":
      "Diagnosed and fixed memory leaks using Chrome DevTools",
    "experience.sg.achievement2":
      "Jest tests optimization: <strong>30 min → 14 min (-53%)</strong> via direct component instantiation",
    "experience.sg.achievement3":
      "Led the Angular 9 to 15 migration and modernized state management with NgRx and ComponentStore",
    "experience.sg.achievement4":
      "Developed <strong>Spring Boot</strong> microservices and defined SAP interface contracts for orders and inventory",
    "experience.te.duration": "3 yrs",
    "experience.te.date": "Feb 2019 – Mar 2022",
    "experience.te.role": "Software Engineer",
    "experience.te.achievement1":
      "Created a <strong>Full-Stack Angular/Laravel skeleton</strong> to accelerate project startups",
    "experience.te.achievement2":
      "Web & mobile apps: fluid comparison, Air Total Card, interactive digital walls",
    "experience.te.achievement3":
      "<strong>Security audits</strong> and team training on best practices",
    "experience.al.duration": "1 yr 3 mos",
    "experience.al.date": "Oct 2017 – Jan 2019",
    "experience.al.role": "Full-Stack Developer",
    "experience.al.project": 'European regulatory project "Duty of Advice"',
    "experience.al.achievement1":
      "<strong>Architecture setup</strong> Angular 5 → 7 from scratch",
    "experience.al.achievement2":
      "Complete redesign from AngularJS, new features",
    "experience.al.achievement3":
      "CI/CD Jenkins, code reviews and Agile sprints",
    "experience.ap.duration": "3 yrs",
    "experience.ap.date": "Oct 2014 – Sept 2017",
    "experience.ap.role": "Full-Stack Developer",
    "experience.ap.project": "Industrial management applications",
    "experience.ap.achievement1":
      "Spare parts order management app (PHP/Laravel/VueJS)",
    "experience.ap.achievement2":
      "Industrial maintenance app (Java EE/PrimeFaces)",
    "experience.ap.achievement3": "Requirements documentation, user training",
    "projects.title": "Projects",
    "projects.truck.date": "Dec 2025",
    "projects.truck.desc":
      "Real-time GPS Tracking System with microservices architecture",
    "projects.truck.feature1": "5 event-driven microservices (Kafka)",
    "projects.truck.feature2": "Interactive map WebSocket + OSRM",
    "projects.truck.feature3": "React Native mobile app",
    "projects.truck.feature4": "Terraform + K8s AWS infrastructure",
    "projects.viewGithub": "View on GitHub",
    "projects.forgekit.date": "Feb 2026",
    "projects.forgekit.desc":
      "Full-stack scaffolding CLI — a production-ready project in one command (<strong>Spring Boot, FastAPI, Angular, React</strong>).",
    "projects.forgekit.feature1":
      "Multi-backend: Spring Boot (Java 21) or FastAPI (Python 3.12)",
    "projects.forgekit.feature2":
      "Multi-frontend: Angular 19 (NgRx SignalStore) or React 19 (Vite + Tailwind CSS v4)",
    "projects.forgekit.feature3":
      "JWT Auth, GitHub Actions CI/CD, Docker Compose included",
    "projects.forgekit.feature4":
      "Claude Code integration + Speckit workflow (spec → plan → tasks → TDD)",
    "projects.hra.date": "Feb 2026",
    "projects.hra.desc":
      "Intelligent HR assistant powered by <strong>RAG</strong> (Retrieval-Augmented Generation)",
    "projects.hra.feature1": "Spring AI + Ollama for augmented generation",
    "projects.hra.feature2":
      "Angular 21 frontend with conversational interface",
    "projects.hra.feature3": "pgvector for embedding storage",
    "projects.hra.feature4": "Redis cache for performance",
    "projects.ragkit.date": "Feb 2026",
    "projects.ragkit.desc":
      "<strong>RAG</strong> API + Angular UI — modular, local-first augmented generation pipeline",
    "projects.ragkit.feature1": "FastAPI + LangChain for the RAG pipeline",
    "projects.ragkit.feature2": "ChromaDB for vector storage",
    "projects.ragkit.feature3": "Ollama for local LLM inference",
    "projects.ragkit.feature4":
      "Angular 21 frontend with conversational interface",
    "projects.blog.date": "Nov 2025",
    "projects.blog.title": "Tech Blog",
    "projects.blog.desc":
      "Modern Full-Stack deployed on <strong>Kubernetes (EKS)</strong>",
    "projects.blog.feature2": "Complete CI/CD: GitLab CI, Docker Buildx, kOps",
    "projects.blog.feature3": "Infrastructure as Code on AWS EKS",
    "contact.intro": "Let’s talk about your project.",
  },
  fr: {
    "nav.about": "Profil",
    "nav.experience": "Parcours",
    "nav.projects": "Projets",
    "hero.badge": "En mission, ouvert aux échanges",
    "hero.tagline":
      "Je pilote le développement du CRM de la <em>BRED</em> avec Angular, Spring Boot et Codex. Chez Saint-Gobain, j’ai réduit la durée des tests Jest de <em>30 à 14 minutes</em>.",
    "hero.stats.years": "ans d’expérience",
    "hero.stats.companies": "entreprises",
    "hero.cta.contact": "Me contacter",
    "hero.cta.download": "Télécharger le CV",
    "hero.scroll": "Découvrir",
    "hero.role": "Développeur full-stack senior",
    "about.title": "À propos",
    "about.intro":
      "Développeur freelance spécialisé en <strong>Angular et Java / Spring Boot</strong>, j’ai plus de 10 ans d’expérience dans la banque, la distribution, l’énergie, l’assurance et l’industrie.",
    "about.body":
      "Chez Saint-Gobain, j’ai piloté la migration d’Angular 9 vers 15 sur un ERP utilisé par <strong>15 000 personnes</strong>. Aujourd’hui à la BRED, je formalise les besoins métier avec OpenSpec et j’utilise Codex pour développer, tester et relire le code avant la recette.",
    "about.location": "Localisation",
    "about.education": "Formation",
    "about.educationValue": "Master Expert Info & SI",
    "about.languages": "Langues",
    "about.languagesValue": "FR natif • EN pro (TOEIC 885)",
    "skills.title": "Stack technique",
    "skills.methodologies": "Méthodologies",
    "experience.title": "Parcours",
    "experience.bred.duration": "En cours",
    "experience.bred.date": "Mai 2026 – Aujourd’hui",
    "experience.bred.project": "Conception et évolution du CRM d’entreprise",
    "experience.bred.achievement1": "Pilotage du développement avec OpenAI Codex, des micro-frontends Angular (Native Federation) aux services Java et Spring Boot",
    "experience.bred.achievement2": "Traduction des besoins métier en spécifications OpenSpec couvrant l’architecture, les contrats d’API, les tâches, les critères d’acceptation et les tests",
    "experience.bred.achievement3": "Mise en place d’un suivi des exigences jusqu’à la recette. Utilisation de l’IA pour la revue de code, les tests, le déploiement et le diagnostic des erreurs",
    "experience.sg.duration": "3 ans",
    "experience.sg.date": "Avril 2022 – Mai 2025",
    "experience.sg.role":
      "Développeur Front-End Angular (70%) / Back-End Java (30%)",
    "experience.sg.project":
      "Projet ERP ATLAS — <strong>15 000 utilisateurs</strong>",
    "experience.sg.achievement1":
      "Diagnostic et correction de fuites mémoire avec les outils de profilage de Chrome",
    "experience.sg.achievement2":
      "Optimisation des tests Jest : <strong>30 min → 14 min (-53%)</strong> via instanciation directe des composants",
    "experience.sg.achievement3":
      "Pilotage de la migration d’Angular 9 vers 15 et modernisation de la gestion d’état avec NgRx et ComponentStore",
    "experience.sg.achievement4":
      "Développement de microservices <strong>Spring Boot</strong> et définition des contrats d’interface avec SAP pour les commandes et les stocks",
    "experience.te.duration": "3 ans",
    "experience.te.date": "Févr. 2019 – Mars 2022",
    "experience.te.role": "Software Engineer",
    "experience.te.achievement1":
      "Création d'un <strong>skeleton Full-Stack Angular/Laravel</strong> pour accélérer le démarrage des projets",
    "experience.te.achievement2":
      "Apps web & mobile : comparaison fluides, Carte Air Total, murs digitaux interactifs",
    "experience.te.achievement3":
      "<strong>Audits de sécurité</strong> et formation des équipes sur les bonnes pratiques",
    "experience.al.duration": "1 an et 3 mois",
    "experience.al.date": "Oct. 2017 – Janv. 2019",
    "experience.al.role": "Développeur Full-Stack",
    "experience.al.project":
      'Projet réglementaire européen "Devoir de Conseil"',
    "experience.al.achievement1":
      "<strong>Mise en place de l'architecture</strong> Angular 5 → 7 from scratch",
    "experience.al.achievement2":
      "Refonte complète depuis AngularJS, nouvelles fonctionnalités",
    "experience.al.achievement3":
      "CI/CD Jenkins, revues de code et sprints Agile",
    "experience.ap.duration": "3 ans",
    "experience.ap.date": "Oct. 2014 – Sept. 2017",
    "experience.ap.role": "Développeur Full-Stack",
    "experience.ap.project": "Applications de gestion industrielle",
    "experience.ap.achievement1":
      "App gestion commandes pièces détachées (PHP/Laravel/VueJS)",
    "experience.ap.achievement2":
      "App maintenance industrielle (Java EE/PrimeFaces)",
    "experience.ap.achievement3":
      "Rédaction cahier des charges, formation utilisateurs",
    "projects.title": "Projets",
    "projects.truck.date": "Déc 2025",
    "projects.truck.desc":
      "Système de Tracking GPS temps réel avec architecture microservices",
    "projects.truck.feature1": "5 microservices event-driven (Kafka)",
    "projects.truck.feature2": "Carte interactive WebSocket + OSRM",
    "projects.truck.feature3": "App mobile React Native",
    "projects.truck.feature4": "Infrastructure Terraform + K8s AWS",
    "projects.viewGithub": "Voir sur GitHub",
    "projects.forgekit.date": "Fév 2026",
    "projects.forgekit.desc":
      "CLI de scaffolding full-stack — un projet production-ready en une commande (<strong>Spring Boot, FastAPI, Angular, React</strong>).",
    "projects.forgekit.feature1":
      "Multi-backend : Spring Boot (Java 21) ou FastAPI (Python 3.12)",
    "projects.forgekit.feature2":
      "Multi-frontend : Angular 19 (NgRx SignalStore) ou React 19 (Vite + Tailwind CSS v4)",
    "projects.forgekit.feature3":
      "Auth JWT, CI/CD GitHub Actions, Docker Compose intégrés",
    "projects.forgekit.feature4":
      "Intégration Claude Code + workflow Speckit (spec → plan → tasks → TDD)",
    "projects.hra.date": "Fév 2026",
    "projects.hra.desc":
      "Assistant RH intelligent propulsé par <strong>RAG</strong> (Retrieval-Augmented Generation)",
    "projects.hra.feature1": "Spring AI + Ollama pour la génération augmentée",
    "projects.hra.feature2":
      "Frontend Angular 21 avec interface conversationnelle",
    "projects.hra.feature3": "pgvector pour le stockage d'embeddings",
    "projects.hra.feature4": "Cache Redis pour les performances",
    "projects.ragkit.date": "Fév 2026",
    "projects.ragkit.desc":
      "API <strong>RAG</strong> + UI Angular — pipeline de génération augmentée modulaire et local-first",
    "projects.ragkit.feature1": "FastAPI + LangChain pour le pipeline RAG",
    "projects.ragkit.feature2": "ChromaDB pour le stockage vectoriel",
    "projects.ragkit.feature3": "Ollama pour l'inférence LLM en local",
    "projects.ragkit.feature4":
      "Frontend Angular 21 avec interface conversationnelle",
    "projects.blog.date": "Nov 2025",
    "projects.blog.title": "Blog Technique",
    "projects.blog.desc":
      "Full-Stack moderne déployé sur <strong>Kubernetes (EKS)</strong>",
    "projects.blog.feature2": "CI/CD complète : GitLab CI, Docker Buildx, kOps",
    "projects.blog.feature3": "Infrastructure as Code sur AWS EKS",
    "contact.intro": "Parlons de votre projet.",
  },
};

// Language Toggle
const langToggle = document.querySelector(".lang-toggle");
const langText = document.querySelector(".lang-text");
let currentLang = localStorage.getItem("lang") === "en" ? "en" : "fr";

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);
  html.setAttribute("lang", lang);
  langText.textContent = lang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translation = translations[lang][key];
    if (translation) {
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = translation;
      } else {
        el.textContent = translation;
      }
    }
  });
}

// Initialize language
setLanguage(currentLang);

langToggle.addEventListener("click", () => {
  setLanguage(currentLang === "fr" ? "en" : "fr");
});

// Dark Mode Toggle
const themeToggle = document.querySelector(".theme-toggle");

if (localStorage.getItem("theme") === "light") html.dataset.theme = "light";

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

const menu = document.querySelector(".nav-menu");
const toggle = document.querySelector(".nav-toggle");
function openMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("active", open);
}
toggle.addEventListener("click", () => openMenu(!menu.classList.contains("active")));
document.addEventListener("click", e => {
  if (!toggle.contains(e.target)) openMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("active")) {
    openMenu(false);
    toggle.focus();
  }
});

const motionButton = document.querySelector(".motion");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = reduced.matches || localStorage.getItem("motion") === "off";
const progress = document.querySelector(".progress");
const links = [...menu.querySelectorAll("a")];
const panels = links.map(link => document.querySelector(link.hash));

function readPosition() {
  const max = html.scrollHeight - innerHeight;
  progress.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
  let current = -1;
  panels.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= innerHeight * .42) current = i;
  });
  if (scrollY >= max - 2) current = panels.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
addEventListener("scroll", readPosition, { passive: true });
addEventListener("resize", readPosition);
readPosition();

// Reveal on entry only. Sections remain readable without JavaScript.
const reveal = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    reveal.unobserve(target);
    if (!paused) target.classList.add("enter");
  }
});
document.querySelectorAll(".section-header,.about-intro,.detail-card,.skill-card,.exp-card,.project-card,.contact-link")
  .forEach(element => reveal.observe(element));

// Each project has a different family of contour lines.
document.querySelectorAll(".project-image").forEach((art, i) => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 600 180");
  svg.setAttribute("preserveAspectRatio", "none");
  for (let k = 0; k < 40; k++) {
    const path = document.createElementNS(svg.namespaceURI, "path");
    let d = "";
    for (let x = -20; x <= 620; x += 4) {
      const t = x / 600;
      const y = 12 + k * 4 + 66 * Math.sin(t * (6 + i) + k * .068 + i) * Math.sin(t * 3.14);
      d += (d ? "L" : "M") + x + " " + y.toFixed(1);
    }
    path.setAttribute("d", d);
    svg.append(path);
  }
  art.append(svg);
});

// Orthographic projection of a trefoil tube. Each ring is normal to
// the curve's tangent. Paint far rings first to hide the back crossings.
const canvas = document.querySelector("#knot");
const ctx = canvas.getContext("2d");
const tau = Math.PI * 2;
const { sin, cos } = Math;
const rings = Array.from({ length: 216 }, (_, i) => {
  const t = tau * i / 216;
  return {
    x: sin(t) + 2 * sin(2*t), y: cos(t) - 2 * cos(2*t), z: -sin(3*t),
    dx: cos(t) + 4 * cos(2*t), dy: -sin(t) + 4 * sin(2*t), dz: -3 * cos(3*t),
    phase: t,
  };
});
let time = 0, last = 0, frame = 0, visible = false;
let pitch = 0, yaw = 0, targetPitch = 0, targetYaw = 0;
canvas.addEventListener("pointermove", e => {
  const box = canvas.getBoundingClientRect();
  targetPitch = ((e.clientY - box.top) / box.height - .5) * .85;
  targetYaw = ((e.clientX - box.left) / box.width - .5) * 1.1;
});
canvas.addEventListener("pointerleave", () => { targetPitch = targetYaw = 0; });

function draw() {
  if (!ctx || !canvas.clientWidth) return;
  const size = Math.min(1500, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
  if (canvas.width !== size) canvas.width = canvas.height = size;
  ctx.setTransform(size/8, 0, 0, size/8, size/2, size/2);
  ctx.clearRect(-4, -4, 8, 8);
  const a = .24 * sin(time * .57) + pitch;
  const b = .28 * cos(time * .41) + yaw;
  const c = time * .16 - .38;
  const dark = html.dataset.theme === "dark";
  ctx.rotate(c);
  function project(x, y, z) {
    const depth = y * sin(a) + z * cos(a);
    return [x * cos(b) + depth * sin(b), y * cos(a) - z * sin(a), depth * cos(b) - x * sin(b)];
  }
  const view = rings.map(r => {
    const [x,y,z] = project(r.x,r.y,r.z);
    const [u,v,w] = project(r.dx,r.dy,r.dz);
    return {x,y,z, angle: Math.atan2(v,u), ratio: Math.abs(w)/Math.hypot(u,v,w), phase:r.phase};
  });
  view.sort((p,q) => p.z - q.z);
  ctx.fillStyle = dark ? "#0a110e" : "#f1f5ed";
  ctx.lineWidth = .013;
  for (const r of view) {
    const radius = .72 + .075 * sin(3*r.phase - time * 1.5);
    const glint = Math.pow(.5 + .5 * cos(r.phase * 3 - time * 1.9), 6);
    const light = (dark ? 57 : 31) + r.z * 13 + glint * 18;
    ctx.strokeStyle = dark ? 'hsl('+(82 + 10*r.z)+' 98% '+light+'%)' :
      'hsl(105 76% '+(45-light*.4)+'%)';
    ctx.beginPath();
    ctx.ellipse(r.x,r.y,Math.max(.003,radius*r.ratio),radius,r.angle,0,tau);
    ctx.fill();
    ctx.stroke();
  }
}
function tick(now) {
  if (now - last >= 1000 / 40) {
    time += Math.min(50, now - last) / 1000;
    last = now;
    pitch += (targetPitch - pitch) * .09;
    yaw += (targetYaw - yaw) * .09;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function syncMotion() {
  cancelAnimationFrame(frame);
  html.classList.toggle("paused", paused);
  motionButton.setAttribute("aria-pressed", String(paused));
  motionButton.setAttribute("aria-label", paused ? "Play / Reprendre" : "Pause");
  draw();
  if (visible && !paused && !document.hidden) frame = requestAnimationFrame(tick);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncMotion();
}).observe(canvas);
new ResizeObserver(draw).observe(canvas);
themeToggle.addEventListener("click", draw);
document.addEventListener("visibilitychange", syncMotion);
motionButton.addEventListener("click", () => {
  paused = !paused;
  localStorage.setItem("motion", paused ? "off" : "on");
  syncMotion();
});
reduced.addEventListener("change", () => {
  paused = reduced.matches || localStorage.getItem("motion") === "off";
  syncMotion();
});
syncMotion();

// Google Analytics 4 - Custom Event Tracking
// ===========================================

// Helper function to send GA4 events
function trackEvent(eventName, params = {}) {
  if (
    typeof gtag === "function" &&
    location.hostname !== "localhost" &&
    location.hostname !== "127.0.0.1"
  ) {
    gtag("event", eventName, params);
  }
}

// 1. Scroll Depth Tracking (25%, 50%, 75%, 100%)
const scrollThresholds = [25, 50, 75, 100];
const scrollTriggered = new Set();

window.addEventListener(
  "scroll",
  () => {
    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100);

    scrollThresholds.forEach((threshold) => {
      if (scrollPercent >= threshold && !scrollTriggered.has(threshold)) {
        scrollTriggered.add(threshold);
        trackEvent("scroll_depth", {
          percent_scrolled: threshold,
          page_title: document.title,
        });
      }
    });
  },
  { passive: true },
);

// 2. CTA Button Clicks
document.querySelectorAll(".btn-primary, .btn-ghost").forEach((btn) => {
  btn.addEventListener("click", () => {
    const btnText = btn.textContent.trim();
    const isDownload = btn.hasAttribute("download");

    trackEvent(isDownload ? "cv_download" : "cta_click", {
      button_text: btnText,
      button_type: btn.classList.contains("btn-primary") ? "primary" : "ghost",
    });
  });
});

// 3. Navigation Clicks
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    const section = link.getAttribute("href");
    trackEvent("navigation_click", {
      section_target: section,
      link_text: link.textContent.trim(),
    });
  });
});

// 4. External Links (GitHub, etc.)
document.querySelectorAll('a[target="_blank"]').forEach((link) => {
  link.addEventListener("click", () => {
    trackEvent("external_link_click", {
      link_url: link.href,
      link_text: link.textContent.trim(),
    });
  });
});

// 5. Contact Links (Email, Phone)
document.querySelectorAll(".contact-link").forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    let contactType = "other";

    if (href.startsWith("mailto:")) contactType = "email";
    else if (href.startsWith("tel:")) contactType = "phone";
    else if (href.includes("github")) contactType = "github";

    trackEvent("contact_click", {
      contact_type: contactType,
      contact_value: href,
    });
  });
});

// 6. Section Visibility Tracking
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute("id");
        trackEvent("section_view", {
          section_id: sectionId,
        });
      }
    });
  },
  { threshold: 0.5 },
);

document.querySelectorAll("section[id]").forEach((section) => {
  sectionObserver.observe(section);
});

// 7. Language Toggle Tracking
document.querySelector(".lang-toggle")?.addEventListener("click", () => {
  trackEvent("language_change", {
    new_language: currentLang,
  });
});

// 8. Theme Toggle Tracking
document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const newTheme = html.dataset.theme;
  trackEvent("theme_change", {
    new_theme: newTheme,
  });
});
