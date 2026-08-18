export interface Experience {
  id: string;
  role: string;
  company: string;
  product?: string;
  productUrl?: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: 'Flagship' | 'Full Stack' | 'Developer Tooling' | 'Freelance' | 'Plugin';
  stack: string[];
  description: string;
  highlights: string[];
  github?: string;
  live?: string;
  architectureHighlights?: string[];
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: 'Advanced' | 'Proficient' | 'Familiar'; icon?: string }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  active: boolean;
  deliverables: string[];
}

export interface Education {
  degree: string;
  institution: string;
  university: string;
  period: string;
  grade: string;
  rank?: string;
  details?: string[];
}

export const PERSONAL_INFO = {
  name: "Mihir Patel",
  handle: "patelmihir2715",
  title: "Full Stack Developer",
  tagline: "Building scalable production systems end-to-end — from high-performance React interfaces to resilient Node.js / Postgres backends.",
  shortBio: "Full-stack developer building production systems end-to-end — from React interfaces to Node/Postgres backends — with a competitive programmer's obsession for clean, optimized solutions.",
  longAbout: `Mihir is a Full Stack Developer currently building crypto payment infrastructure for Speed at OpenXcell. His recent work includes engineering Know Your Business (KYB) identity verification pipelines and leading the migration from Persona to Sumsub. Outside of work, he architects full-stack systems from scratch — including a BlaBlaCar-style carpooling platform with real-time WebSockets, background job queues, and automated payment flows. As a 2★ CodeChef competitive programmer with 600+ DSA problems solved, he brings a rigorous, optimization-minded engineering approach to every feature he owns.`,
  location: "Gandhinagar / Ahmedabad, Gujarat, India",
  email: "patelmihir2712005@gmail.com",
  phone: "+91 8160628914",
  resumePath: "/MihirPatel_Resume.docx",
  photoPath: "/mihir-photo.png",
  socials: {
    github: "https://github.com/PATELMIHIR2715",
    linkedin: "https://www.linkedin.com/in/patelmihir2715/",
    leetcode: "https://leetcode.com/u/patelmihir/",
    codechef: "https://www.codechef.com/users/patelmihir2715",
  },
  stats: {
    yearsExp: "2+",
    dsaSolved: "600+",
    codechefRating: "1410 (2★)",
    highestRating: "1542",
    contests: "19",
    merchantsServed: "550+",
  }
};

