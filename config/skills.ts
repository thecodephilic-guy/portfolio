import type { ComponentType } from "react";
import { FaJava } from "react-icons/fa6";
import {
  SiAmazonwebservices,
  SiApachemaven,
  SiCloudflare,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiSpring,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";

export interface SkillItem {
  name: string;
  icon?: ComponentType<{ className?: string }>;
}

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    summary:
      "Core languages for strongly typed backend services and full-stack apps.",
    items: [
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    summary:
      "RESTful API architecture, ORM persistence, dependency injection, and AI integrations.",
    items: [
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Spring AI", icon: SiSpring },
      { name: "Spring MVC", icon: SiSpring },
      { name: "Spring Data JPA", icon: SiSpring },
      { name: "Hibernate", icon: SiHibernate },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs" },
      { name: "Node.js", icon: SiNodedotjs },
    ],
  },
  {
    id: "databases",
    category: "Databases",
    summary:
      "Relational modeling, indexing, full-text search, caching, and vector similarity search.",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
      { name: "pgvector" },
    ],
  },
  {
    id: "tools-deployment",
    category: "Tools & Deployment",
    summary:
      "Containerization, unit/mock testing, reverse proxying, and build pipelines.",
    items: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Maven", icon: SiApachemaven },
      { name: "Docker", icon: SiDocker },
      { name: "JUnit5 / Mockito", icon: SiJunit5 },
      { name: "Postman", icon: SiPostman },
      { name: "Cloudflare", icon: SiCloudflare },
    ],
  },
  {
    id: "additional",
    category: "Additional Technologies",
    summary:
      "Systems programming, modern React/Next.js frontends, async job queues, and cloud infrastructure.",
    items: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React.js", icon: SiReact },
      { name: "HTML", icon: SiHtml5 },
      { name: "LangChain", icon: SiLangchain },
      { name: "BullMQ" },
      { name: "GCP", icon: SiGooglecloud },
      { name: "AWS", icon: SiAmazonwebservices },
    ],
  },
];
