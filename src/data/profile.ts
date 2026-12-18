import {
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Layers3,
  Medal,
  ServerCog,
  Trophy,
  Workflow
} from "lucide-react";

export const languages = ["fr", "en", "ar"] as const;
export type Language = (typeof languages)[number];

export const profile = {
  name: "Rochdi Fridhi",
  email: "rochdifridhi39@gmail.com",
  phone: "+216 95 477 940",
  location: "Tunis, Tunisie",
  linkedin: "https://linkedin.com/in/rochdi-fridhi-845556303",
  github: "https://github.com/Fridhi-Rochdi",
  website: "https://rochdifridhi.vercel.app",
  cvFr: "/Rochdi_Fridhi_CV_FR.pdf",
  cvEn: "/Rochdi_Fridhi_Resume.pdf",
  heroImage: "/images/anime-portrait.webp",
  photo: "/images/rochdi-photo.jpg",
  poster: "/images/affiche-wanted.webp",
  gallery: ["/images/anime-dos.webp", "/images/anime-pied.webp", "/images/anime-portrait.webp"]
};

export const navLinks = [
  ["home", "#home"],
  ["expertise", "#expertise"],
  ["experience", "#experience"],
  ["projects", "#projects"],
  ["stack", "#stack"],
  ["gallery", "#gallery"],
  ["faq", "#faq"],
  ["contact", "#contact"]
] as const;

export const expertiseIcons = [BrainCircuit, Layers3, Workflow, ServerCog];
export const skillGroupIcons = [BrainCircuit, Code2, GitBranch, Database];
export const educationIcons = [GraduationCap, GraduationCap];
export const achievementIcons = [Trophy, Medal, Code2];

