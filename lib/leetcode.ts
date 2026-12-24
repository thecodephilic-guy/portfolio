export type DifficultyKey = "Easy" | "Medium" | "Hard";

export interface DifficultyStat {
  difficulty: DifficultyKey;
  solved: number;
  total: number;
}

export interface SubmissionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface CalendarMonth {
  key: string;
  label: string;
  weeks: (SubmissionDay | null)[][];
}

export interface LeetCodeStats {
  username: string;
  profileUrl: string;
  totalSolved: number;
  totalQuestions: number;
  streak: number;
  totalActiveDays: number;
  yearSubmissions: number;
  difficulties: DifficultyStat[];
  months: CalendarMonth[];
  isLive: boolean;
}

interface GraphQLResponse {
  data?: {
    allQuestionsCount?: Array<{ difficulty: string; count: number }>;
    matchedUser?: {
      username: string;
      submitStats?: {
        acSubmissionNum?: Array<{
          difficulty: string;
          count: number;
          submissions: number;
        }>;
      };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      };
    } | null;
  };
}

const LEETCODE_QUERY = `query getLeetCodeProfile($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    username
    submitStats: submitStatsGlobal {
      acSubmissionNum { difficulty count submissions }
    }
    userCalendar {
      streak
      totalActiveDays
      submissionCalendar
    }
  }
}`;

const REVALIDATE_SECONDS = 3600;
const DAY_MS = 86_400_000;
const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Verified snapshot (2026-12-25) used only if LeetCode API is unreachable during offline builds or outages.
const FALLBACK_DATA: NonNullable<GraphQLResponse["data"]> = {
  allQuestionsCount: [
    { difficulty: "All", count: 4152 },
    { difficulty: "Easy", count: 982 },
    { difficulty: "Medium", count: 2166 },
    { difficulty: "Hard", count: 1004 },
  ],
  matchedUser: {
    username: "thecodephilic_guy",
    submitStats: {
      acSubmissionNum: [
        { difficulty: "All", count: 407, submissions: 823 },
        { difficulty: "Easy", count: 224, submissions: 495 },
        { difficulty: "Medium", count: 162, submissions: 299 },
        { difficulty: "Hard", count: 21, submissions: 29 },
      ],
    },
    userCalendar: {
      streak: 160,
      totalActiveDays: 208,
      submissionCalendar:
        '{"1769558400":2,"1769904000":5,"1770076800":2,"1770163200":1,"1770422400":4,"1770508800":3,"1770595200":1,"1770681600":1,"1771113600":2,"1771632000":2,"1771718400":5,"1771891200":6,"1772064000":4,"1772150400":1,"1772236800":5,"1772323200":2,"1772409600":1,"1772496000":5,"1772582400":8,"1772668800":4,"1772755200":5,"1772841600":2,"1772928000":5,"1773014400":6,"1773100800":2,"1773187200":4,"1773273600":4,"1773360000":2,"1773446400":2,"1773532800":3,"1773619200":2,"1773705600":3,"1773792000":3,"1773878400":2,"1773964800":6,"1774051200":1,"1774137600":1,"1774224000":1,"1774310400":1,"1774396800":1,"1774483200":1,"1774569600":1,"1774656000":1,"1774742400":1,"1774915200":1,"1777766400":2,"1779148800":2,"1784160000":2,"1784332800":4,"1784419200":4,"1784505600":1,"1784592000":1,"1784678400":2,"1784764800":2,"1784851200":1,"1784937600":1,"1785024000":2,"1785110400":5,"1785196800":2,"1785283200":2,"1785369600":1,"1785456000":3,"1785542400":1,"1785628800":1,"1785715200":1,"1785801600":6,"1785888000":4,"1785974400":4,"1786060800":3,"1786147200":5,"1786233600":2,"1786320000":3,"1786406400":1,"1786492800":1,"1786579200":3,"1786665600":4,"1786752000":3,"1786838400":3,"1786924800":2,"1787011200":3,"1787097600":1,"1787184000":7,"1787270400":4,"1787356800":2,"1787443200":1,"1787529600":1,"1787616000":4,"1787702400":4,"1787788800":2,"1787875200":1,"1787961600":2,"1788048000":1,"1788134400":2,"1788220800":1,"1788307200":3,"1788393600":2,"1788480000":1,"1788566400":2,"1788652800":1,"1788739200":1,"1788825600":1,"1788912000":4,"1788998400":1,"1789084800":1,"1789171200":1,"1789257600":1,"1789344000":2,"1789430400":2,"1789516800":1,"1789603200":1,"1789689600":1,"1789776000":1,"1789862400":5,"1789948800":4,"1790035200":5,"1790121600":2,"1790208000":1,"1790294400":2,"1790380800":2,"1790467200":4,"1790553600":5,"1790640000":4,"1790726400":6,"1790812800":3,"1790899200":1,"1790985600":2,"1791072000":3,"1791158400":3,"1791244800":3,"1791331200":1,"1791417600":2,"1791504000":1,"1791590400":5,"1791676800":9,"1791763200":1,"1791849600":2,"1791936000":4,"1792022400":6,"1792108800":2,"1792195200":3,"1792281600":7,"1792368000":2,"1792454400":1,"1792540800":1,"1792627200":1,"1792713600":3,"1792800000":3,"1792886400":4,"1792972800":3,"1793059200":1,"1793145600":4,"1793232000":1,"1793318400":1,"1793404800":1,"1793491200":8,"1793577600":3,"1793664000":4,"1793750400":2,"1793836800":2,"1793923200":3,"1794009600":3,"1794096000":2,"1794182400":4,"1794268800":2,"1794355200":4,"1794441600":3,"1794528000":1,"1794614400":6,"1794700800":9,"1794787200":2,"1794873600":2,"1794960000":3,"1795046400":2,"1795132800":1,"1795219200":1,"1795305600":4,"1795392000":14,"1795478400":3,"1795564800":2,"1795651200":4,"1795737600":2,"1795824000":3,"1795910400":4,"1795996800":2,"1796083200":2,"1796169600":2,"1796256000":2,"1796342400":1,"1796428800":1,"1796515200":1,"1796601600":1,"1796688000":1,"1796774400":1,"1796860800":1,"1796947200":1,"1797033600":1,"1797120000":8,"1797206400":8,"1797292800":2,"1797379200":5,"1797465600":2,"1797552000":3,"1797638400":8,"1797724800":6,"1797811200":8,"1797897600":9,"1797984000":2,"1798070400":2}',
    },
  },
};

function getActivityLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

function buildCalendarMonths(
  calendarJson: string | undefined,
  anchorUtcMs: number
): { months: CalendarMonth[]; yearSubmissions: number } {
  let rawCalendar: Record<string, number> = {};
  if (calendarJson) {
    try {
      rawCalendar = JSON.parse(calendarJson) as Record<string, number>;
    } catch {
      rawCalendar = {};
    }
  }

  // Normalize timestamps to UTC day keys (YYYY-MM-DD) so timezone offsets cannot shift cells.
  const countsByDate = new Map<string, number>();
  for (const [ts, count] of Object.entries(rawCalendar)) {
    const sec = Number(ts);
    if (!Number.isFinite(sec) || typeof count !== "number") continue;
    const isoDate = new Date(sec * 1000).toISOString().slice(0, 10);
    countsByDate.set(isoDate, (countsByDate.get(isoDate) ?? 0) + count);
  }

  const anchorDate = new Date(anchorUtcMs);
  const anchorYear = anchorDate.getUTCFullYear();
  const anchorMonth = anchorDate.getUTCMonth();

  const months: CalendarMonth[] = [];
  let yearSubmissions = 0;

  // Build 12 distinct month blocks ending with the current month (e.g. Jan..Dec).
  for (let offset = 11; offset >= 0; offset--) {
    const monthDate = new Date(Date.UTC(anchorYear, anchorMonth - offset, 1));
    const year = monthDate.getUTCFullYear();
    const month = monthDate.getUTCMonth();
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const firstWeekday = monthDate.getUTCDay(); // 0 (Sun) .. 6 (Sat)
    const totalWeeks = Math.ceil((firstWeekday + daysInMonth) / 7);

    const weeks: (SubmissionDay | null)[][] = [];

    for (let weekIdx = 0; weekIdx < totalWeeks; weekIdx++) {
      const week: (SubmissionDay | null)[] = [];

      for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek++) {
        const dayNum = weekIdx * 7 + dayOfWeek - firstWeekday + 1;
        if (dayNum < 1 || dayNum > daysInMonth) {
          week.push(null);
          continue;
        }

        const currentMs = Date.UTC(year, month, dayNum);
        if (currentMs > anchorUtcMs) {
          week.push(null);
          continue;
        }

        const isoDate = new Date(currentMs).toISOString().slice(0, 10);
        const count = countsByDate.get(isoDate) ?? 0;
        yearSubmissions += count;

        week.push({
          date: isoDate,
          count,
          level: getActivityLevel(count),
        });
      }

      // Skip trailing empty week columns in the current partial month
      if (week.some((cell) => cell !== null)) {
        weeks.push(week);
      }
    }

    months.push({
      key: `${year}-${String(month + 1).padStart(2, "0")}`,
      label: MONTH_NAMES[month],
      weeks,
    });
  }

  // Fallback for edge cases where anchor falls in a brand-new month with 0 visible days yet
  void DAY_MS;

  return { months, yearSubmissions };
}

function normalizeStats(
  data: NonNullable<GraphQLResponse["data"]>,
  isLive: boolean,
  anchorUtcMs: number
): LeetCodeStats {
  const user = data.matchedUser;
  const totalMap = new Map(
    (data.allQuestionsCount ?? []).map((item) => [item.difficulty, item.count])
  );
  const solvedMap = new Map(
    (user?.submitStats?.acSubmissionNum ?? []).map((item) => [
      item.difficulty,
      item.count,
    ])
  );

  const difficulties: DifficultyStat[] = (
    ["Easy", "Medium", "Hard"] as const
  ).map((difficulty) => ({
    difficulty,
    solved: solvedMap.get(difficulty) ?? 0,
    total: totalMap.get(difficulty) ?? 0,
  }));

  const { months, yearSubmissions } = buildCalendarMonths(
    user?.userCalendar?.submissionCalendar,
    anchorUtcMs
  );

  const username = user?.username ?? "thecodephilic_guy";

  return {
    username,
    profileUrl: `https://leetcode.com/u/${username}/`,
    totalSolved: solvedMap.get("All") ?? 0,
    totalQuestions: totalMap.get("All") ?? 0,
    streak: user?.userCalendar?.streak ?? 0,
    totalActiveDays: user?.userCalendar?.totalActiveDays ?? 0,
    yearSubmissions,
    difficulties,
    months,
    isLive,
  };
}

export async function getLeetCodeStats(
  username = "thecodephilic_guy"
): Promise<LeetCodeStats> {
  const now = new Date();
  const todayUtcMs = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  );

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`LeetCode GraphQL returned ${res.status}`);
    }

    const payload = (await res.json()) as GraphQLResponse;
    if (!payload.data?.matchedUser) {
      throw new Error("Missing matchedUser in LeetCode response");
    }

    return normalizeStats(payload.data, true, todayUtcMs);
  } catch {
    return normalizeStats(FALLBACK_DATA, false, Date.UTC(2026, 11, 25));
  }
}
