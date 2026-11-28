export interface ProfileDTO {
  fullName: string;
  professionalTitle: string;
  additionalExpertise: string;
  heroHeadline: string;
  heroSubheadline: string;
  shortBio: string;
  fullBio: string[];
  careerJourney: string;
  entrepreneurialJourney: string;
  engineeringPhilosophy: string;
  interests: string[];
  portraitUrl: string;
  portraitAlt: string;
  location: string;
  locationShort: string;
  availabilityStatus: string;
  isAvailable: boolean;
  email: string;
  phone: string;
  showPhonePublicly: boolean;
  socialLinks: {
    linkedin: string;
    github: string;
    coderlala: string;
    coderlalaTeam: string;
    instagram: string;
    twitter: string;
  };
  showInstagramPublicly: boolean;
  showTwitterPublicly: boolean;
  skills: { name: string; category: string; summary?: string; order: number }[];
  education: {
    degree: string;
    field?: string;
    institution: string;
    location?: string;
    startYear?: string;
    endYear?: string;
    description?: string;
    order: number;
  }[];
  certifications: {
    title: string;
    issuer: string;
    year?: string;
    credentialUrl?: string;
    order: number;
  }[];
  milestones: {
    year: string;
    title: string;
    description: string;
    order: number;
  }[];
}

export interface ExperienceDTO {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  dateLabel: string;
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  companyWebsite: string;
  companyLogo: string;
  order: number;
  published: boolean;
}

export interface ProjectDTO {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  problemSolved: string;
  solution: string;
  roleAndContribution: string[];
  outcome: string;
  technologies: string[];
  category: string;
  coverImage: string;
  screenshots: { url: string; alt: string; caption?: string }[];
  liveUrl: string;
  extraLinks: { label: string; url: string }[];
  githubUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  seoTitle: string;
  seoDescription: string;
  updatedAt?: string;
}

export interface GalleryAlbumDTO {
  id: string;
  name: string;
  slug: string;
  description: string;
  order: number;
  published: boolean;
}

export interface GalleryImageDTO {
  id: string;
  title: string;
  caption: string;
  altText: string;
  imageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  albumId: string | null;
  albumName: string;
  albumSlug: string;
  takenDate: string;
  location: string;
  order: number;
  published: boolean;
  featured: boolean;
  createdAt?: string;
}

