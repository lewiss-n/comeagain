import Link from "next/link";
import type { AnalyticsSummary, DayPoint, Row } from "@/lib/analytics";
import { Card } from "./ui";

const n = (v: number) => v.toLocaleString("en-KE");

function Delta({ now, before }: { now: number; before: number }) {
  if (!before) return null;
  const pct = Math.round(((now - before) / before) * 100);
  if (pct === 0) return <span className="text-sm text-ink-soft">same as before</span>;
  return (
    <span className={`text-sm font-semibold ${pct > 0 ? "text-[#1f6b33]" : "text-cherry"}`}>
      {pct > 0 ? "▲" : "▼"} {Math.abs(pct)}% <span className="font-normal text-ink-soft">vs period before</span>
    </span>
  );
}

export function StatTiles({ a }: { a: AnalyticsSummary }) {
  const tiles: [string, number, number | null][] = [
    ["Visitors today", a.today.visitors, null],
    [`Visitors, last ${a.days} days`, a.visitors, a.prev.visitors],
    [`Page views, last ${a.days} days`, a.views, a.prev.views],
    ["Pages per visitor", 0, null],
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {tiles.map(([label, value, before], i) => (
        <Card key={label} className="p-4 sm:p-5">
          <p className="text-sm text-ink-soft">{label}</p>
          <p className="mt-1 font-display text-2xl sm:text-3xl font-bold">
            {i === 3 ? (a.visitors ? (a.views / a.visitors).toFixed(1) : "0") : n(value)}
          </p>
          {before !== null && <Delta now={value} before={before} />}
        </Card>
      ))}
    </div>
  );
}

function shortDay(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

/** Daily visitors as bars. Hover or tap a bar for that day's numbers. */
export function TrendChart({ data }: { data: DayPoint[] }) {
  const max = Math.max(1, ...data.map((d) => d.visitors));
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  const top = Math.ceil(max / step) * step;
  const ticks = [0, top / 2, top];
  const labelEvery = data.length > 45 ? 14 : data.length > 14 ? 7 : 1;
  return (
    <Card className="p-4 sm:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-bold">Visitors per day</h2>
        <p className="text-sm text-ink-soft">Hover or tap a bar</p>
      </div>
      <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-2">
        <div className="relative h-48 sm:h-56 w-8 text-[11px] text-ink-soft tabular-nums">
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: `${100 - (t / top) * 100}%` }}>{n(t)}</span>
          ))}
        </div>
        <div className="relative h-48 sm:h-56">
          {ticks.map((t) => (
            <div key={t} className={`absolute inset-x-0 border-t ${t === 0 ? "border-ink/25" : "border-line"}`} style={{ top: `${100 - (t / top) * 100}%` }} />
          ))}
          <div className="absolute inset-0 flex items-end gap-[2px]">
            {data.map((d, i) => (
              <div key={d.day} tabIndex={0} className="group relative flex-1 h-full flex items-end outline-none">
                <div className="w-full rounded-t-[4px] bg-plum/85 group-hover:bg-plum group-focus:bg-plum transition-colors"
                  style={{ height: `${(d.visitors / top) * 100}%`, minHeight: d.visitors ? 2 : 0 }} />
                <div className={`pointer-events-none absolute bottom-full mb-2 z-10 hidden group-hover:block group-focus:block whitespace-nowrap rounded-xl bg-ink px-3 py-2 text-xs text-cream shadow-lg ${i < data.length / 2 ? "left-0" : "right-0"}`}>
                  <p className="font-semibold">{shortDay(d.day)}</p>
                  <p>{n(d.visitors)} visitors · {n(d.views)} views</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div />
        <div className="mt-2 flex gap-[2px] text-[11px] text-ink-soft">
          {data.map((d, i) => (
            <span key={d.day} className="flex-1 min-w-0 flex justify-end overflow-visible whitespace-nowrap">
              {(data.length - 1 - i) % labelEvery === 0 ? shortDay(d.day) : ""}
            </span>
          ))}
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-ink-soft">Show as table</summary>
        <table className="mt-2 w-full tabular-nums">
          <thead><tr className="text-left text-ink-soft"><th className="py-1 font-medium">Day</th><th className="font-medium text-right">Visitors</th><th className="font-medium text-right">Views</th></tr></thead>
          <tbody>
            {[...data].reverse().map((d) => (
              <tr key={d.day} className="border-t border-line"><td className="py-1">{shortDay(d.day)}</td><td className="text-right">{n(d.visitors)}</td><td className="text-right">{n(d.views)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </Card>
  );
}

const PAGE_NAMES: Record<string, string> = { "/": "Home", "/shop": "Shop", "/cart": "Bag", "/checkout": "Checkout", "/discreet-delivery": "Delivery & privacy", "/order/[ref]": "Order confirmation" };
const DEVICE_NAMES: Record<string, string> = { mobile: "📱 Phone", tablet: "📟 Tablet", desktop: "💻 Computer" };

export function RankList({ title, rows, kind, empty }: { title: string; rows: Row[]; kind?: "page" | "device"; empty: string }) {
  const max = Math.max(1, ...rows.map((r) => r.visitors));
  return (
    <Card className="p-4 sm:p-6 min-w-0">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="text-xs text-ink-soft">Visitors</span>
      </div>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-ink-soft">{empty}</p>
      ) : (
        <ul className="mt-3 space-y-1.5">
          {rows.map((r) => {
            const label = kind === "page" ? PAGE_NAMES[r.label] ?? r.label : kind === "device" ? DEVICE_NAMES[r.label] ?? r.label : r.label;
            return (
              <li key={r.label} className="relative flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-sm" title={`${n(r.visitors)} visitors, ${n(r.views)} views`}>
                <span className="absolute inset-y-0 left-0 rounded-lg bg-lilac-soft" style={{ width: `${(r.visitors / max) * 100}%` }} />
                <span className="relative truncate">
                  {kind === "page" && r.label !== "/order/[ref]" ? <Link href={r.label} target="_blank" className="hover:text-plum">{label}</Link> : label}
                </span>
                <span className="relative font-semibold tabular-nums">{n(r.visitors)}</span>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
