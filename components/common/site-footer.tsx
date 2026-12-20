import Link from "next/link";
import * as React from "react";

import { Reveal } from "@/components/common/reveal";
import { SignatureMark } from "@/components/common/signature-mark";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/config/socials";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn("border-t bg-background", className)}>
      <Reveal className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 pb-24 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-10 lg:px-8">
        <div className="space-y-1.5">
          <Link
            href="/"
            aria-label={`${siteConfig.authorName} — Back to top`}
            className="inline-block w-fit transition-opacity hover:opacity-80"
          >
            <SignatureMark className="h-6 w-auto sm:h-7" />
          </Link>
          <p className="font-mono text-xs text-muted-foreground">
            {siteConfig.role} · {siteConfig.websiteLabel}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <Link
            href="/blogs"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-9 px-3 font-mono text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            /blogs
          </Link>
          {SocialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.link}
                target={item.link.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  item.link.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={`${item.name} (${item.username})`}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "h-9 w-9 text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </Reveal>
    </footer>
  );
}