export interface BlogPostDTO {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  tags: string[];
  authorName: string;
  readingTimeMinutes: number;
  status: "draft" | "published";
  featured: boolean;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SettingsDTO {
  siteName: string;
  canonicalUrl: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImage: string;
  twitterHandle: string;
  googleSiteVerification: string;
  gaMeasurementId: string;
  robotsIndex: boolean;
  footerTagline: string;
  contactResponseTime: string;
}

export const DEFAULT_PROFILE: ProfileDTO = {
  fullName: "Salman Nizam",
  professionalTitle:
    "Co-Founder & Director at CoderLala Technologies | Full-Stack Developer & Software Architect",
  additionalExpertise: "Cloud & DevOps Engineering",
  heroHeadline: "Building Digital Products. Engineering Scalable Systems.",
  heroSubheadline:
    "Turning complex business requirements into reliable software architecture, full-stack SaaS platforms, and resilient cloud infrastructure.",
  shortBio:
    "Software engineer, architect, and technology entrepreneur based in Gurugram, India. As Co-Founder & Director at CoderLala Technologies, I architect backend-heavy web platforms, B2B transaction systems, and cloud-native infrastructure designed to scale cleanly.",
  fullBio: [
    "I am Salman Nizam — Co-Founder & Director at CoderLala Technologies, Full-Stack Developer, and Software Architect based in Gurugram, Haryana, India. My work sits at the intersection of backend systems engineering, full-stack product delivery, and cloud-native infrastructure.",
    "Across enterprise SaaS platforms, multi-modal travel booking engines, financial wallets, and insurance technology systems, I focus on designing clean architectures that handle real operational complexity without unnecessary bloat.",
    "At CoderLala Technologies, I work directly with founders and product teams from initial architecture and MVP execution through production rollout, containerization, observability, and long-term technical scaling.",
  ],
  careerJourney:
    "My engineering path began in core backend and large-scale data processing at the Centre for Development of Telematics (C-DOT) in Delhi, progressed into high-throughput multi-user platforms and insurance/market API integrations at PolicyX.com, expanded into end-to-end full-stack engineering at WebShlok Digital Services, and evolved into co-founding CoderLala Technologies in Gurugram.",
  entrepreneurialJourney:
    "Co-founding CoderLala Technologies grew out of a straightforward observation: businesses don't just need code delivered — they need reliable systems engineered for uptime, maintainability, and real commercial workflows. As Co-Founder & Director, I guide technical architecture, DevOps practices, product strategy, and client delivery across web platforms, travel portals, CRM suites, and custom SaaS products.",
  engineeringPhilosophy:
    "Great software architecture balances ambition with restraint. I prioritize clear service boundaries, predictable database performance, automated deployments, and maintainable TypeScript/Node.js systems. Every system should be ready for future scale without over-engineering today's problem.",
  interests: [
    "Distributed Systems & Microservices",
    "SaaS & B2B Product Architecture",
    "Cloud Infrastructure & DevOps Automation",
    "AI Workflows & Applied Automation",
    "High-Throughput API & Database Design",
    "Open-Source Developer Tooling",
  ],
  portraitUrl: "/images/salman-nizam-portrait.webp",
  portraitAlt:
    "Salman Nizam — Co-Founder & Director at CoderLala Technologies in Gurugram, India",
  location: "Gurugram, Haryana, India",
  locationShort: "Gurugram, India",
  availabilityStatus: "Open to technical partnerships, architecture advisory & select product builds",
  isAvailable: true,
  email: "salman.nizam@coderlala.com",
  phone: "",
  showPhonePublicly: false,
  socialLinks: {
    linkedin: "https://in.linkedin.com/in/salman-nizam-041537201",
    github: "https://github.com/salmannizam",
    coderlala: "https://coderlala.com",
    coderlalaTeam: "https://coderlala.com/our-team/salman-nizam",
    instagram: "",
    twitter: "",
  },
  showInstagramPublicly: false,
  showTwitterPublicly: false,
  skills: [
    { name: "Node.js", category: "Backend & Architecture", summary: "Event-driven APIs & high-concurrency services", order: 1 },
    { name: "NestJS", category: "Backend & Architecture", summary: "Modular TypeScript microservices & enterprise backends", order: 2 },
    { name: "Microservices", category: "Backend & Architecture", summary: "Decoupled domain services & resilient communication", order: 3 },
    { name: "REST & GraphQL APIs", category: "Backend & Architecture", summary: "Secure API contracts & third-party provider integrations", order: 4 },
    { name: "PHP & Laravel", category: "Backend & Architecture", summary: "Production web backends & legacy modernization", order: 5 },
    { name: "Serverless", category: "Backend & Architecture", summary: "Event-triggered compute & cost-efficient workloads", order: 6 },

    { name: "Next.js", category: "Frontend & Product", summary: "App Router, SSR/ISR, SEO-first full-stack web apps", order: 7 },
    { name: "React", category: "Frontend & Product", summary: "Interactive dashboards, component libraries & state", order: 8 },
    { name: "TypeScript", category: "Frontend & Product", summary: "End-to-end type safety across backend and UI", order: 9 },
    { name: "Tailwind CSS", category: "Frontend & Product", summary: "Maintainable, responsive design systems", order: 10 },
    { name: "JavaScript (ES2024)", category: "Frontend & Product", summary: "Core browser & Node runtime performance", order: 11 },

    { name: "MongoDB", category: "Databases & Caching", summary: "Document modeling, aggregation & Mongoose architecture", order: 12 },
    { name: "Redis", category: "Databases & Caching", summary: "Low-latency caching, sessions & pub/sub pipelines", order: 13 },
    { name: "MySQL", category: "Databases & Caching", summary: "Relational schema design & query optimization", order: 14 },
    { name: "PostgreSQL", category: "Databases & Caching", summary: "Transactional workloads & structured analytics", order: 15 },

    { name: "AWS", category: "Cloud & DevOps Engineering", summary: "Production cloud architecture, EC2, S3 & networking", order: 16 },
    { name: "Docker", category: "Cloud & DevOps Engineering", summary: "Multi-stage containerization & reproducible builds", order: 17 },
    { name: "Kubernetes", category: "Cloud & DevOps Engineering", summary: "Container orchestration & horizontal scaling", order: 18 },
    { name: "Terraform", category: "Cloud & DevOps Engineering", summary: "Repeatable Infrastructure as Code provisioning", order: 19 },
    { name: "CI/CD Pipelines", category: "Cloud & DevOps Engineering", summary: "Automated testing, build & zero-downtime releases", order: 20 },
    { name: "Linux & Observability", category: "Cloud & DevOps Engineering", summary: "Prometheus, Grafana, structured logging & reliability", order: 21 },

    { name: "RabbitMQ", category: "Messaging & Tooling", summary: "Reliable asynchronous task queues & event buses", order: 22 },
    { name: "Apache Kafka", category: "Messaging & Tooling", summary: "High-throughput real-time event streaming", order: 23 },
    { name: "WebSockets", category: "Messaging & Tooling", summary: "Bi-directional real-time application updates", order: 24 },
    { name: "Authentication & Security", category: "Messaging & Tooling", summary: "RBAC, secure sessions, API hardening & audit trails", order: 25 },
    { name: "Git & GitHub", category: "Messaging & Tooling", summary: "Code review workflows & release engineering", order: 26 },
  ],
  education: [], // Intentionally left blank — editable in /admin/profile
  certifications: [
    {
      title: "Integrated Travel Booking Systems",
      issuer: "Air India Certification",
      year: "",
      credentialUrl: "",
      order: 1,
    },
    {
      title: "Web Development Bootcamp",
      issuer: "Web Jyoti Institute",
      year: "",
      credentialUrl: "",
      order: 2,
    },
  ],
  milestones: [
    {
      year: "Current",
      title: "Co-Founder & Director — CoderLala Technologies",
      description:
        "Leading technical architecture, SaaS product engineering, and cloud/DevOps delivery in Gurugram.",
      order: 1,
    },
    {
      year: "2024",
      title: "Full-Stack Product & Enterprise Architecture",
      description:
        "Expanded into end-to-end full-stack web engineering with Next.js, NestJS, microservices, and multi-modal B2B travel platforms.",
      order: 2,
    },
    {
      year: "2022–2024",
      title: "Backend Systems at PolicyX.com",
      description:
        "Engineered high-traffic multi-user backends, third-party insurance provider integrations, and stock market data platforms.",
      order: 3,
    },
    {
      year: "2022",
      title: "Core Systems Training at C-DOT, Delhi",
      description:
        "Built RESTful backend services and optimized modules for large-scale telecom data processing systems.",
      order: 4,
    },
  ],
};

export const DEFAULT_EXPERIENCES: ExperienceDTO[] = [
  {
    id: "seed-coderlala",
    company: "CoderLala Technologies Private Limited",
    position: "Co-Founder & Director | Full-Stack Developer & Software Architect",
    startDate: "", // Intentionally editable in admin — no assumed start date
    endDate: "",
    isCurrent: true,
    dateLabel: "Current Role",
    location: "Gurugram, Haryana, India",
    description:
      "Co-founded CoderLala Technologies to architect and deliver scalable web platforms, SaaS products, enterprise CRM suites, B2B travel portals, and cloud-native DevOps infrastructure.",
    responsibilities: [
      "Architect full-stack web and SaaS platforms using Next.js, NestJS, TypeScript, Node.js, MongoDB, and MySQL",
      "Design resilient microservices backends, API gateways, caching layers, and event-driven workflows",
      "Lead Cloud & DevOps engineering practices across AWS, Docker, Kubernetes, Terraform, and CI/CD pipelines",
      "Guide product builds from discovery and technical architecture through MVP and production rollout",
      "Collaborate directly with founders and business stakeholders to translate operational challenges into software",
      "Integrate AI APIs, workflow automations, and observability monitoring into client systems",
    ],
    achievements: [
      "Established the core engineering architecture and DevOps foundation powering CoderLala's product ecosystem",
      "Architected enterprise CRM and B2B transaction platforms with real-time messaging and containerized deployments",
    ],
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
    ],
    companyWebsite: "https://coderlala.com",
    companyLogo: "",
    order: 1,
    published: true,
  },
  {
    id: "seed-webshlok",
    company: "WebShlok Digital Services",
    position: "Full-Stack Developer",
    startDate: "March 2024",
    endDate: "", // Status & end date intentionally editable in admin
    isCurrent: false,
    dateLabel: "Started March 2024",
    location: "Gurugram, Haryana, India",
    description:
      "Engineered full-stack web applications, scalable backend APIs, and responsive user interfaces across diverse client domains.",
    responsibilities: [
      "Developed and maintained production full-stack web applications end-to-end",
      "Designed backend services, RESTful APIs, and data models for performance and maintainability",
      "Collaborated across design and engineering teams to ship responsive frontend interfaces",
      "Profiled and optimized application response times and overall code quality",
    ],
    achievements: [
      "Delivered full-stack modules and performance improvements across multiple production web applications",
    ],
    technologies: ["Node.js", "NestJS", "Next.js", "React", "TypeScript", "MongoDB", "MySQL", "Docker"],
    companyWebsite: "",
    companyLogo: "",
    order: 2,
    published: true,
  },
  {
    id: "seed-policyx",
    company: "PolicyX.com",
    position: "Backend Developer",
    startDate: "July 2022",
    endDate: "March 2024",
    isCurrent: false,
    dateLabel: "July 2022 — March 2024",
    location: "Gurugram, Haryana, India",
    description:
      "Built and scaled multi-user backend systems, CRM workflows, and automated third-party insurance and financial data integrations.",
    responsibilities: [
      "Built multi-user web platforms and CRM backend modules using PHP, MySQL, Node.js, and MongoDB",
      "Designed secure RESTful APIs for policy management, claims workflows, and internal operations",
      "Integrated APIs from multiple third-party insurance providers to automate quote and data exchange",
      "Collaborated with frontend engineers on responsive UI interactions and real-time validations",
      "Refactored and indexed relational and document databases to improve query throughput",
    ],
    achievements: [
      "Engineered a multi-user platform processing daily workflows for 1,000+ active users",
      "Built a stock market data insights backend aggregating data across 1,000+ listed companies",
      "Streamlined manual insurance workflows through reliable third-party API automation",
    ],
    technologies: ["PHP", "Laravel", "Node.js", "MySQL", "MongoDB", "REST APIs", "JavaScript"],
    companyWebsite: "https://www.policyx.com",
    companyLogo: "",
    order: 3,
    published: true,
  },
  {
    id: "seed-cdot",
    company: "Centre for Development of Telematics (C-DOT)",
    position: "Trainee Developer",
    startDate: "April 2022",
    endDate: "July 2022",
    isCurrent: false,
    dateLabel: "April 2022 — July 2022",
    location: "Delhi, India",
    description:
      "Contributed to backend RESTful services and large-scale data processing modules at India's premier telecom R&D centre.",
    responsibilities: [
      "Assisted in building RESTful backend services for large-scale data processing pipelines",
      "Implemented API endpoints supporting structured, secure data exchange",
      "Authored technical documentation covering core backend architecture and specifications",
      "Debugged and enhanced existing system modules to improve stability and execution speed",
    ],
    achievements: [
      "Contributed to core backend modules within large-scale telecom data processing systems",
      "Improved runtime reliability through targeted debugging and module optimization",
    ],
    technologies: ["REST APIs", "Backend Systems", "Linux", "SQL", "System Debugging"],
    companyWebsite: "https://www.cdot.in",
    companyLogo: "",
    order: 4,
    published: true,
  },
];

