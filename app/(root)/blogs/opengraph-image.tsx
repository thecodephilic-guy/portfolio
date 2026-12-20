import { allBlogs } from "@/config/blogs";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { OG_SIZE, renderOgCard } from "@/lib/og-image";

export const alt = `${pagesConfig.blogs.title} | ${siteConfig.authorName}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({
    badgeText: `/blogs · ${allBlogs.length} articles`,
    title: pagesConfig.blogs.title,
    description: pagesConfig.blogs.description,
    tags: ["Backend Systems", "React Internals", "AI Engineering", "Next.js"],
    footerLeft: `${siteConfig.authorName} · ${siteConfig.role}`,
    footerRight: `${siteConfig.websiteLabel}/blogs`,
  });
}
