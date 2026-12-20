import { MetadataRoute } from "next";
import { allBlogs } from "@/config/blogs";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = allBlogs.map((blog) => ({
    url: `${baseUrl}${blog.href}`,
    lastModified: new Date(blog.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...routes, ...blogRoutes];
}
