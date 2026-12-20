import { Icons } from "@/components/common/icons";
import { Reveal } from "@/components/common/reveal";
import { ProjectDetailsDialog } from "@/components/home/project-details-dialog";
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
import { featuredProjects, secondaryProjects } from "@/config/projects";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <section id="projects" tabIndex={-1}>
      <SectionHeading
        index="03"
        title="Projects"
        subtitle="Backend systems, RAG pipelines & APIs"
      />

      {/* Flagship Resume Projects */}
      <div className="space-y-4">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 90}>
            <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-lg sm:text-xl">
                      {project.companyName}
                    </CardTitle>
                    <Badge variant="mono">{project.period}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-8 gap-1.5 text-xs"
                      )}
                    >
                      <Icons.gitHub className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                  {project.websiteLink ? (
                    <a
                      href={project.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" }),
                        "h-8 gap-1.5 text-xs"
                      )}
                    >
                      <Icons.externalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Live</span>
                    </a>
                  ) : null}
                  {project.pagesInfoArr && project.pagesInfoArr.length > 0 ? (
                    <ProjectDetailsDialog
                      project={project}
                      triggerLabel="Screenshots"
                    />
                  ) : null}
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {project.descriptionDetails.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Additional Projects Archive */}
      <div className="mt-6 space-y-3">
        <Reveal>
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Additional Full-Stack Projects
          </h3>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {secondaryProjects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 90}
              className="h-full"
            >
              <Card className="flex h-full flex-col">
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">
                    {project.companyName}
                  </CardTitle>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                    {project.period}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex-1 space-y-3 p-4 pt-1">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {project.shortDescription}
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <Badge key={tech} variant="mono">
                      {tech}
                    </Badge>
                  ))}
                  {project.techStack.length > 5 ? (
                    <Badge variant="outline" className="font-mono text-[11px]">
                      +{project.techStack.length - 5}
                    </Badge>
                  ) : null}
                </div>
              </CardContent>

              <CardFooter className="flex flex-wrap items-center gap-2 border-t px-4 py-3">
                <ProjectDetailsDialog project={project} triggerLabel="Details" />
                <div className="ml-auto flex items-center gap-1">
                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.companyName} GitHub repository`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "h-8 w-8 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Icons.gitHub className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.websiteLink ? (
                    <a
                      href={project.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.companyName} live deployment`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "h-8 w-8 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <Icons.externalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              </CardFooter>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
