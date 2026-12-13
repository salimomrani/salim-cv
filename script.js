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
    "hero.stats.years": "years XP",
    "hero.stats.companies": "companies",
    "hero.cta.contact": "Contact me",
    "hero.cta.download": "Download CV",
    "hero.scroll": "Scroll",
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
    "contact.intro": "Interested in my profile? Feel free to contact me.",
  },
  fr: {
    "nav.about": "Profil",
    "nav.experience": "Parcours",
    "nav.projects": "Projets",
    "hero.badge": "En mission, ouvert aux échanges",
    "hero.tagline":
      "Je pilote le développement du CRM de la <em>BRED</em> avec Angular, Spring Boot et Codex. Chez Saint-Gobain, j’ai réduit la durée des tests Jest de <em>30 à 14 minutes</em>.",
    "hero.stats.years": "ans d'XP",
    "hero.stats.companies": "entreprises",
    "hero.cta.contact": "Me contacter",
    "hero.cta.download": "Télécharger CV",
    "hero.scroll": "Scroll",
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
    "contact.intro": "Intéressé par mon profil ? N'hésitez pas à me contacter.",
  },
};

// Language Toggle
const langToggle = document.querySelector(".lang-toggle");
const langText = document.querySelector(".lang-text");
let currentLang = localStorage.getItem("lang") || "fr";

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

// Check for saved theme preference or default to system preference
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)",
).matches;

if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
} else if (systemPrefersDark) {
  html.setAttribute("data-theme", "dark");
}

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});

// Mobile Navigation Toggle
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  navToggle.classList.toggle("active");
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    navToggle.classList.remove("active");
  });
});

// Navbar background on scroll
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  root: null,
  rootMargin: "-50px",
  threshold: 0.15,
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      // Don't unobserve to allow re-animation on scroll up/down
    }
  });
}, observerOptions);

// Observe all animated elements
const animatedElements = document.querySelectorAll(
  ".fade-in-up, .scale-fade, .slide-in-left, .slide-in-right, .stagger-children, " +
    ".section-header, .about-grid, .skills-grid, .experience-list, .projects-grid, .contact-content",
);

animatedElements.forEach((el) => {
  // Add default fade-in-up class if no animation class present
  if (
    !el.classList.contains("fade-in-up") &&
    !el.classList.contains("scale-fade") &&
    !el.classList.contains("slide-in-left") &&
    !el.classList.contains("slide-in-right") &&
    !el.classList.contains("stagger-children")
  ) {
    el.classList.add("fade-in-up");
  }
  scrollObserver.observe(el);
});

// Add stagger animation to grids
document
  .querySelectorAll(".skills-grid, .about-details, .projects-grid")
  .forEach((el) => {
    el.classList.add("stagger-children");
    scrollObserver.observe(el);
  });

// Observe exp-cards for visibility (they have their own CSS animation)
document.querySelectorAll(".exp-card").forEach((el) => {
  scrollObserver.observe(el);
});

// Parallax effect for hero gradient
const heroGradient = document.querySelector(".hero-gradient");
if (heroGradient) {
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.3;
      heroGradient.style.transform = `translateY(${rate}px)`;
    },
    { passive: true },
  );
}

// Mouse move parallax for floating badges
const floatingBadges = document.querySelectorAll(".floating-badge");
if (floatingBadges.length > 0) {
  document.addEventListener(
    "mousemove",
    (e) => {
      const mouseX = e.clientX / window.innerWidth - 0.5;
      const mouseY = e.clientY / window.innerHeight - 0.5;

      floatingBadges.forEach((badge, index) => {
        const depth = (index + 1) * 10;
        const moveX = mouseX * depth;
        const moveY = mouseY * depth;
        badge.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    },
    { passive: true },
  );
}

// Counter animation for stats
const animateCounter = (element, target, duration = 2000) => {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };

  updateCounter();
};

// Observe stats for counter animation
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statValues = entry.target.querySelectorAll(".stat-value");
        statValues.forEach((stat) => {
          const text = stat.textContent;
          const number = parseInt(text);
          if (!isNaN(number) && !stat.dataset.animated) {
            stat.dataset.animated = "true";
            const suffix = text.replace(number, "");
            animateCounter(stat, number, 1500);
            // Re-add suffix after animation
            setTimeout(() => {
              stat.innerHTML = `${number}<span class="stat-plus">${suffix.includes("+") ? "+" : ""}</span>`;
            }, 1600);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

const heroStats = document.querySelector(".hero-stats");
if (heroStats) {
  statsObserver.observe(heroStats);
}

// Active navigation link on scroll
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active");
    } else {
      navLink?.classList.remove("active");
    }
  });
});

// Add active style for nav links
const navActiveStyle = document.createElement("style");
navActiveStyle.textContent = `
    .nav-menu a.active {
        color: var(--primary);
        background: rgba(37, 99, 235, 0.1);
    }
`;
document.head.appendChild(navActiveStyle);

// Typing effect for code block (optional enhancement)
const codeBlock = document.querySelector(".code-block code");
if (codeBlock) {
  const originalHTML = codeBlock.innerHTML;
  codeBlock.innerHTML = "";

  let i = 0;
  const typeWriter = () => {
    if (i < originalHTML.length) {
      // Handle HTML tags
      if (originalHTML[i] === "<") {
        const closeTag = originalHTML.indexOf(">", i);
        codeBlock.innerHTML += originalHTML.substring(i, closeTag + 1);
        i = closeTag + 1;
      } else {
        codeBlock.innerHTML += originalHTML[i];
        i++;
      }
      setTimeout(typeWriter, 15);
    }
  };

  // Start typing effect after a short delay
  setTimeout(typeWriter, 500);
}

// ===========================================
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
    new_language: currentLang === "fr" ? "en" : "fr",
  });
});

// 8. Theme Toggle Tracking
document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const newTheme =
    html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  trackEvent("theme_change", {
    new_theme: newTheme,
  });
});
