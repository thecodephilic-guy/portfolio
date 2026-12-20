import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BlogHeader from "@/components/blogs/blog-header";
import MdxContent from "@/components/blogs/mdx-content";
import { Icons } from "@/components/common/icons";
import { buttonVariants } from "@/components/ui/button";
import { allBlogs, getBlogContent, getReadingTime } from "@/config/blogs";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BlogPostProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return allBlogs.map((blog) => ({
    slug: blog.href.replace("/blogs/", ""),
  }));
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = allBlogs.find((b) => b.href === `/blogs/${slug}`);

  if (!blog) {
    return {
      title: "Blog not found",
    };
  }

  return {
    title: `${blog.title} by ${blog.author}`,
    description: blog.snippet,
    keywords: blog.tags,
    alternates: {
      canonical: `${siteConfig.url}/blogs/${slug}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.snippet,
      url: `${siteConfig.url}/blogs/${slug}`,
      type: "article",
      publishedTime: blog.date.toString(),
      authors: [blog.author],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.snippet,
    },
  };
}

export default async function BlogPost({ params }: BlogPostProps) {
  try {
    const { slug } = await params;
    const { content, data } = getBlogContent(slug);
    const readingTime = getReadingTime(content);

    return (
      <article className="animate-fade-in-up mx-auto max-w-3xl">
        <div className="mb-6">
          <Link
            href="/blogs"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2.5 h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <Icons.arrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Blogs</span>
          </Link>
        </div>

        <div className="rounded-lg border bg-card p-5 sm:p-8 lg:p-10">
          <BlogHeader
            title={data.title}
            author={data.author}
            date={data.date}
            readingTime={readingTime}
          />
          <MdxContent source={content} />
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <Link
            href="/blogs"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-1.5"
            )}
          >
            <Icons.chevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Blogs</span>
          </Link>
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "gap-1.5 text-muted-foreground hover:text-foreground"
            )}
          >
            <span>Resume Home</span>
            <Icons.arrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  } catch {
    notFound();
  }
}