export const EXPERIENCES: Experience[] = [
  {
    id: "openxcell-speed",
    role: "Full Stack Developer",
    company: "OpenXcell",
    product: "Speed (tryspeed.com)",
    productUrl: "https://www.tryspeed.com",
    location: "Ahmedabad, India",
    period: "Aug 2025 – Present",
    featured: true,
    description: [
      "Built and maintained full-stack features for Speed — a Bitcoin & stablecoin payment processor trusted by 550+ merchants across 190+ countries.",
      "Engineered Know Your Business (KYB) verification system integrating Sumsub SDK — handling 4 verification states (pending, verified, rejected, in-review) for 500+ businesses.",
      "Led migration from Persona to Sumsub KYB provider — rebuilt verification flow with mapper-driven architecture, accordion expansion logic, and cross-origin iframe handling.",
      "Architected config-driven form builder system using FIELD_DEFS and FIELD_RENDERERS registry pattern — reduced form development time by 40% across the platform.",
      "Developed internal API developer tooling platform (Hoppscotch fork) with mock API engine, proxy layer, and Notion sync — adopted by the entire frontend team.",
      "Optimized React components using useCallback, useMemo, and constant extraction — improved rendering performance across KYB and dashboard modules."
    ],
    skills: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "Sumsub SDK", "KYB Flows", "Formik", "Zod", "REST APIs"]
  },
  {
    id: "panarait",
    role: "Software Developer Intern",
    company: "Panarait",
    location: "Ahmedabad, India",
    period: "Nov 2024 – Apr 2025",
    description: [
      "Contributed to frontend and backend features of live production application serving 1000+ active users.",
      "Built 10+ reusable React components reducing development time by ~30% across modules.",
      "Integrated REST APIs and implemented form validation improving data consistency across the platform.",
      "Delivered pixel-perfect UI from Figma designs across 10+ modules maintaining design system consistency."
    ],
    skills: ["React.js", "Material UI", "TypeScript", "REST APIs", "Figma", "Git"]
  },
  {
    id: "freelance",
    role: "Full Stack Developer",
    company: "Freelancing",
    location: "Remote",
    period: "Jan 2024 – Nov 2024",
    description: [
      "Delivered 2 production web applications for government and publishing clients — both live and actively used.",
      "Built Motibhai Amin Award System (dol-gialib.com) for Gujarat Government State Library with 7 user roles, 9 award categories, and automated PDF/Excel reporting.",
      "Managed complete project lifecycle — requirement gathering, system design, development, deployment, and client handover."
    ],
    skills: ["React.js", "Node.js", "MongoDB", "Express", "JWT", "RBAC", "PDF Generation"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "carpool-app",
    title: "CarpoolApp",
    subtitle: "Full-Stack Ride Sharing & Logistics Platform",
    tagline: "BlaBlaCar-style platform with real-time WebSockets, background job queues, Redis OTP verification, and multi-role RBAC.",
    category: "Flagship",
    stack: ["Node.js", "TypeScript", "React.js", "PostgreSQL", "Prisma", "Redis", "Socket.io", "BullMQ", "Docker", "GitHub Actions"],
    description: "A production-grade carpooling web application built to solve real-world transit sharing. Designed with a 9-table relational schema, role-based access control for 3 user types (Driver, Passenger, Admin), and automated background job processing.",
    highlights: [
      "50+ REST API endpoints with RBAC enforcement for Drivers, Passengers, and Admins",
      "Real-time chat & seat updates via Socket.io with JWT socket auth, typing indicators, and read receipts",
      "OTP-based boarding system stored in Redis (10-min auto-expiry) delivered asynchronously via BullMQ",
      "Automated trip lifecycle cron jobs handling status transitions, waitlist auto-booking, and stale booking cleanup",
      "6-stage automated CI/CD pipeline with GitHub Actions (lint, type-check, security scan, test, deploy, health check)"
    ],
    architectureHighlights: [
      "Relational 9-table Prisma PostgreSQL schema",
      "BullMQ Queue Worker for emails & notification jobs",
      "Redis memory store for caching & rate limiting",
      "Razorpay webhook payment flow"
    ],
    github: "https://github.com/PATELMIHIR2715/CarPooling-Backend",
    featured: true
  },
  {
    id: "motibhai-amin",
    title: "Motibhai Amin Award System",
    subtitle: "Government Library Automation Portal",
    tagline: "Live production portal built for Gujarat Government State Library automating evaluation across 9 categories.",
    category: "Freelance",
    stack: ["React.js", "Node.js", "Material UI", "MongoDB", "JWT", "Express.js"],
    description: "Government award management web system serving 10–15 registered public libraries across Gujarat. Completely digitized the evaluation and ranking procedure.",
    highlights: [
      "7 distinct user roles with fine-grained RBAC and JWT access/refresh token authentication",
      "Automated ranking engine evaluating libraries across 9 criteria, eliminating manual scoring",
      "City-wise and yearly data entry with automated PDF and Excel report generation",
      "Live and actively used by Gujarat State Library department (dol-gialib.com)"
    ],
    live: "http://dol-gialib.com",
    featured: true
  },
  {
    id: "custom-api-tooling",
    title: "DevTool API Platform",
    subtitle: "Hoppscotch Fork & Internal Developer Suite",
    tagline: "Custom Postman alternative with mock API engine, proxy execution layer, and Notion documentation sync.",
    category: "Developer Tooling",
    stack: ["React.js", "TypeScript", "Node.js", "Express", "Proxy Layer", "Notion API"],
    description: "Built to streamline developer experience (DX) and API testing for internal team workflows without relying on third-party SaaS limits.",
    highlights: [
      "Mock API engine with dynamic payload generation",
      "CORS-bypassing node proxy execution layer",
      "Bi-directional Notion documentation sync",
      "Adopted by frontend team at OpenXcell"
    ],
    featured: true
  },
  {
    id: "tournament-app",
    title: "Tournament Management System",
    subtitle: "Admin Panel & API Engine",
    tagline: "End-to-end esports/sports tournament orchestrator for match scheduling, team tracking, and live results.",
    category: "Full Stack",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB", "React Dashboard"],
    description: "Complete backend API and admin dashboard pairing for managing multi-stage tournament brackets, user registrations, and score updating.",
    highlights: [
      "Tournament creation, team roster handling, and match bracket generation",
      "Live result tracking and match score submission",
      "Admin dashboard with user management and metric monitoring"
    ],
    github: "https://github.com/PATELMIHIR2715/Tournament-App-Backend",
    featured: false
  },
  {
    id: "wordpress-todo-plugin",
    title: "Admin To-Do Plugin",
    subtitle: "Lightweight WordPress Admin Tool",
    tagline: "PHP-based WordPress plugin for managing administrative tasks directly inside the WP dashboard.",
    category: "Plugin",
    stack: ["PHP", "WordPress API", "JavaScript", "CSS3"],
    description: "Personal workflow optimization plugin demonstrating modular extension capability outside the JavaScript ecosystem.",
    highlights: [
      "Seamless integration with WP Admin menu",
      "AJAX task updates without page reloads",
      "Clean lightweight database schema"
    ],
    github: "https://github.com/PATELMIHIR2715/simple-todo-plugin",
    featured: false
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Next.js", level: "Proficient" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Material UI", level: "Proficient" },
      { name: "HTML5 / CSS3 / ES6+", level: "Advanced" },
      { name: "Formik & Zod", level: "Proficient" }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "PostgreSQL", level: "Proficient" },
      { name: "Prisma ORM", level: "Proficient" },
      { name: "Redis", level: "Proficient" },
      { name: "Socket.io", level: "Proficient" },
      { name: "BullMQ Queue", level: "Proficient" },
      { name: "MongoDB", level: "Proficient" }
    ]
  },
  {
    category: "Architecture & DevOps",
    skills: [
      { name: "REST API Design", level: "Advanced" },
      { name: "Role-Based Access Control (RBAC)", level: "Advanced" },
      { name: "KYB / KYC Verification Systems", level: "Advanced" },
      { name: "Docker", level: "Familiar" },
      { name: "GitHub Actions (CI/CD)", level: "Proficient" },
      { name: "Vercel & Render", level: "Proficient" },
      { name: "Supabase & Razorpay", level: "Proficient" }
    ]
  },
  {
    category: "Languages & Problem Solving",
    skills: [
      { name: "JavaScript (ESNext)", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Java", level: "Proficient" },
      { name: "C++", level: "Proficient" },
      { name: "SQL", level: "Advanced" },
      { name: "PHP", level: "Familiar" }
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "LDRP Institute of Technology & Research (LDRP-ITR)",
    university: "Kadi Sarva Vishwavidyalaya (KSV University)",
    period: "2023 – 2026",
    grade: "CGPA: 7.9",
    details: [
      "Completed Degree in Computer Engineering while working full-time in industry.",
      "Specialization in Data Structures, Algorithms, Operating Systems, Database Management Systems, and Software Architecture."
    ]
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Government Polytechnic Gandhinagar",
    university: "Gujarat Technological University (GTU)",
    period: "2020 – 2023",
    grade: "SPI: 9.39 / 10",
    rank: "ACPC State Rank: 531 in Gujarat",
    details: [
      "Consistently top academic performer across all 6 semesters.",
      "Secured 531st rank in Gujarat ACPC DtoD admission out of thousands of applicants state-wide."
    ]
  }
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: "fullstack-web-dev",
    title: "Full Stack Web Application Development",
    description: "End-to-end custom web applications built with React, Next.js, Node.js, and PostgreSQL or MongoDB.",
    icon: "Code2",
    active: true,
    deliverables: ["Responsive React/Next frontend", "Secure Node/Express REST & WebSocket API", "Database schema & indexing", "CI/CD setup"]
  },
  {
    id: "backend-architecture",
    title: "Backend Engineering & System Architecture",
    description: "Resilient backend services with RBAC, caching, background queue processing, and payment gateway integration.",
    icon: "Server",
    active: true,
    deliverables: ["TypeScript Node.js APIs", "Redis caching & BullMQ workers", "Third-party SDK/API integrations (KYC, Payments)", "Database migration & optimization"]
  },
  {
    id: "frontend-optimization",
    title: "Frontend Architecture & UI Performance",
    description: "Converting Figma designs into pixel-perfect, accessible, and fast-loading React interfaces.",
    icon: "Layout",
    active: true,
    deliverables: ["Pixel-perfect responsive design", "State management & custom hooks", "Component library creation", "Lighthouse & Core Web Vitals optimization"]
  }
];
