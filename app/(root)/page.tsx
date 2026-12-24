import type { Metadata } from "next";

import { ContactSection } from "@/components/home/contact-section";
import { EducationSection } from "@/components/home/education-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { LeetCodeSection } from "@/components/home/leetcode-section";
import { OpenSourceSection } from "@/components/home/open-source-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { ResumeHero } from "@/components/home/resume-hero";
import { SkillsSection } from "@/components/home/skills-section";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: pagesConfig.home.metadata.title,
  description: pagesConfig.home.metadata.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function IndexPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.authorName,
    alternateName: "Mohd Sohail Ansari",
    url: siteConfig.url,
    image: siteConfig.ogImage,
    email: `mailto:${siteConfig.email}`,
    jobTitle: siteConfig.role,
    description: siteConfig.summary,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Mahatma Jyotiba Phule Rohilkhand University",
    },
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "Redis",
      "pgvector",
      "Docker",
      "Next.js",
      "TypeScript",
      "Express.js",
      "BullMQ",
      "LangChain",
      "Linux",
      "Cloudflare",
    ],
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.leetcode,
      siteConfig.links.twitter,
    ],
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    mainEntity: {
      "@id": `${siteConfig.url}/#person`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />

      <div className="space-y-14 sm:space-y-16">
        <ResumeHero />
        <LeetCodeSection />
        <ExperienceSection />
        <OpenSourceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </div>
    </>
  );
}
