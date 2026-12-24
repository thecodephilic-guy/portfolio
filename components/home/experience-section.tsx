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
import { experiences } from "@/config/experience";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  return (
    <section id="experience" tabIndex={-1}>
      <SectionHeading
        index="02"
        title="Experience"
        subtitle="Production systems & deployment"
      />

      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <Reveal key={exp.id} delay={index * 80}>
            <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg sm:text-xl">
                    {exp.position}
                  </CardTitle>
                  <p className="text-sm font-medium text-foreground/90">
                    {exp.company}
                    {exp.companyTagline ? (
                      <span className="font-normal text-muted-foreground">
                        {" "}
                        — {exp.companyTagline}
                      </span>
                    ) : null}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                  <span className="whitespace-nowrap font-mono text-xs font-medium text-foreground">
                    {exp.period}
                  </span>
                  <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                    {exp.location}
                  </span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.technologies.map((tech) => (
                  <Badge key={tech} variant="mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>

            {exp.liveUrl ? (
              <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t px-6 py-3.5">
                <span className="font-mono text-xs text-muted-foreground">
                  Production platform
                </span>
                <a
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-8 max-w-full gap-1.5 font-mono text-xs"
                  )}
                >
                  <Icons.globe
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    {exp.liveUrl.replace(/^https?:\/\//, "")}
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
      </div>
    </section>
  );
}
