import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { GITHUB, GITHUB_USER } from "../data";

// GitHub has no public API for the calendar that works without a token, so this reads a public
// proxy of the same graph. It allows cross-site requests and refreshes roughly hourly.
const API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`;

interface Day {
  date: string; // YYYY-MM-DD
  count: number;
  level: number; // 0-4, GitHub's own shading buckets
}

interface Calendar {
  total: number;
  days: Day[];
}

// SVG units; the drawing scales up to fill the tile
const CELL = 11;
const STEP = 14;
const LEFT = 30;
const TOP = 20;
const HEIGHT = TOP + 7 * STEP;
const LEVELS = [0, 1, 2, 3, 4];

// dates are plain calendar days, so everything is read and formatted as UTC to avoid shifting by one
const toDate = (day: string) => new Date(`${day}T00:00:00Z`);
const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  toDate(day).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
const plural = (n: number) => `${n.toLocaleString("en-GB")} contribution${n === 1 ? "" : "s"}`;

const layOut = (days: Day[]) => {
  const offset = days.length ? toDate(days[0].date).getUTCDay() : 0;
  const weeks = Math.max(53, Math.ceil((offset + days.length) / 7));

  const months: { key: string; name: string; long: string; col: number; total: number }[] = [];
  days.forEach((day, i) => {
    const key = day.date.slice(0, 7);
    if (months[months.length - 1]?.key !== key) {
      months.push({
        key,
        name: format(day.date, { month: "short" }),
        long: format(day.date, { month: "long", year: "numeric" }),
        // a month is labelled above the first full week it owns
        col: Math.ceil((offset + i) / 7),
        total: 0,
      });
    }
    months[months.length - 1].total += day.count;
  });

  // drop a label that would collide with the next one or run off the right edge
  const labels = months.filter(
    (m, i) => m.col <= weeks - 2 && (!months[i + 1] || months[i + 1].col - m.col >= 3)
  );
  return { offset, weeks, months, labels, width: LEFT + weeks * STEP };
};

const GitHubActivity = () => {
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState<{ index: number; x: number; y: number } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(API, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data?.contributions) || !data.contributions.length) {
          throw new Error("Unexpected response");
        }
        setCalendar({ total: data.total.lastYear, days: data.contributions });
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  // on narrow screens the graph scrolls sideways; start at the most recent weeks
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [calendar]);

  const days = useMemo(() => calendar?.days ?? [], [calendar]);
  const { offset, weeks, months, labels, width } = useMemo(() => layOut(days), [days]);

  // works out the day from the pointer position, so the gaps between squares count as hits too
  const onMouseMove = (e: MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget.getBoundingClientRect();
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    const scale = svg.width / width;
    const col = Math.floor(((e.clientX - svg.left) / scale - LEFT) / STEP);
    const row = Math.floor(((e.clientY - svg.top) / scale - TOP) / STEP);
    const index = col * 7 + row - offset;
    if (col < 0 || row < 0 || row > 6 || !days[index]) {
      setHovered(null);
      return;
    }
    const x = svg.left - box.left + (LEFT + col * STEP + CELL / 2) * scale;
    setHovered({
      index,
      // keeps the label inside the tile at either end
      x: Math.min(Math.max(x, 72), box.width - 72),
      y: svg.top - box.top + (TOP + row * STEP) * scale,
    });
  };

  const active = hovered && days[hovered.index];

  return (
    <>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="font-display text-2xl font-medium tracking-tight sm:text-3xl" aria-live="polite">
          {calendar ? (
            <>
              <span className="font-bold tabular-nums">{calendar.total.toLocaleString("en-GB")}</span>{" "}
              contributions in the last year
            </>
          ) : failed ? (
            "The graph couldn't load right now"
          ) : (
            "Loading contributions…"
          )}
        </p>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          {failed ? "see it on GitHub" : `@${GITHUB_USER}`} <span aria-hidden="true">↗</span>
        </a>
      </div>

      {!failed && (
        <>
          <div ref={frame} className="relative">
            <div ref={scroller} onScroll={() => setHovered(null)} className="overflow-x-auto pb-2">
              <svg
                viewBox={`0 0 ${width} ${HEIGHT}`}
                aria-hidden="true"
                onMouseMove={onMouseMove}
                onMouseLeave={() => setHovered(null)}
                className="block w-full min-w-[720px]"
              >
                <g className="fill-muted font-mono text-[9px]">
                  {labels.map((m) => (
                    <text key={m.key} x={LEFT + m.col * STEP} y={11}>
                      {m.name}
                    </text>
                  ))}
                  {["Mon", "Wed", "Fri"].map((name, i) => (
                    <text key={name} x={0} y={TOP + (i * 2 + 1) * STEP + 9}>
                      {name}
                    </text>
                  ))}
                </g>
                {/* while loading, a blank grid holds the space so the page doesn't jump */}
                {Array.from({ length: calendar ? days.length : weeks * 7 }, (_, i) => (
                  <rect
                    key={i}
                    x={LEFT + Math.floor((offset + i) / 7) * STEP}
                    y={TOP + ((offset + i) % 7) * STEP}
                    width={CELL}
                    height={CELL}
                    rx={2}
                    className={`contrib-${days[i]?.level ?? 0} ${hovered?.index === i ? "contrib-active" : ""}`}
                  />
                ))}
              </svg>
            </div>

            {active && (
              <div
                aria-hidden="true"
                style={{ left: hovered.x, top: hovered.y - 8 }}
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-line bg-surface px-3 py-1.5 text-center text-xs shadow-lg shadow-black/20"
              >
                <span className="block font-semibold">{active.count ? plural(active.count) : "No contributions"}</span>
                <span className="block text-muted">
                  {format(active.date, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
                </span>
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted"
          >
            <span className="mr-1">Less</span>
            {LEVELS.map((level) => (
              <svg key={level} viewBox="0 0 11 11" className="h-3 w-3">
                <rect width={11} height={11} rx={2} className={`contrib-${level}`} />
              </svg>
            ))}
            <span className="ml-1">More</span>
          </div>

          {/* the same data for screen readers, by month */}
          {calendar && (
            <ul className="sr-only">
              {months.map((m) => (
                <li key={m.key}>
                  {m.long}: {plural(m.total)}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
};

export default GitHubActivity;
