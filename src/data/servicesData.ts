export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  active: boolean;
}

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: "fullstack-dev",
    title: "Full Stack Web Application Development",
    category: "Web Engineering",
    description: "Architecting custom, production-ready web applications with modern React/Next.js frontends and robust Node.js/PostgreSQL backends.",
    deliverables: [
      "Custom React/Next.js frontend with responsive UI",
      "Secure Node.js / Express REST & WebSocket API",
      "PostgreSQL/MongoDB database schema design & indexing",
      "Role-Based Access Control (RBAC) & JWT auth"
    ],
    active: true
  },
  {
    id: "backend-api",
    title: "Backend API Engineering & Systems",
    category: "Backend Systems",
    description: "Designing high-performance backend microservices, caching strategies, queue processors, and third-party API integrations.",
    deliverables: [
      "TypeScript Node.js API development",
      "Redis caching layer & BullMQ queue workers",
      "Role-Based Access Control (RBAC) & authentication flows",
      "Razorpay / Payment processor webhooks"
    ],
    active: true
  },
  {
    id: "frontend-optimization",
    title: "Frontend Refactoring & Performance Tuning",
    category: "Frontend Performance",
    description: "Transforming slow or complex component structures into optimized, accessible, and responsive React modules.",
    deliverables: [
      "React component memoization & performance audits",
      "Config-driven form builder implementation",
      "Design system component libraries",
      "Core Web Vitals & Lighthouse score boosting"
    ],
    active: true
  }
];