export const DEFAULT_PROJECTS: ProjectDTO[] = [
  {
    id: "seed-saarthii",
    title: "Saarthii B2B Travel ERP & Transaction Platform",
    slug: "saarthii-b2b-platform",
    tagline:
      "Multi-modal B2B travel booking & centralized wallet architecture spanning air, bus, and rail operations.",
    description:
      "A comprehensive B2B travel ERP and transaction ecosystem combining a centralized financial wallet, multiple payment gateways, and unified air, bus, and rail booking portals on a containerized microservices stack.",
    problemSolved:
      "B2B travel agencies and distributors previously operated across fragmented supplier portals for flights, buses, rail bookings, and settlement wallets — creating reconciliation bottlenecks, inconsistent UX, and fragile payment tracking.",
    solution:
      "Architected a modular microservices platform with a centralized B2B wallet ledger, multi-gateway payment reconciliation, Redis caching for high-frequency search/session lookups, and dedicated Next.js portals for Wallet, Air, Bus, and Rail operations deployed with Docker on AWS.",
    roleAndContribution: [
      "Architected and built microservices backends using NestJS and TypeScript",
      "Engineered Next.js portals for B2B wallet operations and multi-modal travel bookings",
      "Implemented multi-payment-gateway workflows with real-time transaction state tracking",
      "Configured MongoDB schemas, indexing strategies, and Redis caching layers",
      "Containerized services with Docker and managed AWS deployment infrastructure",
    ],
    outcome:
      "Unified multi-modal B2B travel bookings and financial wallet management under one high-availability architecture capable of scaling horizontally across transport verticals.",
    technologies: ["Next.js", "NestJS", "TypeScript", "MongoDB", "Redis", "AWS", "Docker"],
    category: "B2B Travel & Fintech",
    coverImage: "",
    screenshots: [],
    liveUrl: "https://wallet.saarthii.co.in",
    extraLinks: [
      { label: "Wallet Portal", url: "https://wallet.saarthii.co.in" },
      { label: "Air Booking", url: "https://air.saarthii.co.in" },
      { label: "Bus Booking", url: "https://bus.saarthii.co.in" },
    ],
    githubUrl: "",
    featured: true,
    published: true,
    order: 1,
    seoTitle: "Saarthii B2B Travel ERP & Transaction Platform | Salman Nizam",
    seoDescription:
      "Architecture overview of Saarthii — a microservices B2B travel ERP and transaction platform with wallet, air, bus, and rail booking built by Salman Nizam.",
  },
  {
    id: "seed-coderlala-crm",
    title: "CoderLala CRM System",
    slug: "coderlala-crm",
    tagline:
      "Event-driven enterprise CRM engineered with NestJS microservices, RabbitMQ messaging, and Redis caching.",
    description:
      "An enterprise-grade Customer Relationship Management platform designed for real-time lead tracking, asynchronous operational workflows, and modular horizontal scaling.",
    problemSolved:
      "Growing teams needed a customizable CRM capable of ingesting high-volume customer interactions, orchestrating background notifications/tasks reliably, and remaining fast under concurrent load without monolithic bottlenecks.",
    solution:
      "Designed a decoupled microservices architecture using NestJS and Next.js backed by MongoDB, RabbitMQ for reliable asynchronous pub/sub job queues, Redis for hot-path caching and session lookups, and Dockerized CI/CD pipelines with structured observability.",
    roleAndContribution: [
      "Designed the modular microservices boundaries and API architecture in NestJS",
      "Developed the responsive CRM interface and operational dashboards in Next.js",
      "Integrated RabbitMQ message queuing for asynchronous pipelines and background jobs",
      "Implemented Redis caching strategies and optimized MongoDB query patterns",
      "Built Docker containerization, CI/CD release pipelines, and system monitoring",
    ],
    outcome:
      "Delivered a production-ready enterprise CRM platform providing dependable asynchronous task processing, responsive real-time data access, and clean deployment portability.",
    technologies: ["Next.js", "NestJS", "TypeScript", "MongoDB", "Redis", "RabbitMQ", "Docker"],
    category: "Enterprise SaaS",
    coverImage: "",
    screenshots: [],
    liveUrl: "https://crm.coderlala.com",
    extraLinks: [],
    githubUrl: "",
    featured: true,
    published: true,
    order: 2,
    seoTitle: "CoderLala CRM System — Microservices Enterprise CRM | Salman Nizam",
    seoDescription:
      "Case overview of CoderLala CRM System, an enterprise microservices CRM built with Next.js, NestJS, MongoDB, Redis, RabbitMQ, and Docker by Salman Nizam.",
  },
  {
    id: "seed-gripflow",
    title: "Gripflow — Headless Drag & Drop for React & Next.js",
    slug: "gripflow",
    tagline:
      "Accessible, zero-style-lock-in drag-and-drop toolkit for sortable lists, grids, tables, Kanban boards, and nested trees.",
    description:
      "An open-source TypeScript library providing accessible, headless drag-and-drop primitives for React and Next.js applications — supporting keyboard navigation, touch devices, optimistic UI updates, and any CSS approach.",
    problemSolved:
      "Many drag-and-drop libraries either impose rigid visual wrappers, break keyboard/touch accessibility, or struggle with complex layouts like multi-column Kanban boards, data tables, and nested trees inside modern Next.js apps.",
    solution:
      "Engineered a clean headless TypeScript architecture offering composable hooks and primitives for sortable lists, grids, tables, Kanban workflows, and nested trees with built-in keyboard + pointer/touch ergonomics and optimistic reordering.",
    roleAndContribution: [
      "Created and open-sourced the library architecture in strict TypeScript under the MIT License",
      "Designed headless primitives compatible with Tailwind CSS, Bootstrap, and vanilla CSS",
      "Implemented keyboard navigation, touch interactions, and optimistic state updates",
      "Supported lists, grids, tables, Kanban boards, and nested tree structures",
    ],
    outcome:
      "Published openly on GitHub under MIT license as a reusable developer tool for building accessible interactive interfaces in React and Next.js.",
    technologies: ["TypeScript", "React", "Next.js", "Accessibility (ARIA)", "Open Source"],
    category: "Open Source",
    coverImage: "",
    screenshots: [],
    liveUrl: "",
    extraLinks: [],
    githubUrl: "https://github.com/salmannizam/Gripflow",
    featured: true,
    published: true,
    order: 3,
    seoTitle: "Gripflow — Open-Source Headless Drag & Drop Library | Salman Nizam",
    seoDescription:
      "Gripflow is an open-source, accessible headless drag-and-drop library for React and Next.js created by Salman Nizam.",
  },
  {
    id: "seed-travel-iq",
    title: "Travel IQ — Multi-Provider Booking Engine",
    slug: "travel-iq",
    tagline:
      "Real-time travel booking backend uniting IRCTC Rail, RedBus, and TBO supplier APIs into streamlined workflows.",
    description:
      "A travel technology backend integrating multiple external transport supplier APIs — including IRCTC Rail, RedBus, and TBO — to power live availability checks and automated booking workflows.",
    problemSolved:
      "Coordinating real-time seat/flight inventory across distinct third-party travel aggregators involves heterogeneous schemas, strict timeout budgets, and complex booking state transitions.",
    solution:
      "Built a unified backend integration layer normalizing supplier responses from IRCTC Rail, RedBus, and TBO APIs while automating booking workflows and minimizing manual operator intervention.",
    roleAndContribution: [
      "Integrated IRCTC Rail, RedBus, and TBO third-party travel supplier APIs",
      "Built resilient backend booking workflows and supplier normalization adapters",
      "Optimized API response flows and automated repetitive travel booking steps",
    ],
    outcome:
      "Streamlined multi-provider real-time travel bookings under a cohesive backend architecture with significantly reduced manual booking overhead.",
    technologies: ["Node.js", "NestJS", "REST APIs", "Third-Party Travel APIs", "MongoDB", "Redis"],
    category: "Travel Tech",
    coverImage: "",
    screenshots: [],
    liveUrl: "",
    extraLinks: [],
    githubUrl: "",
    featured: false,
    published: true,
    order: 4,
    seoTitle: "Travel IQ — Real-Time Travel Booking Backend | Salman Nizam",
    seoDescription:
      "Backend travel booking integration uniting IRCTC Rail, RedBus, and TBO APIs engineered by Salman Nizam.",
  },
];

