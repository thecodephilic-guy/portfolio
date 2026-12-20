"use client";

import Image from "next/image";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProjectInterface } from "@/config/projects";

interface ProjectDetailsDialogProps {
  project: ProjectInterface;
  triggerLabel?: string;
}

export function ProjectDetailsDialog({
  project,
  triggerLabel = "Architecture & Preview",
}: ProjectDetailsDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs">
          <span>{triggerLabel}</span>
          <Icons.chevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <DialogTitle className="text-xl">{project.companyName}</DialogTitle>
            <Badge variant="mono">{project.period}</Badge>
          </div>
          <DialogDescription>{project.shortDescription}</DialogDescription>
        </DialogHeader>

        <div className="min-w-0 space-y-5 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="mono">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="space-y-2.5">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Key Implementation Details
            </h4>
            <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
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
          </div>

          {project.pagesInfoArr && project.pagesInfoArr.length > 0 ? (
            <div className="space-y-4">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Screenshots
              </h4>
              {project.pagesInfoArr.map((page, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="text-sm font-medium text-foreground">
                    {page.title}
                  </p>
                  {page.description ? (
                    <p className="text-xs text-muted-foreground">
                      {page.description}
                    </p>
                  ) : null}
                  {page.imgArr.map((img) => (
                    <div
                      key={img}
                      className="overflow-hidden rounded-md border bg-muted"
                    >
                      <Image
                        src={img}
                        alt={`${project.companyName} — ${page.title}`}
                        width={720}
                        height={405}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2 border-t pt-4">
            {project.githubLink ? (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border bg-background px-3 text-xs font-medium hover:bg-accent"
              >
                <Icons.gitHub className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            ) : null}
            {project.websiteLink ? (
              <a
                href={project.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90"
              >
                <Icons.externalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Deployment</span>
              </a>
            ) : null}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
