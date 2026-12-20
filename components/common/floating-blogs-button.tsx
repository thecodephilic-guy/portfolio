"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icons } from "@/components/common/icons";
import { cn } from "@/lib/utils";

interface FloatingBlogsButtonProps {
  blogCount: number;
}

export function FloatingBlogsButton({ blogCount }: FloatingBlogsButtonProps) {
  const pathname = usePathname();

  // Never obscure the reading experience on blog pages (header and inline back links handle navigation there)
  if (pathname.startsWith("/blogs")) {
    return null;
  }

  const label = `Read blogs (${blogCount} articles)`;

  return (
    <div className="no-print">
      {/* Compact bottom-right pill for mobile & tablet */}
      <Link
        href="/blogs"
        aria-label={label}
        className={cn(
          "fixed bottom-4 right-4 z-40 inline-flex h-9 items-center gap-1.5 rounded-full border bg-card/95 px-3 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur-sm transition-colors hover:border-foreground/30 hover:bg-accent lg:hidden"
        )}
      >
        <Icons.bookOpen className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
        <span>Blogs</span>
      </Link>

      {/* Slim right-edge tab on desktop (sits cleanly in outer margin) */}
      <Link
        href="/blogs"
        aria-label={label}
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2 rounded-l-md border border-r-0 bg-card/95 px-2 py-3 font-mono text-[11px] font-medium tracking-wide text-muted-foreground shadow-sm backdrop-blur-sm transition-all hover:border-foreground/30 hover:bg-accent hover:pr-2.5 hover:text-foreground lg:inline-flex [writing-mode:vertical-rl]"
      >
        <Icons.bookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>READ BLOGS</span>
      </Link>
    </div>
  );
}
