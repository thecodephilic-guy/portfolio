import { Icons } from "@/components/common/icons";
import { Reveal } from "@/components/common/reveal";
import { LeetCodeHeatmap } from "@/components/home/leetcode-heatmap";
import { SectionHeading } from "@/components/home/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { getLeetCodeStats, type DifficultyKey } from "@/lib/leetcode";
import { cn } from "@/lib/utils";

const DIFFICULTY_STYLES: Record<
  DifficultyKey,
  { labelClass: string; barClass: string }
> = {
  Easy: {
    labelClass: "text-emerald-600 dark:text-emerald-400",
    barClass: "bg-emerald-500",
  },
  Medium: {
    labelClass: "text-amber-600 dark:text-amber-400",
    barClass: "bg-amber-500",
  },
  Hard: {
    labelClass: "text-rose-600 dark:text-rose-400",
    barClass: "bg-rose-500",
  },
};

export async function LeetCodeSection() {
  const stats = await getLeetCodeStats(siteConfig.leetcodeUsername);

  return (
    <section id="leetcode" tabIndex={-1}>
      <SectionHeading
        index="01"
        title="Problem Solving"
        subtitle={`LeetCode · @${stats.username}`}
        delay={180}
      />

      <Reveal delay={240}>
        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-lg sm:text-xl">
                    LeetCode Activity
                  </CardTitle>
                  <Badge variant="outline" className="gap-1.5 font-mono text-[11px]">
                    <Icons.leetcode className="h-3 w-3" aria-hidden="true" />
                    <span>@{stats.username}</span>
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  Consistent data structures &amp; algorithms practice across{" "}
                  {stats.totalActiveDays} active days in the past year.
                </p>
              </div>

              <a
                href={stats.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "h-8 w-fit shrink-0 gap-1.5 font-mono text-xs"
                )}
              >
                <Icons.leetcode className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Profile</span>
                <Icons.externalLink
                  className="h-3.5 w-3.5 text-muted-foreground"
                  aria-hidden="true"
                />
              </a>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* Key Metric Tiles */}
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="col-span-2 rounded-md border bg-muted/30 p-3 sm:col-span-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Solved
                </dt>
                <dd className="mt-1 flex items-baseline gap-1 font-mono">
                  <span className="text-xl font-semibold text-foreground sm:text-2xl">
                    {stats.totalSolved}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    / {stats.totalQuestions.toLocaleString("en-US")}
                  </span>
                </dd>
              </div>

              <div className="rounded-md border bg-muted/30 p-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Max Streak
                </dt>
                <dd className="mt-1 flex items-baseline gap-1 font-mono">
                  <span className="text-xl font-semibold text-foreground sm:text-2xl">
                    {stats.streak}
                  </span>
                  <span className="text-xs text-muted-foreground">days</span>
                </dd>
              </div>

              <div className="rounded-md border bg-muted/30 p-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Active Days
                </dt>
                <dd className="mt-1 flex items-baseline gap-1 font-mono">
                  <span className="text-xl font-semibold text-foreground sm:text-2xl">
                    {stats.totalActiveDays}
                  </span>
                  <span className="text-xs text-muted-foreground">days</span>
                </dd>
              </div>
            </dl>

            {/* Difficulty Breakdown Bars */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {stats.difficulties.map((item) => {
                const pct =
                  item.total > 0
                    ? Math.min(100, Math.round((item.solved / item.total) * 100))
                    : 0;
                const styles = DIFFICULTY_STYLES[item.difficulty];

                return (
                  <div
                    key={item.difficulty}
                    className="space-y-1.5 rounded-md border bg-card p-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className={cn("font-medium", styles.labelClass)}>
                        {item.difficulty}
                      </span>
                      <span className="font-mono text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          {item.solved}
                        </span>{" "}
                        / {item.total.toLocaleString("en-US")}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`${item.difficulty} problems solved`}
                      aria-valuenow={item.solved}
                      aria-valuemin={0}
                      aria-valuemax={item.total}
                      className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                    >
                      <div
                        className={cn("h-full rounded-full", styles.barClass)}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Month-Separated Submission Heatmap */}
            <LeetCodeHeatmap
              months={stats.months}
              yearSubmissions={stats.yearSubmissions}
            />
          </CardContent>
        </Card>
      </Reveal>
    </section>
  );
}
