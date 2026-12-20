import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Reveal } from "@/components/common/reveal";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { blogsInterface } from "@/config/blogs";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  blogs: blogsInterface[];
}

export default function BlogCard({ blogs }: BlogCardProps) {
  return (
    <div className="grid grid-cols-1 gap-4">
      {blogs.map((blog, index) => (
        <Reveal key={blog.href} delay={index * 80}>
          <Link
            href={blog.href}
            className="group block rounded-lg focus-visible:outline-none"
          >
          <Card className="transition-colors group-hover:border-foreground/30 group-hover:bg-muted/30">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <CardTitle className="text-lg leading-snug sm:text-xl">
                  {blog.title}
                </CardTitle>
                <div className="flex shrink-0 items-center gap-2">
                  {blog.myFav ? (
                    <Badge variant="outline" className="gap-1 font-mono text-[11px]">
                      <Icons.star
                        className="h-3 w-3 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>Featured</span>
                    </Badge>
                  ) : null}
                  <Icons.externalLink
                    className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3 pb-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {blog.snippet}
              </p>

              {blog.tags && blog.tags.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.map((tag) => (
                    <Badge key={tag} variant="mono">
                      {tag}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </CardContent>

            <CardFooter className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t px-6 py-3.5 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Icons.pen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{blog.author}</span>
              </span>
              <span aria-hidden="true">·</span>
              <time
                dateTime={new Date(blog.date).toISOString().split("T")[0]}
                className="inline-flex items-center gap-1.5"
              >
                <Icons.calender className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{formatDate(blog.date.toString())}</span>
              </time>
              <span aria-hidden="true">·</span>
              <span>{blog.readingTime}</span>
            </CardFooter>
          </Card>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
