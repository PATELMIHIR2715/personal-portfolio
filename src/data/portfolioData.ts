export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills: string[];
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
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level?: 'Advanced' | 'Proficient' | 'Familiar' }[];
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

export interface PersonalInfo {
  name: string;
  title: string;
  shortBio: string;
  longAbout: string;
  location: string;
  email: string;
  phone: string;
  resumePath: string;
  photoPath: string;
  github: string;
  linkedin: string;
  leetcode: string;
  codechef: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
    codechef: string;
  };
  yearsExp: string;
  dsaSolved: string;
  codechefRating: string;
}

export const INITIAL_PERSONAL_INFO: PersonalInfo = {
  name: "Mihir Patel",
  title: "Full Stack Developer",
  shortBio: "Full Stack Developer building web applications and backend systems with React.js, TypeScript, Node.js, and PostgreSQL — focused on scalable architecture and clean code.",
  longAbout: "Mihir is a Full Stack Developer at OpenXcell (Speed), where he engineers production crypto payment and KYB verification systems serving 550+ merchants globally. He focuses on config-driven React interfaces, secure Node.js APIs, multi-role RBAC permission engines, and resilient PostgreSQL/Redis architectures. Outside work, he builds real-time systems like CarpoolApp (50+ APIs, BullMQ, Socket.io) and has solved 600+ DSA problems (CodeChef 2★, 1410).",
  location: "Gandhinagar / Ahmedabad, Gujarat, India",
  email: "patelmihir2712005@gmail.com",
  phone: "+91 8160628914",
  resumePath: "/MihirPatel_Resume.pdf",
  photoPath: "/mihir-avatar.png",
  github: "https://github.com/PATELMIHIR2715",
  linkedin: "https://www.linkedin.com/in/patelmihir2715/",
  leetcode: "https://leetcode.com/u/patelmihir/",
  codechef: "https://www.codechef.com/users/patelmihir2715",
  socials: {
    github: "https://github.com/PATELMIHIR2715",
    linkedin: "https://www.linkedin.com/in/patelmihir2715/",
    leetcode: "https://leetcode.com/u/patelmihir/",
    codechef: "https://www.codechef.com/users/patelmihir2715",
  },
  yearsExp: "2+",
  dsaSolved: "600+",
  codechefRating: "1410 (2★)",
};

