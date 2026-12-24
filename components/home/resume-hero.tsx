import { Icons } from "@/components/common/icons";
import { CopyEmailButton } from "@/components/home/resume-actions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function ResumeHero() {
  const resumeLink = process.env.NEXT_PUBLIC_RESUME_LINK;

  return (
    <section id="summary" tabIndex={-1} className="space-y-6 pb-4">
      <div className="space-y-3">
        <div
          className="animate-fade-in-up flex flex-wrap items-center gap-2"
          style={{ "--reveal-delay": "0ms" } as React.CSSProperties}
        >
          <Badge variant="outline" className="gap-1.5 font-mono text-xs">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            {siteConfig.role}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">
            Java · Spring Boot · PostgreSQL · Docker
          </span>
        </div>

        <h1
          className="animate-fade-in-up text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          style={{ "--reveal-delay": "70ms" } as React.CSSProperties}
        >
          {siteConfig.authorName}
        </h1>

        <p
          className="animate-fade-in-up max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
          style={{ "--reveal-delay": "140ms" } as React.CSSProperties}
        >
          {siteConfig.summary}
        </p>
      </div>

      {/* Contact & Action Strip */}
      <div
        className="animate-fade-in-up flex flex-wrap items-center gap-2"
        style={{ "--reveal-delay": "210ms" } as React.CSSProperties}
      >
        <a
          href="#contact"
          className={cn(
            buttonVariants({ variant: "default", size: "sm" }),
            "h-9 gap-1.5 text-xs sm:text-sm"
          )}
        >
          <Icons.mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Contact Me</span>
        </a>

        {resumeLink ? (
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 gap-1.5 text-xs sm:text-sm"
            )}
          >
            <Icons.post className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        ) : null}

        <CopyEmailButton email={siteConfig.email} />

        <div className="flex items-center gap-1 sm:ml-auto">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <Icons.gitHub className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <Icons.linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={siteConfig.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <Icons.leetcode className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LeetCode</span>
          </a>
          <a
            href={siteConfig.links.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X profile"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-8 gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <Icons.twitter className="h-3.5 w-3.5" aria-hidden="true" />
            <span>X</span>
          </a>
        </div>
      </div>
    </section>
  );
}
