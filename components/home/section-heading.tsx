import { Reveal } from "@/components/common/reveal";
import { Separator } from "@/components/ui/separator";

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  delay?: number;
}

export function SectionHeading({
  index,
  title,
  subtitle,
  delay = 0,
}: SectionHeadingProps) {
  return (
    <Reveal delay={delay} className="mb-6 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            {index}
          </span>
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h2>
        </div>
        {subtitle ? (
          <p className="font-mono text-xs text-muted-foreground">{subtitle}</p>
        ) : null}
      </div>
      <Separator />
    </Reveal>
  );
}
