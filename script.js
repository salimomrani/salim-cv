const html = document.documentElement;

// Translations
const translations = {
  en: {
    "tour": "Play",
    "book": "Full résumé",
    "prev": "Previous",
    "next": "Next",
    "go": "Explore my work",
    "details": "View role",
    "chapters": "Chapters",
    "position": "Senior full-stack developer",
    "begin": "Home",
    "skip": "Contact",
    "overview": "10+ years of experience",
    "work": "Projects",
    "spot.bred": "I lead development of a banking CRM with Angular and Spring Boot, from OpenSpec specifications to testing with Codex.",
    "spot.sg": "I led the Angular 9 to 15 migration for 15,000 users and cut Jest test time from 30 to 14 minutes.",
    "spot.te": "I built a reusable Angular and Laravel foundation and developed a fluid comparison tool for business teams.",
    "spot.al": "I rebuilt the Duty of Advice application in Angular, migrating from AngularJS, and automated delivery with Jenkins.",
    "spot.ap": "I replaced paper and spreadsheet tracking with two applications for industrial maintenance and spare parts ordering.",
    "experiments": "Side projects",
    "gallery": "Explore projects",
    "spot.projects": "From real-time GPS tracking to document search with local models, explore five of my side projects.",
    "talk": "Let’s talk",
    "spot.contact": "Currently on assignment, open to conversations",
    "jobs": "Experience",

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
    "tour": "Lecture",
    "book": "CV complet",
    "prev": "Précédent",
    "next": "Suivant",
    "go": "Explorer mon parcours",
    "details": "Voir la mission",
    "chapters": "Chapitres",
    "position": "Développeur full-stack senior",
    "begin": "Accueil",
    "skip": "Contact",
    "overview": "10+ ans d’expérience",
    "work": "Projets",
    "spot.bred": "Je pilote le développement d’un CRM bancaire avec Angular et Spring Boot, des spécifications OpenSpec aux tests avec Codex.",
    "spot.sg": "J’ai piloté la migration Angular 9 → 15 pour 15 000 utilisateurs et réduit la durée des tests Jest de 30 à 14 minutes.",
    "spot.te": "J’ai créé un socle Angular et Laravel réutilisable et développé un outil de comparaison de fluides pour les équipes métier.",
    "spot.al": "J’ai refondu l’application « Devoir de conseil » d’AngularJS vers Angular, puis automatisé les livraisons avec Jenkins.",
    "spot.ap": "J’ai remplacé les suivis papier et Excel par deux applications dédiées à la maintenance industrielle et aux commandes de pièces.",
    "experiments": "Projets personnels",
    "gallery": "Voir les projets",
    "spot.projects": "Du suivi GPS en temps réel à la recherche documentaire avec des modèles locaux, explorez cinq de mes projets personnels.",
    "talk": "On échange ?",
    "spot.contact": "En mission, ouvert aux échanges",
    "jobs": "Parcours",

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

const prefs = {
  getItem(key) { try { return localStorage.getItem(key); } catch { return null; } },
  setItem(key, value) { try { localStorage.setItem(key, value); } catch {} }
};
// Language Toggle
const langToggle = document.querySelector(".lang-toggle");
const langText = document.querySelector(".lang-text");
let currentLang = prefs.getItem("lang") === "en" ? "en" : "fr";

function setLanguage(lang) {
  currentLang = lang;
  prefs.setItem("lang", lang);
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

// A continuous landscape. The camera travels farther on the near planes.
function panorama() {
  let seed = 1342;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const path = (d, attrs = "") => '<path d="'+d+'" '+attrs+'/>';
  const rect = (x,y,w,h,fill="") => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" '+(fill?'fill="'+fill+'"':'')+'/>';
  const group = (x,y,content,s=1) => '<g transform="translate('+x+' '+y+') scale('+s+')">'+content+'</g>';
  const use = id => '<use href="#'+id+'"/>';
  const layer = (speed,fill,body) => '<g data-speed="'+speed+'" fill="'+fill+'">'+body+'</g>';
  let defs = '<defs>';
  for (let n=0;n<4;n++) {
    let pine='M-1 0L-1 -37';
    for (let side of [-1,1]) {
      for (let i=0;i<13;i++) {
        const y= -44-i*4;
        const w=Math.round((16-i)*(.7+rand()*.65));
        pine+='M0 '+(y-13)+'l'+side*w+' 18 0 -3 '+(-side*w)+' -4Z';
      }
    }
    defs+='<g id="tree'+n+'">'+rect(-1.6,-95,3.2,96)+path(pine)+'</g>';
  }
  defs+='<g id="wing">'+path('M-13 0Q-5 -3 0 3Q6 -4 13 -2Q5 -1 0 6Q-5 0 -13 0')+'</g></defs>';
  let stars='',clouds='',birds='';
  for (let i=0;i<195;i++) {
    stars+='<circle cx="'+Math.floor(rand()*2700)+'" cy="'+Math.floor(rand()*495)+'" r="'+(.4+rand()*1.25).toFixed(1)+'" opacity="'+(.15+rand()*.65).toFixed(2)+'"/>';
  }
  for (let i=0;i<33;i++) {
    const x=rand()*3580-240, y=345+rand()*245, w=50+rand()*430;
    clouds+=group(x,y,path('M0 0 L'+w+' -2 Q'+w*.7+' -4 '+w*.62+' -12 L'+w*.42+' -10 L'+w*.35+' -5Z'),.6+rand());
  }
  for (let i=0;i<9;i++) {
    const x=i*31;
    birds+=group(x,Math.abs(i-4)*12+rand()*21,use("wing"),.42+rand()*.64);
  }
  const ridge = (speed,height,amp,fill,rough) => {
    let d='M-100 920';
    let noise=0;
    for(let x=-100;x<1750+speed*7;x+=5){
      noise=noise*.8+(rand()-.5)*rough;
      const y=height+amp*(Math.sin(x*.006+speed)*.65+Math.cos(x*.013)*.25+Math.sin(x*.034)*.09)+noise;
      d+='L'+x+' '+Math.round(y);
    }
    return layer(speed,fill,path(d+'V920Z'));
  };
  // The skyline, suspension bridge, wind farm and observatory share a horizon.
  let city='';
  function tower(x,y,w) {
    let body=rect(0,0,w,780-y)+rect(0,0,Math.round(w*.22),780-y,'#ffffff14');
    if(rand()>.5) body+=rect(6,-6,w-12,7)+rect(9,-37,2,34);
    let lit='';
    for(let dx=6;dx<w-3;dx+=9) for(let dy=10;dy<705-y;dy+=11)
      if(rand()>.69) lit+='M'+dx+' '+dy+'h4v3h-4Z';
    return group(x,y,body+path(lit,'fill="#ffdea5" opacity=".8"'));
  }
  const step = 1180;
  for(let i=10;i<36;i++) {
    const x=i*44;
    const h=65+Math.exp(-((x-1100)**2)/43000)*148+rand()*105;
    city+=tower(x-20,Math.round(750-h),35+Math.floor(rand()*42));
  }
  let bridge=rect(0,639,1420,13);
  for(const x of [342,1030]) {
    bridge+=rect(x-9,473,18,310)+rect(x-13,481,26,8);
  }
  for(let i=0;i<3;i++) {
    const x=-346+i*688;
    bridge+=path('M'+x+' 480q344 277 688 0','stroke="currentColor" stroke-width="5" fill="none"');
    for(let k=1;k<24;k++) {
      const t=k/24,y=480+554*t*(1-t);
      bridge+=rect(x+688*t,y,2,645-y);
    }
  }
  let turbines='';
  for (const [x,y,s] of [[225,638,.55],[432,578,.83],[965,602,.7],[1210,525,1],[1440,615,.55]]) {
    let blades='';
    for (const a of [0,120,240]) blades+=path('M-5 0L-10 -25 L-1 -114 L2 -116 L6 -26 L4 0Z','transform="rotate('+a+')"');
    turbines+=group(x,y,path('M-3 0L-8 255H8L3 0Z')+'<g class="rotor">'+blades+'<circle r="8"/></g>',s);
  }
  let peaks=path('M-40 727L160 603L257 585L485 705L930 625L1096 477L1153 519L1207 494L1390 631L1700 700V840H-40Z');
  peaks+=path('M972 589L1096 477L1153 519L1207 494L1320 579L1212 524L1200 544L1160 540L1178 578L1095 503L1091 549L1070 536L1029 582L1036 555Z','fill="#fff2dc" opacity=".72"');
  let works='';
  for(let i=2;i<9;i++) works+=group(i*151,0,path('M0 755V634L150 581V755Z')+rect(18,649,106,5,'#ffb779'));
  works+=rect(385,500,35,195)+rect(447,530,28,140)+rect(1110,459,35,230)+rect(1185,506,29,150);
  let dome=path('M881 760L946 662H1230L1315 760Z M978 683V601H1190V683Z M980 594A104 104 0 0 1 1188 594Z');
  dome+=path('M1105 510L1195 433L1214 458L1120 550Z')+rect(1010,619,140,4,'#e3cf9b');
  let paris=path('M0 0L7 53L8 85Q16 204 101 293H53Q0 187 -53 293H-101Q-16 204 -8 85L-7 53Z M0 132L-21 213H21Z','fill-rule="evenodd"');
  paris+=rect(-65,229,130,9)+rect(-34,170,68,6)+rect(-13,50,26,8);
  for(let i=0;i<26;i++) paris+=tower(i*67-850,Math.round(202+rand()*56),68);
  const items=[city,bridge,turbines,peaks,works,dome,group(1100,426,paris)];
  const landmarks=items.map((item,i)=>group(step*(i+1),0,item)).join('');
  let woods='';
  for(let i=0;i<8;i++){
    let d='M-40 930', trees='';
    for(let x=-40;x<=1650;x+=10){
      const edge=Math.pow(Math.abs(x-800)/800,2)*(i===0?1:.64);
      const y= Math.round(850-edge*161+Math.sin(x/110+i)*26+rand()*9);
      d+='L'+x+' '+y;
      if(rand()>.39) trees+=group(x,y+5,use('tree'+(i%4)),(.15+rand()*.69)*(.38+edge));
    }
    woods+=group(1600*i,0,path(d+'V930Z')+trees);
  }
  const cliff=path('M-50 610L141 658L257 634L373 678L419 688L503 691L525 700L495 712L482 754L433 778L440 804L525 850L550 930H-50Z');
  const hiker=group(448,690,'<circle cy="-56" r="6"/>'+path('M-5 -51L6 -49L10 -31L17 -26L15 -23L6 -28L8 -21L14 0H7L-1 -18L-6 0H-13L-8 -25L-9 -43Z M-10 -47Q-20 -50 -17 -28L-10 -28Z M15 -30L18 -30L22 0H20Z')+path('M-7 -50Q-15 -51 -22 -45L-32 -45L-23 -41L-8 -46L3 -45L4 -50Z','fill="#ff6743"'),.95);
  for(const [x,y,s] of [[12,645,3],[75,658,2.1],[119,674,1.3],[147,672,1],[1520,695,2],[1594,705,3.2],[1452,727,1.3]])
    woods+=group(x,y,use('tree2'),s);
  return defs+layer(105,'#fffce7',stars)+layer(214,'#ffffff26','<g class="clouds">'+clouds+'</g>')+
    layer(300,'#221d42','<g class="flock">'+group(1030,421,birds,.84)+group(2650,478,birds,.6)+'</g>')+
    ridge(455,595,65,'#744a8080',6)+ridge(680,640,65,'#493879af',4)+
    layer(step,'#30305a',landmarks)+ridge(1230,734,37,'#1c2045',4)+
    layer(1600,'#0e122c',woods+cliff+hiker);
}
const $ = selector => document.querySelector(selector);
const scenes = [...document.querySelectorAll(".scene")];
const stories = scenes.map(scene => scene.firstElementChild);
const directory = $("#directory");
const reader = $("#reader");
const world = $("#world");
const sky = $("#landscape");
const sun = $("#sun");
const rail = [...document.querySelectorAll(".rail button")];
const motion = $(".motion");
const theme = $(".theme-toggle");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
let still = reduce.matches || prefs.getItem("motion") === "off";
let night = prefs.getItem("theme") === "night";
let current = -1;
let scheduled = false;
let start = [];
let horizontal = 0;
let vertical = 0;
const palettes = [
  ["#191745","#763578","#ff7263","#ffda86"],
  ["#101638","#293784","#db658d","#ffbf8f"],
  ["#281642","#953654","#ff8449","#ffe499"],
  ["#042546","#14607b","#69bcbd","#ffe5a7"],
  ["#12173d","#345696","#ba94d3","#ffd6b0"],
  ["#311941","#973a63","#ec6d49","#ffbb78"],
  ["#121232","#3c2876","#9768eb","#ffc8de"],
  ["#080e30","#2c2d70","#b25f90","#ffbc97"]
].map(row => row.map(hex => hex.match(/\w\w/g).map(c => parseInt(c,16))));
world.innerHTML = '<svg viewBox="0 0 1600 900" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+panorama()+'</svg>';
const layers = [...world.querySelectorAll("[data-speed]")];
const crops = [560,1020,800,1020,1050,900,1000,1040];
function render() {
  scheduled = false;
  const last = scenes.length-1;
  let index = 0;
  while (index < last && scrollY >= start[index+1]) index++;
  const delta = Math.max(0, Math.min(1, (scrollY-start[index]) / ((start[index+1]-start[index]) || innerHeight)));
  const p = still ? Math.round(index+delta) : index + delta;
  const i = Math.floor(p), next = Math.min(i+1,last), fraction = p-i;
  const lerp = (a,b) => a+(b-a)*fraction;
  const nearest = Math.round(p);
  if (current !== nearest) {
    current = nearest;
    $("output").textContent = "0"+(current+1)+" / 08";
    $("#prev").disabled = current === 0;
    $("#next").textContent = current === last ? "↑" : "→";
    $("#next").setAttribute("aria-label", current === last ? "Accueil / Home" : "Suivant / Next");
    scenes.forEach((s,k) => {
      s.inert = k !== current;
      if (k === current) rail[k].setAttribute("aria-current","step");
      else rail[k].removeAttribute("aria-current");
    });
    if (typeof gtag === "function") gtag("event","section_view",{section_id:scenes[current].id});
  }
  stories.forEach((story,k) => {
    const d = k-p;
    story.style.visibility = Math.abs(d) >= .64 ? "hidden" : "visible";
    if (Math.abs(d) >= .64) return;
    story.style.opacity = Math.max(0,1-Math.abs(d)*2.1);
    story.style.transform = "translate3d("+d*58+"vw,0,0) scale("+(1-Math.abs(d)*.24)+")";
  });
  const a = palettes[night?7:i], b = palettes[night?7:next];
  a.forEach((color,k) => {
    const rgb = color.map((v,n) => Math.round(lerp(v,b[k][n])));
    sky.style.setProperty("--sky"+k,"rgb("+rgb.join(",")+")");
  });
  const focus = lerp(crops[i],crops[next]);
  const span = Math.min(1600, Math.max(830, innerWidth / innerHeight * 1020));
  const edge = Math.max(0,Math.min(1600-span,focus-span/2));
  world.firstChild.setAttribute("viewBox",edge+" 0 "+span+" 900");
  layers.forEach(g => {
    const speed = Number(g.dataset.speed);
    const shift = still ? 0 : horizontal*speed*.012;
    g.setAttribute("transform","translate("+(-speed*p+shift)+" "+(still ? 0 : vertical*speed*.005)+")");
  });
  sun.style.left = (50+Math.sin(p*1.52)*24)+"%";
  sun.style.top = (69-Math.sin(p*.98)*6 - (night?9:0))+"%";
}
function schedule() {
  if (!scheduled) requestAnimationFrame(render);
  scheduled = true;
}
function measure() {
  start = scenes.map(scene => scene.offsetTop);
  schedule();
}
// Auto-play is opt-in. Let direct scrolling take over immediately.
const tour = $(".tour");
let playing = false, timer = 0, flight = 0;
function stopTour() {
  playing = false;
  clearTimeout(timer);
  cancelAnimationFrame(flight);
  html.classList.remove("flying");
  tour.setAttribute("aria-pressed","false");
  tour.firstChild.nodeValue = "▶ ";
}
function advance() {
  if (current === scenes.length-1) { stopTour(); return; }
  const from = scrollY, to = start[current+1], clock = performance.now();
  html.classList.add("flying");
  function travel(now) {
    const t = Math.min(1, (now-clock)/1450);
    scrollTo(0, from+(to-from)*(.5-.5*Math.cos(Math.PI*t)));
    if (t<1) flight = requestAnimationFrame(travel);
    else {
      html.classList.remove("flying");
      timer = setTimeout(advance,5300);
    }
  }
  flight = requestAnimationFrame(travel);
}
tour.onclick = () => {
  if (playing) { stopTour(); return; }
  if (current === scenes.length-1) scrollTo(0,0);
  playing = true;
  tour.setAttribute("aria-pressed","true");
  tour.firstChild.nodeValue = "■ ";
  timer = setTimeout(advance,1800);
};
for (const name of ["wheel","touchstart","pointerdown","keydown"]) {
  addEventListener(name,e => {
    if (playing && !tour.contains(e.target)) stopTour();
  },{passive:true});
}
document.addEventListener("visibilitychange",() => { if(document.hidden) stopTour(); });
function go(k) {
  stopTour();
  directory.close();
  reader.close();
  k = Math.max(0, Math.min(scenes.length-1,k));
  window.scrollTo({top:start[k], behavior:still?"instant":"smooth"});
}
function openReader(id) {
  stopTour();
  directory.close();
  if (!reader.open) reader.showModal();
  const part = document.getElementById(id);
  reader.scrollTop = id==="about" ? 0 : part.getBoundingClientRect().top - reader.getBoundingClientRect().top + reader.scrollTop - 78;
}
function settings() {
  if(still) stopTour();
  html.classList.toggle("still",still);
  html.dataset.theme = night ? "night" : "dusk";
  theme.textContent = night ? "☀" : "☾";
  theme.setAttribute("aria-pressed",night);
  motion.setAttribute("aria-pressed",still);
  motion.setAttribute("aria-label",still ? "Reprendre / Play" : "Pause");
  motion.textContent = still ? "▶" : "Ⅱ";
  schedule();
}
document.querySelectorAll("[data-go]").forEach(el => el.addEventListener("click",e => {
  e.preventDefault();
  go(+el.dataset.go);
}));
document.querySelectorAll("[data-panel]").forEach(el => el.addEventListener("click",() => openReader(el.dataset.panel)));
document.querySelectorAll("dialog").forEach(d => {
  d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("click",e => {
    const box = d.getBoundingClientRect();
    if (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) d.close();
  });
});
$(".index").onclick = () => directory.showModal();
$("#next").onclick = () => go((current+1)%scenes.length);
$("#prev").onclick = () => go(current-1);
theme.onclick = () => {
  night = !night;
  prefs.setItem("theme",night?"night":"dusk");
  settings();
};
motion.onclick = () => {
  still = !still;
  prefs.setItem("motion",still?"off":"on");
  settings();
};
reduce.onchange = () => { still=reduce.matches; settings(); };
addEventListener("keydown",e => {
  if (reader.open || directory.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (["ArrowDown","ArrowRight","PageDown","ArrowUp","ArrowLeft","PageUp"].includes(e.key)) {
    e.preventDefault();
    go(current+(/Down|Right/.test(e.key)?1:-1));
  }
});
let touch;
addEventListener("touchstart",e => { touch=e.touches.length===1 ? e.touches[0] : null; }, {passive:true});
addEventListener("touchend",e => {
  if (!touch || reader.open || directory.open) return;
  const dx=touch.clientX-e.changedTouches[0].clientX;
  const dy=touch.clientY-e.changedTouches[0].clientY;
  if (Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2) go(current+Math.sign(dx));
  touch=null;
}, {passive:true});
addEventListener("pointermove",e => {
  if(still || e.pointerType!=="mouse" || reader.open || directory.open) return;
  horizontal=e.clientX/innerWidth-.5;
  vertical=e.clientY/innerHeight-.5;
  schedule();
});
addEventListener("resize",measure);
addEventListener("scroll",schedule,{passive:true});
document.querySelectorAll("a[download],.project-link,.contact-link").forEach(a => a.addEventListener("click",() => {
  if(typeof gtag==="function") gtag("event",a.hasAttribute("download")?"cv_download":a.classList.contains("project-link")?"project_click":"contact_click");
}));
measure();
settings();
render();
const target = location.hash.slice(1);
if (["about","experience","skills","projects","contact"].includes(target)) {
  if (target==="contact") go(7);
  else openReader(target);
}
