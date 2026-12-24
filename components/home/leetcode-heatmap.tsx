"use client";

import * as React from "react";

import type { CalendarMonth, SubmissionDay } from "@/lib/leetcode";
import { cn } from "@/lib/utils";

interface LeetCodeHeatmapProps {
  months: CalendarMonth[];
  yearSubmissions: number;
}

interface TooltipCoords {
  x: number;
  y: number;
}

const LEVEL_CLASSES: Record<SubmissionDay["level"], string> = {
  0: "bg-muted/70 border-border/50",
  1: "bg-emerald-500/30 border-emerald-500/30 dark:bg-emerald-500/25 dark:border-emerald-500/30",
  2: "bg-emerald-500/55 border-emerald-500/40 dark:bg-emerald-500/50 dark:border-emerald-500/45",
  3: "bg-emerald-500/80 border-emerald-600/40 dark:bg-emerald-500/75 dark:border-emerald-400/50",
  4: "bg-emerald-600 border-emerald-700/50 dark:bg-emerald-400 dark:border-emerald-300/60",
};

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

function formatUtcDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export function LeetCodeHeatmap({
  months,
  yearSubmissions,
}: LeetCodeHeatmapProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const cellRefs = React.useRef<Map<string, HTMLButtonElement>>(new Map());
  const userScrolledRef = React.useRef(false);

  // Flatten valid days in chronological order for roving-tabIndex arrow navigation.
  const orderedDays = React.useMemo(() => {
    const list: { day: SubmissionDay; key: string }[] = [];
    months.forEach((month) => {
      month.weeks.forEach((week) => {
        week.forEach((day) => {
          if (day) list.push({ day, key: day.date });
        });
      });
    });
    return list;
  }, [months]);

  const latestActive = React.useMemo(() => {
    for (let i = orderedDays.length - 1; i >= 0; i--) {
      if (orderedDays[i].day.count > 0) return orderedDays[i].day;
    }
    return orderedDays[orderedDays.length - 1]?.day ?? null;
  }, [orderedDays]);

  const [selectedDay, setSelectedDay] = React.useState<SubmissionDay | null>(
    latestActive
  );
  const [tooltipPos, setTooltipPos] = React.useState<TooltipCoords | null>(null);
  const [tooltipVisible, setTooltipVisible] = React.useState(false);

  // On mobile / narrow viewports, keep scrolled to the latest weeks until the user manually scrolls.
  useIsomorphicLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const scrollToLatest = () => {
      if (userScrolledRef.current) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0) {
        el.scrollLeft = maxScroll;
      }
    };

    scrollToLatest();
    const rafId = window.requestAnimationFrame(scrollToLatest);
    const timerId = window.setTimeout(scrollToLatest, 120);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(scrollToLatest);
      observer.observe(el);
      if (el.firstElementChild) {
        observer.observe(el.firstElementChild);
      }
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      observer?.disconnect();
    };
  }, [months]);

  const updateTooltipForCell = React.useCallback(
    (cell: HTMLButtonElement | null, day: SubmissionDay) => {
      setSelectedDay(day);
      if (!cell || !wrapperRef.current) return;

      const wrapRect = wrapperRef.current.getBoundingClientRect();
      const cellRect = cell.getBoundingClientRect();
      const halfTooltip = (tooltipRef.current?.offsetWidth ?? 190) / 2 + 4;
      const rawX = cellRect.left - wrapRect.left + cellRect.width / 2;
      const clampedX = Math.max(
        halfTooltip,
        Math.min(wrapRect.width - halfTooltip, rawX)
      );
      const topY = cellRect.top - wrapRect.top;

      setTooltipPos({ x: clampedX, y: topY });
      setTooltipVisible(true);
    },
    []
  );

  const hideFloatingTooltip = React.useCallback(() => {
    setTooltipVisible(false);
  }, []);

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    monthIdx: number,
    weekIdx: number,
    dayIdx: number
  ) => {
    if (e.key === "Escape") {
      hideFloatingTooltip();
      return;
    }

    let nextDay: SubmissionDay | null = null;

    if (e.key === "ArrowDown") {
      nextDay = months[monthIdx]?.weeks[weekIdx]?.[dayIdx + 1] ?? null;
    } else if (e.key === "ArrowUp") {
      nextDay = months[monthIdx]?.weeks[weekIdx]?.[dayIdx - 1] ?? null;
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const currentPos = orderedDays.findIndex(
        (item) =>
          item.day.date === months[monthIdx]?.weeks[weekIdx]?.[dayIdx]?.date
      );
      if (currentPos !== -1) {
        const delta = e.key === "ArrowRight" ? 7 : -7;
        const target =
          orderedDays[currentPos + delta] ??
          orderedDays[currentPos + (e.key === "ArrowRight" ? 1 : -1)];
        nextDay = target?.day ?? null;
      }
    } else {
      return;
    }

    e.preventDefault();
    if (!nextDay) return;

    const targetBtn = cellRefs.current.get(nextDay.date) ?? null;
    updateTooltipForCell(targetBtn, nextDay);
    targetBtn?.focus();
  };

  return (
    <div ref={wrapperRef} className="relative space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-mono">
          {yearSubmissions.toLocaleString("en-US")} submissions in{" "}
          {months[months.length - 1]?.key.slice(0, 4) ?? "past year"}
        </span>

        <div className="flex items-center gap-1.5 font-mono text-[11px]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              aria-hidden="true"
              className={cn(
                "h-2.5 w-2.5 rounded-[2px] border",
                LEVEL_CLASSES[lvl]
              )}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Smoothly animated floating tooltip gliding between hovered/focused cells */}
      <div
        ref={tooltipRef}
        role="status"
        aria-live="polite"
        style={
          tooltipPos
            ? {
                transform: `translate3d(${tooltipPos.x}px, ${tooltipPos.y - 10}px, 0) translate(-50%, -100%) scale(${tooltipVisible ? 1 : 0.94})`,
              }
            : {
                transform: "translate3d(0, 0, 0) scale(0.94)",
              }
        }
        className={cn(
          "pointer-events-none absolute left-0 top-0 z-20 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1 font-mono text-[11px] text-popover-foreground shadow-md transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
          tooltipVisible && tooltipPos ? "opacity-100" : "opacity-0"
        )}
      >
        {selectedDay ? (
          <>
            <span className="font-semibold text-foreground">
              {selectedDay.count}{" "}
              {selectedDay.count === 1 ? "submission" : "submissions"}
            </span>{" "}
            <span className="text-muted-foreground">
              · {formatUtcDate(selectedDay.date)}
            </span>
          </>
        ) : null}
      </div>

      {/* Month-separated heatmap: horizontally scrollable on phones/tablets, full-width on lg+ */}
      <div
        ref={scrollRef}
        role="region"
        tabIndex={0}
        aria-label="LeetCode submission activity graph grouped by month"
        onPointerLeave={hideFloatingTooltip}
        onTouchStart={() => {
          userScrolledRef.current = true;
        }}
        onWheel={() => {
          userScrolledRef.current = true;
        }}
        onPointerDown={() => {
          userScrolledRef.current = true;
        }}
        onScroll={hideFloatingTooltip}
        className="w-full overflow-x-auto pb-2 lg:overflow-visible lg:pb-0"
      >
        <div className="inline-flex min-w-max items-stretch gap-2 lg:flex lg:w-full lg:min-w-0">
          {/* Weekday axis labels (sticky on horizontal scroll for mobile) */}
          <div
            aria-hidden="true"
            className="sticky left-0 z-10 grid w-7 shrink-0 grid-rows-7 gap-[2px] bg-card pb-[16px] pr-1 text-right font-mono text-[10px] leading-none text-muted-foreground lg:static lg:w-6 lg:bg-transparent lg:pr-0"
          >
            {DAY_LABELS.map((label, idx) => (
              <span
                key={idx}
                className="flex h-[10px] items-center justify-end lg:h-auto"
              >
                {label}
              </span>
            ))}
          </div>

          {/* 12 month blocks with horizontal gaps between each month */}
          <div className="flex items-start gap-2.5 lg:w-full lg:gap-1.5">
            {months.map((month, monthIdx) => (
              <div
                key={month.key}
                style={{ flex: `${month.weeks.length} 1 0%` }}
                className="flex shrink-0 flex-col gap-1.5 lg:min-w-0 lg:shrink"
              >
                <div
                  className="leetcode-month-grid"
                  style={
                    {
                      "--month-cols": month.weeks.length,
                    } as React.CSSProperties
                  }
                >
                  {month.weeks.map((week, weekIdx) => (
                    <div
                      key={`${month.key}-w${weekIdx}`}
                      className="grid grid-rows-7 gap-[2px]"
                    >
                      {week.map((day, dayIdx) => {
                        if (!day) {
                          return (
                            <span
                              key={`${month.key}-${weekIdx}-${dayIdx}-empty`}
                              aria-hidden="true"
                              className="h-[10px] w-[10px] lg:aspect-square lg:h-auto lg:w-full"
                            />
                          );
                        }

                        const isSelected = selectedDay?.date === day.date;
                        const submissionWord =
                          day.count === 1 ? "submission" : "submissions";

                        return (
                          <button
                            key={day.date}
                            ref={(node) => {
                              if (node) cellRefs.current.set(day.date, node);
                              else cellRefs.current.delete(day.date);
                            }}
                            type="button"
                            tabIndex={isSelected ? 0 : -1}
                            aria-label={`${formatUtcDate(day.date)}: ${day.count} ${submissionWord}`}
                            onPointerEnter={(e) =>
                              updateTooltipForCell(e.currentTarget, day)
                            }
                            onFocus={(e) =>
                              updateTooltipForCell(e.currentTarget, day)
                            }
                            onClick={(e) =>
                              updateTooltipForCell(e.currentTarget, day)
                            }
                            onBlur={(e) => {
                              if (
                                !wrapperRef.current?.contains(
                                  e.relatedTarget as Node | null
                                )
                              ) {
                                hideFloatingTooltip();
                              }
                            }}
                            onKeyDown={(e) =>
                              handleCellKeyDown(e, monthIdx, weekIdx, dayIdx)
                            }
                            className={cn(
                              "h-[10px] w-[10px] rounded-[2px] border transition-transform duration-150 ease-out hover:z-10 hover:scale-125 focus-visible:z-10 focus-visible:scale-125 lg:aspect-square lg:h-auto lg:w-full",
                              LEVEL_CLASSES[day.level],
                              isSelected &&
                                "scale-110 ring-1 ring-foreground/80 ring-offset-1 ring-offset-background"
                            )}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

                <span className="text-center font-mono text-[10px] leading-none text-muted-foreground">
                  {month.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Persistent bottom summary bar (great for mobile touch + screen readers) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 font-mono text-[11px] text-muted-foreground">
        <span className="transition-opacity duration-150">
          {selectedDay ? (
            <>
              <span className="font-medium text-foreground">
                {selectedDay.count}{" "}
                {selectedDay.count === 1 ? "submission" : "submissions"}
              </span>{" "}
              on {formatUtcDate(selectedDay.date)}
            </>
          ) : (
            "Hover or tap a day to inspect submissions"
          )}
        </span>
        <span className="hidden sm:inline">
          Use arrow keys or hover squares to inspect
        </span>
      </div>
    </div>
  );
}
