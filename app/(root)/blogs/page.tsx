import type { Metadata } from "next";
import Link from "next/link";

import BlogCard from "@/components/blogs/blog-card";
import { Icons } from "@/components/common/icons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { allBlogs } from "@/config/blogs";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: pagesConfig.blogs.metadata.title,
  description: pagesConfig.blogs.metadata.description,
  alternates: {
    canonical: `${siteConfig.url}/blogs`,
  },
};

export default function BlogPage() {
  return (
    <div className="space-y-8">
      <div className="animate-fade-in-up space-y-4">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-ml-2.5 h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          )}
        >
          <Icons.arrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Resume</span>
        </Link>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono text-xs">
              /blogs
            </Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {allBlogs.length} {allBlogs.length === 1 ? "article" : "articles"}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {pagesConfig.blogs.title}
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {pagesConfig.blogs.description}
          </p>
        </div>

        <Separator />
      </div>

      <BlogCard blogs={allBlogs} />
    </div>
  );
}
