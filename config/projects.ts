import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  featured: boolean;
  type: ValidExpType;
  companyName: string;
  period: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  companyLogoImg: string;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr?: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "greenlight",
    featured: true,
    companyName: "Greenlight",
    type: "Personal",
    period: "Oct. 2026 – Present",
    category: ["Backend", "Java", "API"],
    shortDescription:
      "Production-grade movie management RESTful API in Java & Spring Boot featuring full-text search across 50,000+ records, async email execution, stateful token auth, rate limiting, and Docker + Cloudflare Tunnel deployment.",
    websiteLink: "https://api-greenlight.sohail.world/v1/healthcheck",
    githubLink: "https://github.com/thecodephilic-guy/greenlight",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
      "Docker",
      "Cloudflare Tunnel",
    ],
    companyLogoImg: "/projects/greenlight/logo.png",
    descriptionDetails: {
      paragraphs: [
        "Greenlight is a production-grade movie management RESTful API engineered in Java with Spring Boot and Spring Data JPA, designed to handle full-text search, pagination, security, and self-hosted Linux deployment without exposing inbound host ports.",
      ],
      bullets: [
        "Developed a robust movie management RESTful API in Java using Spring Boot, implementing efficient full-text search and advanced pagination for 50,000+ movie records.",
        "Offloaded transactional email delivery to asynchronous background tasks using Spring's asynchronous execution to keep client requests non-blocking and reduce response latency by 20%.",
        "Implemented stateful token-based authentication and a global IP-based rate limiter (2 req/sec) to protect API endpoints.",
        "Containerized the application using Docker and deployed it on a self-managed Linux laptop, exposing the API securely to the internet through a Cloudflare Tunnel without opening inbound ports on the host.",
      ],
    },
  },
  {
    id: "doc-assistant",
    featured: true,
    companyName: "Doc Assistant",
    type: "Personal",
    period: "Mar 2026",
    category: ["Full Stack", "RAG", "AI Engineering"],
    shortDescription:
      "Full-stack Retrieval-Augmented Generation (RAG) app enabling conversational Q&A over complex PDFs, backed by BullMQ/Redis async worker queues, pgvector embeddings, and dual-layer rate limiting.",
    websiteLink: "https://docassistant.sohail.world",
    githubLink: "https://github.com/thecodephilic-guy/doc-assistant",
    techStack: [
      "Express.js",
      "RAG",
      "LangChain",
      "BullMQ",
      "Redis",
      "pgvector",
      "PostgreSQL",
    ],
    companyLogoImg: "/projects/doc-assistant/logo.png",
    pagesInfoArr: [
      {
        title: "Secured by Clerk",
        description:
          "Authentication and user management isolating per-user document workspaces and query sessions.",
        imgArr: ["/projects/doc-assistant/home.png"],
      },
      {
        title: "Interactive PDF Chat",
        description:
          "Natural language conversational interface allowing users to query and extract insights from complex PDF documents.",
        imgArr: ["/projects/doc-assistant/chat.png"],
      },
      {
        title: "Real-Time Ingestion States",
        description:
          "Skeleton loading and database-backed job state tracking (Pending → Processing → Success/Failed) while workers chunk and embed documents.",
        imgArr: ["/projects/doc-assistant/skeleton.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Doc Assistant is a full-stack Retrieval-Augmented Generation (RAG) application built with Express.js, Next.js, LangChain, BullMQ, Redis, and PostgreSQL (pgvector) so users can chat naturally with complex PDF documents and extract insights.",
      ],
      bullets: [
        "Built a full-stack Retrieval-Augmented Generation (RAG) app allowing users to chat naturally with complex PDF documents and extract insights.",
        "Optimized an async worker queue using BullMQ and Redis to offload heavy vector storage tasks, tied to a database state machine (Pending → Processing → Success/Failed) for real-time UI updates.",
        "Engineered dual-layer rate limiting: 50 req/min for standard API traffic and a strict 5 req/min limit on Multer routes to prevent memory crashes from bulk uploads.",
      ],
    },
  },
  {
    id: "ai-career-counselor",
    featured: false,
    companyName: "AI Career Counselor",
    type: "Personal",
    period: "Sept. 2025",
    category: ["AI Engineering", "Full Stack", "Web Dev"],
    shortDescription:
      "Full-stack AI counseling platform using Google Gemini, tRPC, Zod, Drizzle ORM, and PostgreSQL with persistent context-aware sessions.",
    websiteLink: "https://ai-career-counselor-liard.vercel.app",
    githubLink: "https://github.com/thecodephilic-guy/ai-career-counselor",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "tRPC",
      "Drizzle ORM",
      "PostgreSQL",
      "Google GenAI SDK",
      "Zod",
    ],
    companyLogoImg: "/projects/ai-career-counselor/logo.png",
    pagesInfoArr: [
      {
        title: "Streaming Chat Interface",
        description:
          "Live streamed AI responses with typing indicators reducing perceived latency.",
        imgArr: ["/projects/ai-career-counselor/chat.png"],
      },
      {
        title: "Session Reset",
        description:
          "One-action conversation reset for fresh counseling contexts.",
        imgArr: ["/projects/ai-career-counselor/delete-chats.png"],
      },
      {
        title: "Adaptive Dark Mode",
        description: "High-contrast dark theme optimized for extended reading.",
        imgArr: ["/projects/ai-career-counselor/dark.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "An end-to-end typed AI counseling platform powered by the Google GenAI SDK, tRPC, Zod, and PostgreSQL via Drizzle ORM for persistent multi-turn career conversations.",
      ],
      bullets: [
        "Engineered a streaming chat interface with live typing indicators, reducing perceived latency by 40%.",
        "Connected Google Gemini API through end-to-end typed tRPC procedures and Zod schemas.",
        "Built persistent PostgreSQL session storage with Drizzle ORM for reliable chat history retrieval.",
      ],
    },
  },
  {
    id: "chatterbox",
    featured: false,
    companyName: "ChatterBox",
    type: "Personal",
    period: "May 2025",
    category: ["Full Stack", "Real-time Systems", "Backend"],
    shortDescription:
      "Real-time messaging application supporting 1,000+ concurrent users via Socket.IO, Express.js, JWT auth, and PostgreSQL synchronization.",
    websiteLink: "https://chatterbox-neon-one.vercel.app/",
    githubLink: "https://github.com/thecodephilic-guy/chatterbox-server",
    techStack: [
      "Express.js",
      "Next.js",
      "Socket.IO",
      "PostgreSQL",
      "Drizzle ORM",
      "bcryptjs",
      "Zustand",
    ],
    companyLogoImg: "/projects/chatterbox/logo.png",
    pagesInfoArr: [
      {
        title: "Messaging UI",
        description: "Clean messaging interface with real-time status updates.",
        imgArr: ["/projects/chatterbox/chats.png"],
      },
      {
        title: "Authentication System",
        description:
          "JWT and bcryptjs authentication protecting routes and user sessions.",
        imgArr: ["/projects/chatterbox/login.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "ChatterBox is a real-time messaging platform built around Socket.IO, Express.js, PostgreSQL, and Drizzle ORM to support low-latency communication and presence updates.",
      ],
      bullets: [
        "Built a real-time messaging app supporting 1,000+ concurrent users using Socket.IO.",
        "Integrated PostgreSQL and Drizzle ORM for reliable real-time data synchronization.",
        "Implemented secure user authentication with JWT and bcrypt for password hashing.",
        "Added user search, online status indicators, and real-time typing notifications.",
      ],
    },
  },
];

export const featuredProjects = Projects.filter((project) => project.featured);
export const secondaryProjects = Projects.filter((project) => !project.featured);
