import { Icons } from "@/components/common/icons";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  communityContributions,
  openSourceRoles,
} from "@/config/contributions";
import { cn } from "@/lib/utils";

export function OpenSourceSection() {
  return (
    <section id="open-source" tabIndex={-1}>
      <SectionHeading
        index="02"
        title="Open Source"
        subtitle="Backend & ecosystem contributions"
      />

      <div className="space-y-4">
        {openSourceRoles.map((item, index) => (
          <Reveal key={item.id} delay={index * 80}>
            <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-lg sm:text-xl">
                      {item.role}
                    </CardTitle>
                    {item.issueLabel ? (
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {item.issueLabel}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="text-sm font-medium text-foreground/90">
                    {item.project}{" "}
                    <span className="font-normal text-muted-foreground">
                      — {item.tagline.replace(`${item.project} — `, "")}
                    </span>
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {item.location}
                </span>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60"
                  aria-hidden="true"
                />
                <span>{item.summary}</span>
              </p>

              <div className="flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <Badge key={tech} variant="mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>

            {item.link ? (
              <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-3.5">
                <span className="font-mono text-xs text-muted-foreground">
                  Thread / Pull Request
                </span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-8 max-w-full gap-1.5 font-mono text-xs"
                  )}
                >
                  <Icons.gitBranch
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    {item.link.replace(/^https?:\/\//, "")}
                  </span>
                  <Icons.externalLink
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </a>
              </CardFooter>
            ) : null}
            </Card>
          </Reveal>
        ))}

        {/* Additional Community Pull Requests & Issues */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {communityContributions.map((contrib, index) => (
            <Reveal
              key={contrib.link}
              delay={index * 80}
              className="h-full"
            >
              <a
                href={contrib.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-lg focus-visible:outline-none"
              >
                <Card className="flex h-full flex-col justify-between transition-colors group-hover:border-foreground/30 group-hover:bg-muted/30">
                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <Icons.gitBranch
                          className="h-4 w-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-xs font-semibold text-foreground">
                          {contrib.repo}
                        </span>
                      </div>
                      <Icons.externalLink
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {contrib.repoOwner}
                      {contrib.issueLabel ? ` · ${contrib.issueLabel}` : ""}
                    </p>
                  </CardHeader>
                  <CardContent className="p-4 pt-1">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {contrib.contributionDescription}
                    </p>
                  </CardContent>
                </Card>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
