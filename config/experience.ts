export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  companyTagline?: string;
  location: string;
  period: string;
  bullets: string[];
  technologies: string[];
  liveUrl?: string;
  companyUrl?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "mma-shoorveer-fight-club",
    position: "Full-Stack Developer Intern",
    company: "MMA Shoorveer Fight Club",
    companyTagline: "Delhi-based MMA organization hosting championships.",
    location: "Delhi, India",
    period: "Apr. 2026 – Sept. 2026",
    liveUrl: "https://shoorveermmachampionship.com",
    bullets: [
      "Built an E2E registration and admin platform for the MMA Championship using Go (Golang), Next.js, and PostgreSQL, successfully handling multi-step application forms of up to 150 professional fighters.",
      "Developed asynchronous email notifications, confirming fighter registration status automatically upon admin verification and reducing manual follow-ups by 90%.",
      "Engineered and deployed the backend on a Linux server behind Caddy as reverse proxy, generating secure, expiring Cloudflare R2 URLs via custom logic to protect sensitive medical reports and ID uploads.",
    ],
    technologies: [
      "Go (Golang)",
      "TypeScript",
      "Node.js",
      "Next.js",
      "PostgreSQL",
      "Cloudflare Pages",
      "Cloudflare R2",
      "Resend",
      "Cloudinary",
      "DigitalOcean",
      "Caddy (Reverse Proxy)",
      "rsync",
      "Linux",
    ],
  },
];
