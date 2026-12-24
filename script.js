// The HTML contains the complete French version, including when JavaScript is off.
const english = {
  "projects.title": "Projects",
  "experience.title": "Experience",
  "skills.title": "Tech Stack",
  "position": "Senior full-stack developer",
  "bio": "At BRED, I build banking CRM software with Angular and Spring Boot. I use OpenSpec and Codex to turn business requirements into automated tests.",
  "cta": "View projects ↘",
  "mail": "Contact me ↗",
  "overview": "10+ years of experience",
  "spot.contact": "Currently on assignment, open to conversations",
  "projects.forgekit.date": "Feb 2026",
  "projects.forgekit.desc": "One command to start a project with Spring Boot or FastAPI on the server and Angular or React on the client.",
  "features": "Technical details",
  "projects.forgekit.feature1": "Multi-backend: Spring Boot (Java 21) or FastAPI (Python 3.12)",
  "projects.forgekit.feature2": "Multi-frontend: Angular 19 (NgRx SignalStore) or React 19 (Vite + Tailwind CSS v4)",
  "projects.forgekit.feature3": "JWT Auth, GitHub Actions CI/CD, Docker Compose included",
  "projects.forgekit.feature4": "Claude Code integration + Speckit workflow (spec → plan → tasks → TDD)",
  "projects.viewGithub": "View on GitHub",
  "projects.ragkit.date": "Feb 2026",
  "projects.ragkit.desc": "An Angular interface for querying local documents with FastAPI, ChromaDB and Ollama.",
  "projects.ragkit.feature1": "FastAPI + LangChain for the RAG pipeline",
  "projects.ragkit.feature2": "ChromaDB for vector storage",
  "projects.ragkit.feature3": "Ollama for local LLM inference",
  "projects.ragkit.feature4": "Angular 21 frontend with conversational interface",
  "projects.hra.date": "Feb 2026",
  "projects.hra.desc": "An assistant that uses Spring AI and pgvector to find answers to HR questions in internal documents.",
  "projects.hra.feature1": "Spring AI + Ollama for augmented generation",
  "projects.hra.feature2": "Angular 21 frontend with conversational interface",
  "projects.hra.feature3": "pgvector for embedding storage",
  "projects.hra.feature4": "Redis cache for performance",
  "projects.truck.date": "Dec 2025",
  "projects.truck.desc": "Real-time GPS Tracking System with microservices architecture",
  "projects.truck.feature1": "5 event-driven microservices (Kafka)",
  "projects.truck.feature2": "Interactive map WebSocket + OSRM",
  "projects.truck.feature3": "React Native mobile app",
  "projects.truck.feature4": "Terraform + K8s AWS infrastructure",
  "projects.blog.date": "Nov 2025",
  "projects.blog.title": "Tech Blog",
  "projects.blog.desc": "Modern Full-Stack deployed on <strong>Kubernetes (EKS)</strong>",
  "projects.blog.feature2": "Complete CI/CD: GitLab CI, Docker Buildx, kOps",
  "projects.blog.feature3": "Infrastructure as Code on AWS EKS",
  "experience.bred.date": "May 2026 – Present",
  "spot.bred": "I lead development of Angular micro-frontends and Java services. Together with the team, I define API contracts and acceptance criteria.",
  "more": "Role details",
  "experience.bred.project": "Enterprise CRM design and development",
  "experience.bred.achievement1": "Leading development with OpenAI Codex across Angular micro-frontends (Native Federation) and Java / Spring Boot services",
  "experience.bred.achievement2": "Translating business needs into OpenSpec specifications covering architecture, API contracts, tasks, acceptance criteria and tests",
  "experience.bred.achievement3": "Tracking requirements through acceptance testing and using AI for code reviews, testing, deployment and troubleshooting",
  "experience.sg.date": "Apr 2022 – May 2025",
  "experience.sg.role": "Full-stack Angular and Java developer",
  "spot.sg": "I led the Angular 9 to 15 migration for 15,000 users and cut Jest test time from 30 to 14 minutes.",
  "experience.sg.project": "ERP ATLAS Project — <strong>15,000 users</strong>",
  "experience.sg.achievement1": "Diagnosed and fixed memory leaks using Chrome DevTools",
  "experience.sg.achievement2": "Jest tests optimization: <strong>30 min → 14 min (-53%)</strong> via direct component instantiation",
  "experience.sg.achievement3": "Led the Angular 9 to 15 migration and modernized state management with NgRx and ComponentStore",
  "experience.sg.achievement4": "Developed <strong>Spring Boot</strong> microservices and defined SAP interface contracts for orders and inventory",
  "experience.te.date": "Feb 2019 – Mar 2022",
  "experience.te.role": "Software Engineer",
  "spot.te": "I built a reusable Angular and Laravel foundation and developed a fluid comparison tool for business teams.",
  "experience.te.achievement1": "Created a <strong>Full-Stack Angular/Laravel skeleton</strong> to accelerate project startups",
  "experience.te.achievement2": "Web & mobile apps: fluid comparison, Air Total Card, interactive digital walls",
  "experience.te.achievement3": "<strong>Security audits</strong> and team training on best practices",
  "experience.al.date": "Oct 2017 – Jan 2019",
  "experience.al.role": "Full-Stack Developer",
  "spot.al": "I rebuilt the Duty of Advice application in Angular, migrating from AngularJS, and automated delivery with Jenkins.",
  "experience.al.project": "European regulatory project \"Duty of Advice\"",
  "experience.al.achievement1": "<strong>Architecture setup</strong> Angular 5 → 7 from scratch",
  "experience.al.achievement2": "Complete redesign from AngularJS, new features",
  "experience.al.achievement3": "CI/CD Jenkins, code reviews and Agile sprints",
  "experience.ap.date": "Oct 2014 – Sept 2017",
  "experience.ap.role": "Full-Stack Developer",
  "spot.ap": "I replaced paper and spreadsheet tracking with two applications for industrial maintenance and spare parts ordering.",
  "experience.ap.project": "Industrial management applications",
  "experience.ap.achievement1": "Spare parts order management app (PHP/Laravel/VueJS)",
  "experience.ap.achievement2": "Industrial maintenance app (Java EE/PrimeFaces)",
  "experience.ap.achievement3": "Requirements documentation, user training",
  "skills.ai": "AI & LLM",
  "skills.methodologies": "Methodologies",
  "about.location": "Location",
  "about.education": "Education",
  "about.educationValue": "Master IT & IS Expert<br>Industrial computing degree",
  "about.languages": "Languages",
  "about.languagesValue": "FR native • EN professional (TOEIC 885)",
  "contact.intro": "Let’s talk about your project."
};

const toggle = document.querySelector(".lang-toggle");
const labels = [...document.querySelectorAll("[data-i18n]")].map((element) => {
  // Only local, pre-authored strings use markup (emphasis and line breaks).
  const property = element.hasAttribute("data-i18n-html") ? "innerHTML" : "textContent";
  return {
    element,
    property,
    fr: element[property],
    en: english[element.dataset.i18n],
  };
});

function setLanguage(language) {
  document.documentElement.lang = language;
  const next = language === "fr" ? "en" : "fr";
  toggle.lang = next;
  toggle.textContent = next.toUpperCase();
  toggle.setAttribute("aria-label", next === "en" ? "Switch to English" : "Passer en français");
  for (const label of labels) {
    label.element[label.property] = label[language];
  }
}

function preferredLanguage() {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

if (preferredLanguage() === "en") setLanguage("en");
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const language = toggle.lang;
  setLanguage(language);
  try {
    localStorage.setItem("lang", language);
  } catch {
    // Switching still works when storage is disabled.
  }
});