export const INITIAL_EXPERIENCES: Experience[] = [
  {
    id: "openxcell",
    role: "Full Stack Developer",
    company: "OpenXcell (Speed)",
    location: "Ahmedabad, India",
    period: "Aug 2025 – Present",
    description: [
      "Engineered full-stack features for crypto payment infrastructure (tryspeed.com) serving 550+ merchants across 190+ countries with React.js, TypeScript, Node.js, and PostgreSQL.",
      "Integrated Sumsub KYB verification across 4 states for 500+ businesses and led migration from Persona with mapper-driven architecture.",
      "Architected config-driven form builder (schema & renderer registries), cutting new form development time by 40%.",
      "Built internal API developer tooling platform (mock engine, proxy layer, Notion sync) and PromoCode Zod/Formik workflows."
    ],
    skills: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "Sumsub KYB", "Formik", "Zod"]
  },
  {
    id: "panarait",
    role: "Software Developer Intern",
    company: "Panarait",
    location: "Ahmedabad, India",
    period: "Nov 2024 – Apr 2025",
    description: [
      "Contributed full-stack features to live production web applications serving 1,000+ active users in an Agile team of 6.",
      "Built 10+ reusable React + Material UI components from Figma specs, reducing UI implementation cycles by ~30%.",
      "Integrated REST APIs and implemented strict input validation ensuring cross-module data consistency."
    ],
    skills: ["React.js", "Material UI", "TypeScript", "REST APIs", "Git"]
  },
  {
    id: "freelance",
    role: "Full Stack Developer",
    company: "Freelancing",
    location: "Remote",
    period: "Jan 2024 – Nov 2024",
    description: [
      "Delivered 2 live production web applications end-to-end for government and publishing clients.",
      "Built Motibhai Amin Award Portal (dol-gialib.com) for Gujarat Government State Library in 3–4 months with 7-role RBAC and automated PDF/Excel exports.",
      "Managed complete lifecycle from system design and schema modeling to production deployment."
    ],
    skills: ["React.js", "Node.js", "MongoDB", "Express", "JWT", "RBAC"]
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "carpool-app",
    title: "CarpoolApp",
    subtitle: "Ride Sharing & Logistics Platform",
    tagline: "BlaBlaCar-style full-stack platform with real-time WebSockets, background queues, and Redis OTP boarding.",
    category: "Flagship",
    stack: ["Node.js", "TypeScript", "React.js", "PostgreSQL", "Prisma", "Redis", "Socket.io", "BullMQ", "Docker", "GitHub Actions"],
    description: "A production-grade ride sharing web app built with a 9-table PostgreSQL schema, multi-role RBAC for Drivers, Passengers, and Admins, and automated background job processing.",
    highlights: [
      "50+ REST API endpoints with role-based authorization",
      "Real-time chat and seat updates via Socket.io with JWT socket auth",
      "Redis-stored OTP boarding system with BullMQ queue delivery",
      "Cron job automation for trip lifecycles and waitlist auto-booking"
    ],
    github: "https://github.com/PATELMIHIR2715/CarPooling-Backend",
    live: "https://carpooling-umber.vercel.app",
    featured: true
  },
  {
    id: "motibhai-amin",
    title: "Motibhai Amin Award Portal",
    subtitle: "Gujarat State Library System",
    tagline: "Live production portal built for Gujarat Government State Library automating evaluation across 9 categories.",
    category: "Freelance",
    stack: ["React.js", "Node.js", "Material UI", "MongoDB", "JWT", "Express.js"],
    description: "Government award management web application serving public libraries across Gujarat, digitizing the evaluation and ranking procedure.",
    highlights: [
      "7 distinct user roles with fine-grained RBAC and JWT authentication",
      "Automated evaluation engine ranking libraries across 9 categories",
      "Automated PDF and Excel report generation for government reporting"
    ],
    live: "https://dol-gialib.com",
    featured: true
  },
  {
    id: "custom-api-tooling",
    title: "DevTool API Platform",
    subtitle: "Internal Developer Suite",
    tagline: "Postman alternative with mock API engine, proxy execution layer, and Notion documentation sync.",
    category: "Developer Tooling",
    stack: ["React.js", "TypeScript", "Node.js", "Express", "Proxy Layer"],
    description: "Built to streamline developer experience (DX) and API testing for internal team workflows.",
    highlights: [
      "Mock API engine with dynamic payload generation",
      "CORS-bypassing Node proxy execution layer",
      "Notion documentation synchronization"
    ],
    featured: true
  },
  {
    id: "tournament-app",
    title: "Tournament Management System",
    subtitle: "Admin Panel & API Engine",
    tagline: "End-to-end tournament orchestrator for match scheduling, team tracking, and live results.",
    category: "Full Stack",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB", "React"],
    description: "Complete backend API and admin dashboard pairing for managing multi-stage tournament brackets and score updating.",
    highlights: [
      "Tournament creation and match bracket generation",
      "Live result tracking and match score submission"
    ],
    github: "https://github.com/PATELMIHIR2715/Tournament-App-Backend",
    featured: false
  },
  {
    id: "wordpress-todo-plugin",
    title: "Admin To-Do Plugin",
    subtitle: "Lightweight WordPress Admin Tool",
    tagline: "PHP-based WordPress plugin for managing tasks inside the WP dashboard.",
    category: "Plugin",
    stack: ["PHP", "WordPress API", "JavaScript"],
    description: "Personal workflow optimization plugin demonstrating modular extension capability.",
    highlights: [
      "Seamless integration with WP Admin menu",
      "AJAX task updates without page reloads"
    ],
    github: "https://github.com/PATELMIHIR2715/simple-todo-plugin",
    featured: false
  }
];