export const content = {
  fr: {
    languageLabel: "Français",
    dir: "ltr",
    role: "Développeur IA & Full Stack",
    shortRole: "IA / Full Stack",
    nav: {
      home: "Accueil",
      expertise: "Expertise",
      experience: "Expérience",
      projects: "Projets",
      stack: "Stack",
      gallery: "Galerie",
      faq: "FAQ",
      contact: "Contact"
    },
    actions: {
      contact: "Me contacter",
      downloadCv: "Télécharger le CV",
      chooseCvTitle: "Choisir une version du CV",
      chooseCvDescription: "Sélectionnez la langue du CV que vous souhaitez télécharger.",
      cvFrench: "Version française",
      cvEnglish: "Version anglaise",
      closeModal: "Fermer",
      viewProjects: "Voir mes projets",
      openGithub: "Voir sur GitHub",
      themeLight: "Mode clair",
      themeDark: "Mode sombre"
    },
    hero: {
      eyebrow: "Développeur Full Stack",
      headline:
        "Je conçois des expériences web rapides, élégantes et pensées pour les vrais besoins métier.",
      summary:
        "Ingénieur informatique formé à l'ENICarthage, je développe des interfaces modernes, des backends robustes et des outils digitaux propres. Mon objectif : transformer une idée complexe en produit fiable, fluide et prêt à évoluer.",
      location: "Tunis, Tunisie"
    },
    metrics: [
      { value: "Design", label: "Interfaces claires et modernes" },
      { value: "Code", label: "Architecture propre" },
      { value: "Produit", label: "Expérience fluide" },
      { value: "Impact", label: "Solutions utiles" }
    ],
    console: {
      title: "Atelier produit",
      eyebrow: "Vue de travail",
      status: "Disponible",
      performance: "Priorité",
      pipeline: "Design utile",
      cost: "Niveau",
      saved: "Objectif",
      stackActive: "Base technique",
      productApi: "React, API, accessibilité, performance",
      projectPipeline: "Chemin de création",
      projectFlow: "Découvrir -> concevoir -> développer -> publier",
      semantic: "Expérience soignée",
      brand: "Rochdi Workspace",
      badge: "WEB",
      profileLabel: "Menu",
      qualityValue: "Premium",
      mainValue: "Produit web",
      mainTag: "UX/UI",
      stackValue: "Next.js",
      semanticDetail: "Design system, SEO, mobile first",
      tabs: ["Intro", "Travaux", "Stack", "Contact"],
      flow: ["Explorer", "Créer", "Publier"]
    },
    expertiseSection: {
      eyebrow: "Expertise",
      title: "Une approche produit, IA et architecture.",
      description:
        "Je combine conception SaaS, ingénierie full stack et systèmes IA pour livrer des solutions utiles, mesurables et maintenables."
    },
    expertise: [
      {
        title: "Intelligence artificielle",
        description:
          "LLM, RAG, embeddings, recherche sémantique, agents spécialisés et pipelines d'automatisation.",
        accent: "from-blue-500/30 to-mint/20"
      },
      {
        title: "Développement SaaS",
        description:
          "Applications Next.js, Angular, NestJS et Spring Boot avec architecture propre et logique métier robuste.",
        accent: "from-violetia/30 to-blue-500/20"
      },
      {
        title: "Automatisation métier",
        description:
          "Workflows de réservation, extraction PDF, génération de contrats, validation et tableaux de bord temps réel.",
        accent: "from-mint/25 to-blue-500/20"
      },
      {
        title: "Backend & données",
        description:
          "PostgreSQL, Prisma, Redis, pgvector, MongoDB, MinIO, Docker, CI/CD et systèmes multi-tenant.",
        accent: "from-white/14 to-violetia/20"
      }
    ],
    experienceSection: {
      eyebrow: "Expérience",
      title: "Des missions orientées impact, automatisation et scalabilité.",
      description:
        "Chaque expérience met l'accent sur un résultat concret : temps réduit, coût optimisé, workflows automatisés ou architecture plus fiable."
    },
    experiences: [
      {
        company: "Minotore Group",
        period: "Fév. 2026 - Juin 2026",
        role: "Développeur IA",
        location: "Tunis",
        stack: ["LLM", "RAG", "pgvector", "Angular", "NestJS", "PostgreSQL", "Docker", "CI/CD"],
        bullets: [
          "Réduction du temps de génération de widgets d'environ une journée à moins de 10 minutes grâce à l'exécution parallèle multi-agents.",
          "Réduction du coût de génération de 1$ à 0,1$ par widget grâce au caching, aux prompts optimisés et à la recherche sémantique.",
          "Conception d'un système multi-agents pour générer, valider et tester automatiquement des widgets Angular dans un monorepo Nx.",
          "Intégration de pgvector, Redis et Monaco Editor pour la recherche sémantique, le caching et la prévisualisation temps réel."
        ]
      },
      {
        company: "Innovega",
        period: "Août 2025 - Sep. 2025",
        role: "Développeur Full Stack",
        location: "Tunis",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "LDAP", "OpenAI API"],
        bullets: [
          "Développement d'une plateforme de recrutement multi-tenant avec isolation stricte des données entre organisations.",
          "Mise en place d'un pipeline automatisé d'extraction PDF pour réduire le traitement manuel des candidatures.",
          "Conception de contrôles d'accès par rôle et de systèmes internes avec authentification LDAP."
        ]
      },
      {
        company: "Celestial Wave Digital",
        period: "Juin 2025 - Août 2025",
        role: "Développeur Full Stack",
        location: "Télétravail",
        stack: ["React", "NestJS", "TypeScript", "PostgreSQL", "MinIO"],
        bullets: [
          "Développement d'une plateforme SaaS de location de voitures avec architecture Domain / Application / Infrastructure.",
          "Automatisation des flux de réservation : validation, tarification, contrats PDF et notifications.",
          "Création de tableaux de bord dynamiques avec vues calendrier temps réel et authentification JWT/RBAC."
        ]
      }
    ],
    projectsSection: {
      eyebrow: "Projets GitHub",
      title: "Des projets réels, enrichis depuis mon GitHub.",
      description:
        "Une sélection de dépôts publics orientés IA, SaaS, DevOps, Angular, NestJS, Spring Boot et plateformes métier."
    },
    projects: [
      {
        title: "EduAI Platform",
        category: "SaaS IA universitaire",
        description:
          "Plateforme universitaire intelligente avec architecture documentée, pipeline CI/CD, OCR, RAG et services orientés automatisation académique.",
        stack: ["TypeScript", "JavaScript", "Docker", "Python", "RAG", "OCR"],
        url: "https://github.com/Fridhi-Rochdi/edutest",
        source: "GitHub"
      },
      {
        title: "Vision-LLM émotions composites",
        category: "IA appliquée",
        description:
          "Pipeline Vision-LLM pour la reconnaissance faciale des émotions et expressions composées, avec notebooks d'expérimentation et approche XAI.",
        stack: ["Jupyter Notebook", "Python", "PyTorch", "Transformers", "Grad-CAM"],
        url: "https://github.com/Fridhi-Rochdi/FER-CE",
        source: "GitHub + CV"
      },
      {
        title: "BudgetWise Frontend",
        category: "Finance SaaS",
        description:
          "Interface Angular 17 pour gérer budgets, transactions et statistiques, avec configuration d'environnement automatisée et architecture frontend modulaire.",
        stack: ["Angular 17", "TypeScript", "SCSS", "HTML"],
        url: "https://github.com/Fridhi-Rochdi/BudgetFrontend",
        source: "GitHub + CV"
      },
      {
        title: "Bysynex IA",
        category: "Site vitrine SaaS IA",
        description:
          "Site vitrine premium pour une entreprise IA/SaaS, avec identité sombre, hero animé, services, réalisations, technologies, formulaire contact et chatbot métier.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide", "Email"],
        source: "Projet local"
      },
      {
        title: "School Management System",
        category: "Full stack Java / Angular",
        description:
          "Application full stack de gestion scolaire avec Spring Boot, Angular, PostgreSQL, authentification JWT, CRUD, import/export CSV et emails.",
        stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Docker"],
        url: "https://github.com/Fridhi-Rochdi/School-Management",
        source: "GitHub"
      }
    ],
    stackSection: {
      eyebrow: "Stack",
      title: "Une stack moderne pour livrer vite et proprement.",
      description:
        "IA générative, frontend premium, backend robuste, bases de données vectorielles et tooling DevOps pour passer de l'idée au produit."
    },
    skillGroups: [
      {
        label: "IA",
        items: ["Generative AI", "LLM", "OpenAI API", "Prompt Engineering", "RAG", "Multi-Agent Systems", "Embeddings", "pgvector"]
      },
      {
        label: "Langages",
        items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL", "HTML", "CSS"]
      },
      {
        label: "Full Stack",
        items: ["Angular", "React", "Next.js", "NestJS", "Spring Boot", "Express.js", "Prisma ORM"]
      },
      {
        label: "Data & DevOps",
        items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "CI/CD", "Git", "MinIO", "Redis", "LDAP", "Nx"]
      }
    ],
    educationSection: {
      eyebrow: "Formation & réalisations",
      title: "Ingénierie, algorithmique et esprit compétition.",
      description:
        "Une base académique solide complétée par des concours nationaux et une pratique régulière de la résolution algorithmique."
    },
    education: [
      {
        school: "École Nationale d'Ingénieurs de Carthage",
        title: "Diplôme d'Ingénieur en Informatique",
        period: "Sep. 2023 - Juin 2026",
        place: "Ariana, Tunisie"
      },
      {
        school: "ISSAT Mahdia",
        title: "Classes préparatoires en Mathématiques et Physique",
        period: "Sep. 2021 - Juin 2023",
        place: "Mahdia, Tunisie"
      }
    ],
    achievements: [
      { title: "TechX Competitive Programming Contest", result: "3ème place nationale", period: "Sep. 2024" },
      { title: "Choufli Code 2.0 Programming Contest", result: "2ème place nationale", period: "Mar. 2024" },
      { title: "Codeforces Specialist", result: "Profil compétitif actif", period: "2024 - présent" }
    ],
    gallerySection: {
      eyebrow: "Côté créatif",
      title: "Un développeur avec une autre énergie",
      description: "Des illustrations anime réalisées à partir de ma photo : la même passion pour la tech, dans un autre style.",
      alts: ["Rochdi Fridhi en style anime, vu de dos", "Rochdi Fridhi en style anime, en pied", "Rochdi Fridhi en style anime, portrait rapproché"],
      posterAlt: "Affiche humoristique style « Wanted » de Rochdi Fridhi",
      posterCaption: "Recherché… uniquement pour ses compétences 😉"
    },
    faqSection: {
      eyebrow: "FAQ",
      title: "Questions fréquentes",
      description:
        "Des réponses rapides pour comprendre mon profil, ma façon de travailler et les types de projets que je peux accompagner."
    },
    faqs: [
      {
        question: "Quels types de projets peux-tu réaliser ?",
        answer:
          "Je peux construire des interfaces web modernes, dashboards, plateformes SaaS, APIs backend, outils internes et expériences digitales orientées produit."
      },
      {
        question: "Peux-tu reprendre un projet existant ?",
        answer:
          "Oui. Je peux auditer une base de code, améliorer l'UX/UI, corriger des bugs, refactoriser des composants et stabiliser une application avant livraison."
      },
      {
        question: "Quelles technologies utilises-tu le plus ?",
        answer:
          "Principalement Next.js, React, Angular, TypeScript, NestJS, Node.js, PostgreSQL, Docker, Tailwind CSS et Framer Motion selon le besoin du projet."
      },
      {
        question: "Comment se déroule une collaboration ?",
        answer:
          "On clarifie le besoin, je propose une structure simple, puis j'avance par étapes visibles : design, développement, intégration, tests et livraison."
      },
      {
        question: "Es-tu disponible pour une mission ou une opportunité ?",
        answer:
          "Oui. Le plus simple est de m'envoyer un message via le formulaire avec le contexte, l'objectif, le délai et les technologies concernées."
      }
    ],
    contactSection: {
      eyebrow: "Contact",
      title: "Un projet IA, SaaS ou full stack à construire ?",
      description:
        "Je suis disponible pour discuter de produits digitaux, automatisation, agents IA, plateformes SaaS et opportunités professionnelles.",
      name: "Nom",
      namePlaceholder: "Votre nom",
      email: "Email",
      emailPlaceholder: "vous@email.com",
      subject: "Sujet",
      subjectPlaceholder: "Projet SaaS, IA, stage, mission...",
      message: "Message",
      messagePlaceholder: "Décrivez votre besoin...",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
      sent: "Message envoyé avec succès. Merci, je vous répondrai rapidement.",
      failed: "Impossible d'envoyer le message. Réessayez ou contactez-moi directement par email.",
      prepared: "Email préparé vers Rochdi Fridhi."
    },
    footer: {
      description:
        "Portfolio premium de Rochdi Fridhi, développeur IA et full stack spécialisé en SaaS, RAG, agents IA et automatisation.",
      navigation: "Navigation",
      links: "Liens",
      rights: "Tous droits réservés.",
      builtWith: "Built with Next.js, TypeScript, Tailwind CSS & Framer Motion."
    }
  },
  en: {
    languageLabel: "English",
    dir: "ltr",
    role: "AI & Full Stack Developer",
    shortRole: "AI / Full Stack",
    nav: {
      home: "Home",
      expertise: "Expertise",
      experience: "Experience",
      projects: "Projects",
      stack: "Stack",
      gallery: "Gallery",
      faq: "FAQ",
      contact: "Contact"
    },
    actions: {
      contact: "Contact me",
      downloadCv: "Download CV",
      chooseCvTitle: "Choose a resume version",
      chooseCvDescription: "Select the resume language you want to download.",
      cvFrench: "French version",
      cvEnglish: "English version",
      closeModal: "Close",
      viewProjects: "View projects",
      openGithub: "Open on GitHub",
      themeLight: "Light mode",
      themeDark: "Dark mode"
    },
    hero: {
      eyebrow: "Full Stack Developer",
      headline: "I design fast, polished web experiences shaped around real business needs.",
      summary:
        "Computer engineer trained at ENICarthage, building modern interfaces, robust backends and clean digital tools. I turn complex ideas into reliable, smooth and scalable products.",
      location: "Tunis, Tunisia"
    },
    metrics: [
      { value: "Design", label: "Clear modern interfaces" },
      { value: "Code", label: "Clean architecture" },
      { value: "Product", label: "Smooth experience" },
      { value: "Impact", label: "Useful solutions" }
    ],
    console: {
      title: "Product atelier",
      eyebrow: "Working view",
      status: "Available",
      performance: "Priority",
      pipeline: "Useful design",
      cost: "Level",
      saved: "Goal",
      stackActive: "Technical base",
      productApi: "React, API, accessibility, performance",
      projectPipeline: "Creation path",
      projectFlow: "Discover -> design -> develop -> publish",
      semantic: "Polished experience",
      brand: "Rochdi Workspace",
      badge: "WEB",
      profileLabel: "Menu",
      qualityValue: "Premium",
      mainValue: "Web product",
      mainTag: "UX/UI",
      stackValue: "Next.js",
      semanticDetail: "Design system, SEO, mobile first",
      tabs: ["Intro", "Work", "Stack", "Contact"],
      flow: ["Explore", "Create", "Publish"]
    },
    expertiseSection: {
      eyebrow: "Expertise",
      title: "A product, AI and architecture mindset.",
      description:
        "I combine SaaS design, full stack engineering and AI systems to ship useful, measurable and maintainable solutions."
    },
    expertise: [
      {
        title: "Artificial intelligence",
        description: "LLMs, RAG, embeddings, semantic search, specialized agents and automation pipelines.",
        accent: "from-blue-500/30 to-mint/20"
      },
      {
        title: "SaaS development",
        description: "Next.js, Angular, NestJS and Spring Boot applications with clean architecture and strong business logic.",
        accent: "from-violetia/30 to-blue-500/20"
      },
      {
        title: "Business automation",
        description: "Booking workflows, PDF extraction, contract generation, validation and real-time dashboards.",
        accent: "from-mint/25 to-blue-500/20"
      },
      {
        title: "Backend & data",
        description: "PostgreSQL, Prisma, Redis, pgvector, MongoDB, MinIO, Docker, CI/CD and multi-tenant systems.",
        accent: "from-white/14 to-violetia/20"
      }
    ],
    experienceSection: {
      eyebrow: "Experience",
      title: "Work focused on impact, automation and scalability.",
      description:
        "Every mission highlights a concrete outcome: less time, lower cost, automated workflows or a more reliable architecture."
    },
    experiences: [
      {
        company: "Minotore Group",
        period: "Feb. 2026 - Jun. 2026",
        role: "AI Developer",
        location: "Tunis",
        stack: ["LLM", "RAG", "pgvector", "Angular", "NestJS", "PostgreSQL", "Docker", "CI/CD"],
        bullets: [
          "Reduced widget generation time from about one day to under 10 minutes through parallel multi-agent execution.",
          "Reduced widget generation cost from $1 to $0.10 with caching, prompt optimization and semantic search strategies.",
          "Designed a multi-agent system to generate, validate and test Angular widgets inside an Nx monorepo.",
          "Integrated pgvector, Redis and Monaco Editor for semantic search, caching and real-time preview."
        ]
      },
      {
        company: "Innovega",
        period: "Aug. 2025 - Sep. 2025",
        role: "Full Stack Developer",
        location: "Tunis",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "LDAP", "OpenAI API"],
        bullets: [
          "Built a multi-tenant recruitment platform with strict organization-level data isolation.",
          "Implemented an automated PDF extraction pipeline to reduce manual candidate processing.",
          "Designed role-based access control and internal information systems with LDAP authentication."
        ]
      },
      {
        company: "Celestial Wave Digital",
        period: "Jun. 2025 - Aug. 2025",
        role: "Full Stack Developer",
        location: "Remote",
        stack: ["React", "NestJS", "TypeScript", "PostgreSQL", "MinIO"],
        bullets: [
          "Developed a car rental SaaS platform using Domain / Application / Infrastructure layers.",
          "Automated reservation flows including validation, pricing, PDF contracts and notifications.",
          "Built dynamic dashboards with real-time calendar views and JWT/RBAC authentication."
        ]
      }
    ],
    projectsSection: {
      eyebrow: "GitHub Projects",
      title: "Real projects enriched from my GitHub.",
      description:
        "A selection of public repositories around AI, SaaS, DevOps, Angular, NestJS, Spring Boot and business platforms."
    },
    projects: [
      {
        title: "EduAI Platform",
        category: "University AI SaaS",
        description:
          "Intelligent university platform with documented architecture, CI/CD pipeline, OCR, RAG and academic automation services.",
        stack: ["TypeScript", "JavaScript", "Docker", "Python", "RAG", "OCR"],
        url: "https://github.com/Fridhi-Rochdi/edutest",
        source: "GitHub"
      },
      {
        title: "Composite Emotion Vision-LLM",
        category: "Applied AI",
        description:
          "Vision-LLM pipeline for recognizing facial emotions and composite expressions, with experimentation notebooks and an XAI approach.",
        stack: ["Jupyter Notebook", "Python", "PyTorch", "Transformers", "Grad-CAM"],
        url: "https://github.com/Fridhi-Rochdi/FER-CE",
        source: "GitHub + CV"
      },
      {
        title: "BudgetWise Frontend",
        category: "Finance SaaS",
        description:
          "Angular 17 interface for budgets, transactions and statistics with automated environment configuration and modular frontend architecture.",
        stack: ["Angular 17", "TypeScript", "SCSS", "HTML"],
        url: "https://github.com/Fridhi-Rochdi/BudgetFrontend",
        source: "GitHub + CV"
      },
      {
        title: "Bysynex IA",
        category: "AI SaaS showcase website",
        description:
          "Premium showcase website for an AI/SaaS company, with dark branding, animated hero, services, case studies, technologies, contact form and scoped business chatbot.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide", "Email"],
        source: "Local project"
      },
      {
        title: "School Management System",
        category: "Java / Angular full stack",
        description:
          "Full stack school management application with Spring Boot, Angular, PostgreSQL, JWT auth, CRUD, CSV import/export and emails.",
        stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Docker"],
        url: "https://github.com/Fridhi-Rochdi/School-Management",
        source: "GitHub"
      }
    ],
    stackSection: {
      eyebrow: "Stack",
      title: "A modern stack to ship fast and clean.",
      description:
        "Generative AI, premium frontend, robust backend, vector databases and DevOps tooling to move from idea to product."
    },
    skillGroups: [
      {
        label: "AI",
        items: ["Generative AI", "LLM", "OpenAI API", "Prompt Engineering", "RAG", "Multi-Agent Systems", "Embeddings", "pgvector"]
      },
      {
        label: "Languages",
        items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL", "HTML", "CSS"]
      },
      {
        label: "Full Stack",
        items: ["Angular", "React", "Next.js", "NestJS", "Spring Boot", "Express.js", "Prisma ORM"]
      },
      {
        label: "Data & DevOps",
        items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "CI/CD", "Git", "MinIO", "Redis", "LDAP", "Nx"]
      }
    ],
    educationSection: {
      eyebrow: "Education & achievements",
      title: "Engineering, algorithms and competitive spirit.",
      description:
        "A strong academic foundation backed by national contests and regular algorithmic problem solving."
    },
    education: [
      {
        school: "National Engineering School of Carthage",
        title: "Computer Engineering Degree",
        period: "Sep. 2023 - Jun. 2026",
        place: "Ariana, Tunisia"
      },
      {
        school: "ISSAT Mahdia",
        title: "Preparatory Classes in Mathematics and Physics",
        period: "Sep. 2021 - Jun. 2023",
        place: "Mahdia, Tunisia"
      }
    ],
    achievements: [
      { title: "TechX Competitive Programming Contest", result: "3rd place nationwide", period: "Sep. 2024" },
      { title: "Choufli Code 2.0 Programming Contest", result: "2nd place nationwide", period: "Mar. 2024" },
      { title: "Codeforces Specialist", result: "Active competitive profile", period: "2024 - present" }
    ],
    gallerySection: {
      eyebrow: "Creative side",
      title: "A developer with a different energy",
      description: "Anime illustrations based on my photo: the same passion for tech, in another style.",
      alts: ["Rochdi Fridhi in anime style, seen from behind", "Rochdi Fridhi in anime style, full body", "Rochdi Fridhi in anime style, close-up portrait"],
      posterAlt: "Humorous \"Wanted\" style poster of Rochdi Fridhi",
      posterCaption: "Wanted… for his expertise only 😉"
    },
    faqSection: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      description:
        "Quick answers about my profile, workflow and the kind of web products I can help build."
    },
    faqs: [
      {
        question: "What kind of projects can you build?",
        answer:
          "I can build modern web interfaces, dashboards, SaaS platforms, backend APIs, internal tools and product-focused digital experiences."
      },
      {
        question: "Can you work on an existing project?",
        answer:
          "Yes. I can audit a codebase, improve UX/UI, fix bugs, refactor components and stabilize an application before delivery."
      },
      {
        question: "Which technologies do you use most?",
        answer:
          "Mostly Next.js, React, Angular, TypeScript, NestJS, Node.js, PostgreSQL, Docker, Tailwind CSS and Framer Motion depending on the project."
      },
      {
        question: "How does collaboration usually work?",
        answer:
          "We clarify the need, I propose a simple structure, then I move through visible steps: design, development, integration, testing and delivery."
      },
      {
        question: "Are you available for a mission or opportunity?",
        answer:
          "Yes. The easiest way is to send me a message through the form with the context, goal, timeline and technologies involved."
      }
    ],
    contactSection: {
      eyebrow: "Contact",
      title: "Building an AI, SaaS or full stack project?",
      description:
        "I am open to discussing digital products, automation, AI agents, SaaS platforms and professional opportunities.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@email.com",
      subject: "Subject",
      subjectPlaceholder: "SaaS project, AI, internship, mission...",
      message: "Message",
      messagePlaceholder: "Describe your need...",
      send: "Send message",
      sending: "Sending...",
      sent: "Message sent successfully. Thank you, I will reply soon.",
      failed: "Unable to send the message. Please try again or contact me directly by email.",
      prepared: "Email prepared for Rochdi Fridhi."
    },
    footer: {
      description:
        "Premium portfolio of Rochdi Fridhi, AI and full stack developer specialized in SaaS, RAG, AI agents and automation.",
      navigation: "Navigation",
      links: "Links",
      rights: "All rights reserved.",
      builtWith: "Built with Next.js, TypeScript, Tailwind CSS & Framer Motion."
    }
  },
  ar: {
    languageLabel: "العربية",
    dir: "rtl",
    role: "مطوّر ذكاء اصطناعي و Full Stack",
    shortRole: "ذكاء اصطناعي / Full Stack",
    nav: {
      home: "الرئيسية",
      expertise: "الخبرات",
      experience: "التجارب",
      projects: "المشاريع",
      stack: "التقنيات",
      gallery: "معرض",
      faq: "FAQ",
      contact: "تواصل"
    },
    actions: {
      contact: "تواصل معي",
      downloadCv: "تحميل السيرة",
      chooseCvTitle: "اختر نسخة السيرة الذاتية",
      chooseCvDescription: "اختر لغة السيرة الذاتية التي تريد تحميلها.",
      cvFrench: "النسخة الفرنسية",
      cvEnglish: "النسخة الإنجليزية",
      closeModal: "إغلاق",
      viewProjects: "عرض المشاريع",
      openGithub: "فتح GitHub",
      themeLight: "الوضع الفاتح",
      themeDark: "الوضع الداكن"
    },
    hero: {
      eyebrow: "مطور Full Stack",
      headline: "أصمم تجارب ويب سريعة وأنيقة مبنية حول احتياجات العمل الحقيقية.",
      summary:
        "مهندس إعلامية متخرج من ENICarthage، أطور واجهات حديثة، خلفيات قوية وأدوات رقمية منظمة. هدفي تحويل الأفكار المعقدة إلى منتجات موثوقة، سلسة وقابلة للتوسع.",
      location: "تونس، تونس"
    },
    metrics: [
      { value: "Design", label: "واجهات واضحة وحديثة" },
      { value: "Code", label: "معمارية نظيفة" },
      { value: "Product", label: "تجربة سلسة" },
      { value: "Impact", label: "حلول مفيدة" }
    ],
    console: {
      title: "ورشة المنتج",
      eyebrow: "مساحة العمل",
      status: "متاح",
      performance: "الأولوية",
      pipeline: "تصميم مفيد",
      cost: "المستوى",
      saved: "الهدف",
      stackActive: "القاعدة التقنية",
      productApi: "React, API, سهولة الوصول, الأداء",
      projectPipeline: "مسار الإنشاء",
      projectFlow: "اكتشاف -> تصميم -> تطوير -> نشر",
      semantic: "تجربة مصقولة",
      brand: "Rochdi Workspace",
      badge: "WEB",
      profileLabel: "القائمة",
      qualityValue: "Premium",
      mainValue: "منتج ويب",
      mainTag: "UX/UI",
      stackValue: "Next.js",
      semanticDetail: "Design system, SEO, mobile first",
      tabs: ["تعريف", "الأعمال", "Stack", "تواصل"],
      flow: ["استكشاف", "إنشاء", "نشر"]
    },
    expertiseSection: {
      eyebrow: "الخبرات",
      title: "منهج يجمع المنتج، الذكاء الاصطناعي والمعمارية.",
      description:
        "أجمع بين تصميم منتجات SaaS، هندسة Full Stack، وأنظمة الذكاء الاصطناعي لبناء حلول مفيدة وقابلة للقياس والصيانة."
    },
    expertise: [
      {
        title: "الذكاء الاصطناعي",
        description: "LLM، RAG، Embeddings، البحث الدلالي، وكلاء متخصصون ومسارات أتمتة.",
        accent: "from-blue-500/30 to-mint/20"
      },
      {
        title: "تطوير SaaS",
        description: "تطبيقات Next.js و Angular و NestJS و Spring Boot بمعمارية نظيفة ومنطق أعمال قوي.",
        accent: "from-violetia/30 to-blue-500/20"
      },
      {
        title: "أتمتة الأعمال",
        description: "أتمتة الحجوزات، استخراج PDF، إنشاء العقود، التحقق ولوحات قيادة فورية.",
        accent: "from-mint/25 to-blue-500/20"
      },
      {
        title: "Backend والبيانات",
        description: "PostgreSQL، Prisma، Redis، pgvector، MongoDB، MinIO، Docker، CI/CD وأنظمة multi-tenant.",
        accent: "from-white/14 to-violetia/20"
      }
    ],
    experienceSection: {
      eyebrow: "التجارب",
      title: "تجارب مركزة على الأثر، الأتمتة وقابلية التوسع.",
      description:
        "كل تجربة تعرض نتيجة واضحة: تقليص الوقت، تحسين التكلفة، أتمتة المسارات أو بناء معمارية أكثر موثوقية."
    },
    experiences: [
      {
        company: "Minotore Group",
        period: "فيفري 2026 - جوان 2026",
        role: "مطور ذكاء اصطناعي",
        location: "تونس",
        stack: ["LLM", "RAG", "pgvector", "Angular", "NestJS", "PostgreSQL", "Docker", "CI/CD"],
        bullets: [
          "تقليص زمن توليد الودجت من حوالي يوم كامل إلى أقل من 10 دقائق باستعمال تنفيذ متوازي متعدد الوكلاء.",
          "تقليص تكلفة التوليد من 1$ إلى 0.10$ عبر caching، تحسين prompts واستراتيجيات البحث الدلالي.",
          "تصميم نظام multi-agent لتوليد، التحقق واختبار ودجت Angular داخل monorepo Nx.",
          "دمج pgvector و Redis و Monaco Editor للبحث الدلالي، التخزين المؤقت والمعاينة الفورية."
        ]
      },
      {
        company: "Innovega",
        period: "أوت 2025 - سبتمبر 2025",
        role: "Full Stack",
        location: "تونس",
        stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "LDAP", "OpenAI API"],
        bullets: [
          "تطوير منصة توظيف multi-tenant مع عزل صارم للبيانات بين المؤسسات.",
          "تنفيذ pipeline لاستخراج بيانات PDF آليا لتقليل معالجة الملفات يدويا.",
          "تصميم صلاحيات مبنية على الأدوار وأنظمة داخلية باستعمال LDAP."
        ]
      },
      {
        company: "Celestial Wave Digital",
        period: "جوان 2025 - أوت 2025",
        role: "Full Stack",
        location: "عن بعد",
        stack: ["React", "NestJS", "TypeScript", "PostgreSQL", "MinIO"],
        bullets: [
          "تطوير منصة SaaS لكراء السيارات بمعمارية Domain / Application / Infrastructure.",
          "أتمتة مسارات الحجز: التحقق، التسعير، عقود PDF والإشعارات.",
          "بناء لوحات قيادة ديناميكية مع تقويم فوري ومصادقة JWT/RBAC."
        ]
      }
    ],
    projectsSection: {
      eyebrow: "مشاريع GitHub",
      title: "مشاريع حقيقية مضافة من حسابي على GitHub.",
      description:
        "مختارات من مستودعات عامة في الذكاء الاصطناعي، SaaS، DevOps، Angular، NestJS، Spring Boot ومنصات الأعمال."
    },
    projects: [
      {
        title: "EduAI Platform",
        category: "SaaS جامعي ذكي",
        description: "منصة جامعية ذكية بمعمارية موثقة، CI/CD، OCR، RAG وخدمات أتمتة أكاديمية.",
        stack: ["TypeScript", "JavaScript", "Docker", "Python", "RAG", "OCR"],
        url: "https://github.com/Fridhi-Rochdi/edutest",
        source: "GitHub"
      },
      {
        title: "Vision-LLM للمشاعر المركبة",
        category: "ذكاء اصطناعي تطبيقي",
        description: "Pipeline Vision-LLM للتعرف على المشاعر وتعابير الوجه المركبة مع notebooks وتجارب XAI.",
        stack: ["Jupyter Notebook", "Python", "PyTorch", "Transformers", "Grad-CAM"],
        url: "https://github.com/Fridhi-Rochdi/FER-CE",
        source: "GitHub + CV"
      },
      {
        title: "BudgetWise Frontend",
        category: "Finance SaaS",
        description: "واجهة Angular 17 لإدارة الميزانيات والمعاملات والإحصائيات مع إعداد بيئة آلي وبنية frontend منظمة.",
        stack: ["Angular 17", "TypeScript", "SCSS", "HTML"],
        url: "https://github.com/Fridhi-Rochdi/BudgetFrontend",
        source: "GitHub + CV"
      },
      {
        title: "Bysynex IA",
        category: "موقع SaaS IA",
        description: "موقع تعريفي احترافي لشركة IA/SaaS بهوية داكنة، hero متحرك، خدمات، إنجازات، تقنيات، نموذج تواصل وchatbot موجه للأعمال.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide", "Email"],
        source: "مشروع محلي"
      },
      {
        title: "School Management System",
        category: "Java / Angular full stack",
        description: "تطبيق إدارة مدرسية كامل مع Spring Boot، Angular، PostgreSQL، JWT، CRUD، CSV والبريد الإلكتروني.",
        stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Docker"],
        url: "https://github.com/Fridhi-Rochdi/School-Management",
        source: "GitHub"
      }
    ],
    stackSection: {
      eyebrow: "التقنيات",
      title: "Stack حديث لبناء منتجات بسرعة ونظافة.",
      description:
        "ذكاء اصطناعي توليدي، Frontend احترافي، Backend قوي، قواعد بيانات vector وأدوات DevOps للانتقال من الفكرة إلى المنتج."
    },
    skillGroups: [
      {
        label: "IA",
        items: ["Generative AI", "LLM", "OpenAI API", "Prompt Engineering", "RAG", "Multi-Agent Systems", "Embeddings", "pgvector"]
      },
      {
        label: "لغات",
        items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL", "HTML", "CSS"]
      },
      {
        label: "Full Stack",
        items: ["Angular", "React", "Next.js", "NestJS", "Spring Boot", "Express.js", "Prisma ORM"]
      },
      {
        label: "Data & DevOps",
        items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "CI/CD", "Git", "MinIO", "Redis", "LDAP", "Nx"]
      }
    ],
    educationSection: {
      eyebrow: "التكوين والإنجازات",
      title: "هندسة، خوارزميات وروح تنافسية.",
      description: "أساس أكاديمي قوي مع مسابقات وطنية وممارسة منتظمة لحل المسائل الخوارزمية."
    },
    education: [
      {
        school: "المدرسة الوطنية للمهندسين بقرطاج",
        title: "شهادة مهندس في الإعلامية",
        period: "سبتمبر 2023 - جوان 2026",
        place: "أريانة، تونس"
      },
      {
        school: "ISSAT Mahdia",
        title: "أقسام تحضيرية في الرياضيات والفيزياء",
        period: "سبتمبر 2021 - جوان 2023",
        place: "المهدية، تونس"
      }
    ],
    achievements: [
      { title: "TechX Competitive Programming Contest", result: "المرتبة الثالثة وطنيا", period: "سبتمبر 2024" },
      { title: "Choufli Code 2.0 Programming Contest", result: "المرتبة الثانية وطنيا", period: "مارس 2024" },
      { title: "Codeforces Specialist", result: "نشاط تنافسي مستمر", period: "2024 - الآن" }
    ],
    gallerySection: {
      eyebrow: "الجانب الإبداعي",
      title: "مطوّر بطاقة مختلفة",
      description: "رسومات أنمي مستوحاة من صورتي: نفس الشغف بالتقنية، بأسلوب آخر.",
      alts: ["رشدي فريضي بأسلوب أنمي، من الخلف", "رشدي فريضي بأسلوب أنمي، كامل الجسم", "رشدي فريضي بأسلوب أنمي، صورة مقرّبة"],
      posterAlt: "ملصق فكاهي بأسلوب «مطلوب» لرشدي فريضي",
      posterCaption: "مطلوب… بسبب خبرته فقط 😉"
    },
    faqSection: {
      eyebrow: "FAQ",
      title: "أسئلة متكررة",
      description:
        "إجابات مختصرة حول طريقة عملي، التقنيات التي أستخدمها، وأنواع المشاريع التي يمكنني المساعدة فيها."
    },
    faqs: [
      {
        question: "ما أنواع المشاريع التي يمكنك تنفيذها؟",
        answer:
          "يمكنني بناء واجهات ويب حديثة، لوحات تحكم، منصات SaaS، APIs، أدوات داخلية وتجارب رقمية واضحة وموجهة للمنتج."
      },
      {
        question: "هل يمكنك العمل على مشروع موجود مسبقا؟",
        answer:
          "نعم. يمكنني مراجعة الكود، تحسين تجربة المستخدم والواجهة، إصلاح الأخطاء، تنظيم المكونات وتجهيز التطبيق للتسليم."
      },
      {
        question: "ما التقنيات التي تستخدمها غالبا؟",
        answer:
          "أستخدم غالبا Next.js، React، Angular، TypeScript، NestJS، Node.js، PostgreSQL، Docker، Tailwind CSS و Framer Motion حسب حاجة المشروع."
      },
      {
        question: "كيف تتم طريقة التعاون؟",
        answer:
          "نبدأ بتوضيح الحاجة، ثم أقترح هيكلة بسيطة، وبعدها يتم العمل على مراحل واضحة: التصميم، التطوير، الدمج، الاختبار والتسليم."
      },
      {
        question: "هل أنت متاح لمهمة أو فرصة مهنية؟",
        answer:
          "نعم. أرسل لي رسالة من خلال النموذج مع وصف السياق، الهدف، المدة والتقنيات المطلوبة."
      }
    ],
    contactSection: {
      eyebrow: "تواصل",
      title: "لديك مشروع IA أو SaaS أو Full Stack؟",
      description: "أنا متاح للحديث عن المنتجات الرقمية، الأتمتة، وكلاء الذكاء الاصطناعي، منصات SaaS والفرص المهنية.",
      name: "الاسم",
      namePlaceholder: "اسمك",
      email: "البريد الإلكتروني",
      emailPlaceholder: "you@email.com",
      subject: "الموضوع",
      subjectPlaceholder: "مشروع SaaS، IA، تربص، مهمة...",
      message: "الرسالة",
      messagePlaceholder: "اكتب احتياجك...",
      send: "إرسال الرسالة",
      sending: "جار الإرسال...",
      sent: "تم إرسال الرسالة بنجاح. شكرا لك، سأرد عليك قريبا.",
      failed: "تعذر إرسال الرسالة. حاول مرة أخرى أو تواصل معي مباشرة عبر البريد الإلكتروني.",
      prepared: "تم تحضير البريد إلى Rochdi Fridhi."
    },
    footer: {
      description:
        "موقع شخصي احترافي يعرض أعمال Rochdi Fridhi في تطوير الواجهات، بناء التطبيقات، هندسة الويب وتجربة المستخدم بشكل واضح ومنظم.",
      navigation: "التنقل",
      links: "روابط",
      rights: "كل الحقوق محفوظة.",
      builtWith: "Built with Next.js, TypeScript, Tailwind CSS & Framer Motion."
    }
  }
} satisfies Record<Language, { dir: "ltr" | "rtl"; [key: string]: unknown }>;
