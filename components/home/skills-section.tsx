import { Reveal } from "@/components/common/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { skillGroups } from "@/config/skills";

export function SkillsSection() {
  return (
    <section id="skills" tabIndex={-1}>
      <SectionHeading
        index="05"
        title="Technical Skills"
        subtitle="Core stack & infrastructure"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <Reveal
            key={group.id}
            delay={idx * 70}
            className={
              idx === skillGroups.length - 1 ? "sm:col-span-2" : undefined
            }
          >
            <Card className="h-full">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-base">{group.category}</CardTitle>
              <CardDescription className="text-xs">
                {group.summary}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5 pt-1">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  if (Icon) {
                    return (
                      <li
                        key={skill.name}
                        className="inline-flex min-h-[30px] items-center gap-2 rounded-md border bg-secondary/70 px-2.5 py-1 font-mono text-xs text-foreground transition-colors hover:bg-secondary"
                      >
                        <Icon
                          className="h-3.5 w-3.5 shrink-0 text-foreground/85"
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={skill.name}
                      className="inline-flex min-h-[30px] items-center rounded-full border bg-muted/60 px-3 py-1 font-mono text-xs text-foreground/90 transition-colors hover:bg-muted"
                    >
                      <span>{skill.name}</span>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