export const INITIAL_SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Next.js", level: "Proficient" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Material UI", level: "Proficient" },
      { name: "Formik & Zod", level: "Proficient" }
    ]
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "Node.js & Express", level: "Advanced" },
      { name: "PostgreSQL & SQL", level: "Advanced" },
      { name: "Prisma ORM", level: "Proficient" },
      { name: "Redis Caching", level: "Proficient" },
      { name: "Socket.io WebSockets", level: "Proficient" },
      { name: "BullMQ Job Queues", level: "Proficient" },
      { name: "MongoDB", level: "Proficient" }
    ]
  },
  {
    category: "Architecture & Tools",
    skills: [
      { name: "REST API Design", level: "Advanced" },
      { name: "Role-Based Access Control (RBAC)", level: "Advanced" },
      { name: "SDK & API Integrations", level: "Advanced" },
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Docker", level: "Familiar" },
      { name: "GitHub Actions (CI/CD)", level: "Proficient" }
    ]
  },
  {
    category: "Languages & Problem Solving",
    skills: [
      { name: "JavaScript / TypeScript", level: "Advanced" },
      { name: "Java", level: "Proficient" },
      { name: "C++", level: "Proficient" },
      { name: "PHP", level: "Familiar" },
      { name: "Data Structures & Algorithms", level: "Advanced" }
    ]
  }
];

export const INITIAL_EDUCATION: Education[] = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "LDRP Institute of Technology & Research (LDRP-ITR)",
    university: "Kadi Sarva Vishwavidyalaya (KSV University)",
    period: "2023 – 2026",
    grade: "CGPA: 7.9",
    details: [
      "Completed Bachelor's Degree in Computer Engineering.",
      "Specialized in Data Structures, Software Architecture, and Database Systems."
    ]
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Government Polytechnic Gandhinagar",
    university: "Gujarat Technological University (GTU)",
    period: "2020 – 2023",
    grade: "SPI: 9.39 / 10",
    rank: "ACPC Rank: 531 in Gujarat",
    details: [
      "Top academic performer across all 6 semesters.",
      "Secured 531st rank in Gujarat ACPC DtoD admission state-wide."
    ]
  }
];

export const PROJECT_PREVIEWS: Record<
  string,
  { imageSrc: string; hoverSrc: string; caption: string; badge: string }
> = {
  "carpool-app": {
    imageSrc: "/previews/carpool.png",
    hoverSrc: "/previews/hover-carpool.png",
    caption: "Redis + BullMQ",
    badge: "50+ Endpoints",
  },
  "motibhai-amin": {
    imageSrc: "/previews/motibhai.png",
    hoverSrc: "/previews/hover-motibhai.png",
    caption: "dol-gialib.com",
    badge: "7-Role RBAC",
  },
  "custom-api-tooling": {
    imageSrc: "/previews/devtool.png",
    hoverSrc: "/previews/hover-devtool.png",
    caption: "Mock + Notion",
    badge: "DX Proxy",
  },
  "tournament-app": {
    imageSrc: "/previews/tournament.png",
    hoverSrc: "/previews/hover-tournament.png",
    caption: "Live Brackets",
    badge: "Node + Mongo",
  },
  "wordpress-todo-plugin": {
    imageSrc: "/previews/systems.png",
    hoverSrc: "/previews/hover-systems.png",
    caption: "WP AJAX API",
    badge: "Admin Plugin",
  },
};

export const PERSONAL_INFO = INITIAL_PERSONAL_INFO;
export const SKILL_CATEGORIES = INITIAL_SKILL_CATEGORIES;
export const EDUCATION_LIST = INITIAL_EDUCATION;
export const EXPERIENCES = INITIAL_EXPERIENCES;
export const PROJECTS = INITIAL_PROJECTS;