export const DEFAULT_SETTINGS: SettingsDTO = {
  siteName: "Salman Nizam",
  canonicalUrl: "https://salmannizam.in",
  defaultSeoTitle:
    "Salman Nizam — Co-Founder & Director at CoderLala Technologies | Full-Stack Developer & Software Architect",
  defaultSeoDescription:
    "Official personal brand website of Salman Nizam — Co-Founder & Director at CoderLala Technologies, Full-Stack Developer, Software Architect, and Cloud & DevOps Engineer based in Gurugram, India.",
  defaultOgImage: "/opengraph-image",
  twitterHandle: "",
  googleSiteVerification: "",
  gaMeasurementId: "",
  robotsIndex: true,
  footerTagline:
    "Building digital products, engineering scalable backend systems, and leading product engineering at CoderLala Technologies from Gurugram, India.",
  contactResponseTime: "Usually responds within 24–48 business hours.",
};

export const CAPABILITY_PILLARS = [
  {
    index: "01",
    title: "Scalable Backend & Microservices",
    summary:
      "High-throughput APIs, distributed event pipelines, and fault-tolerant domain architectures built for real operational load.",
    deliverables: [
      "NestJS & Node.js modular service architectures",
      "Event-driven workflows with RabbitMQ & Apache Kafka",
      "MongoDB, MySQL, PostgreSQL schema design & query tuning",
      "Redis caching, rate limiting & multi-gateway transaction ledgers",
    ],
    stack: ["Node.js", "NestJS", "TypeScript", "MongoDB", "Redis", "RabbitMQ", "Kafka"],
  },
  {
    index: "02",
    title: "Full-Stack Web & SaaS Platforms",
    summary:
      "End-to-end product engineering from technical discovery and data modeling to crisp, SEO-ready React & Next.js interfaces.",
    deliverables: [
      "Multi-tenant SaaS products & enterprise CRM suites",
      "B2B travel ERP, booking engines & financial wallet portals",
      "SEO-first Next.js App Router applications with fast Core Web Vitals",
      "Custom internal dashboards, RBAC permissions & admin CMS tools",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST / GraphQL", "Auth Systems"],
  },
  {
    index: "03",
    title: "Cloud & DevOps Engineering",
    summary:
      "Reproducible cloud infrastructure, containerized deployments, and observability pipelines engineered for predictable uptime.",
    deliverables: [
      "AWS & Linux production server architecture",
      "Docker containerization & Kubernetes workload orchestration",
      "Infrastructure as Code with Terraform & automated CI/CD",
      "Prometheus, Grafana monitoring & structured production logging",
    ],
    stack: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux", "Prometheus", "Grafana"],
  },
  {
    index: "04",
    title: "AI Integrations & Workflow Automation",
    summary:
      "Pragmatic adoption of modern AI models and third-party API automations that eliminate manual operational friction.",
    deliverables: [
      "LLM & AI API integration into existing SaaS and CRM workflows",
      "Automated document, reporting & operational data pipelines",
      "Third-party supplier, payment & enterprise API orchestration",
      "Technical architecture advisory from concept → MVP → scale",
    ],
    stack: ["AI APIs", "Workflow Automation", "Webhooks", "Data Pipelines", "System Architecture"],
  },
];
