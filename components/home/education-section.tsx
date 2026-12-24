import { Icons } from "@/components/common/icons";
import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { educationList } from "@/config/education";

export function EducationSection() {
  return (
    <section id="education" tabIndex={-1}>
      <SectionHeading
        index="06"
        title="Education"
        subtitle="Academic background"
      />

      <div className="space-y-3">
        {educationList.map((edu, index) => (
          <Reveal key={edu.id} delay={index * 80}>
            <Card>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 shrink-0 rounded-md border bg-muted p-2 text-muted-foreground">
                  <Icons.graduation className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.degree}</p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 pl-11 sm:flex-col sm:items-end sm:pl-0">
                <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
                  {edu.period}
                </span>
                <Badge variant="outline" className="whitespace-nowrap font-mono text-xs">
                  {edu.score}
                </Badge>
              </div>
            </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
