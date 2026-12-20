import { siteConfig } from "@/config/site";
import { OG_SIZE, renderOgCard } from "@/lib/og-image";

export const alt = siteConfig.name;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({
    badgeText: siteConfig.role,
    title: siteConfig.authorName,
    subtitle: "Java · Spring Boot · PostgreSQL · Docker",
    description:
      "Building REST APIs, async worker pipelines, and full-stack applications with Java, Spring Boot, PostgreSQL, Docker, and Next.js.",
    tags: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Redis",
      "Next.js",
      "TypeScript",
    ],
    footerLeft: "Experience · Open Source · Projects · Skills",
    footerRight: siteConfig.websiteLabel,
  });
}
