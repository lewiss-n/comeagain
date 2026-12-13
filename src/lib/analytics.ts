import "server-only";
import crypto from "node:crypto";
import { db } from "./db";
import { DEMO } from "./demo";

/**
 * Cookieless, first-party visitor analytics.
 *
 * Nothing leaves this server and no cookie is set. A visitor is counted with a hash of
 * (day + IP + browser) keyed by SESSION_SECRET. The key changes every day, so the same
 * person can't be followed from one day to the next, and the IP is never stored.
 */

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|preview|headless|lighthouse|pingdom|uptime|curl|wget|python|axios|node-fetch|go-http/i;

function key() {
  return process.env.SESSION_SECRET || (DEMO ? `demo-secret:${process.env.VERCEL_PROJECT_ID || "local"}` : "dev-only-secret-change-me");
}

export function deviceFromUA(ua: string): "mobile" | "tablet" | "desktop" {
  if (/ipad|tablet|kindle|silk|playbook|(android(?!.*mobile))/i.test(ua)) return "tablet";
  if (/mobi|iphone|ipod|android|opera mini|iemobile/i.test(ua)) return "mobile";
  return "desktop";
}

export function browserFromUA(ua: string): string {
  if (/opr\/|opera/i.test(ua)) return "Opera";
  if (/edg\//i.test(ua)) return "Edge";
  if (/samsungbrowser/i.test(ua)) return "Samsung Internet";
  if (/chrome|crios/i.test(ua)) return "Chrome";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/safari/i.test(ua)) return "Safari";
  return "Other";
}

function cleanPath(raw: string): string | null {
  try {
    const u = new URL(raw, "http://x");
    let p = u.pathname.slice(0, 200);
    if (p.length > 1) p = p.replace(/\/+$/, "");
    // Order pages carry the order ref: group them so refs never show up in reports.
    if (p.startsWith("/order/")) p = "/order/[ref]";
    if (p.startsWith("/admin") || p.startsWith("/api") || p.startsWith("/_next")) return null;
    return p || "/";
  } catch {
    return null;
  }
}

function referrerHost(raw: string, ownHost: string): string {
  if (!raw) return "";
  try {
    const h = new URL(raw).hostname.replace(/^www\./, "").toLowerCase();
    if (!h || h === ownHost.replace(/^www\./, "").toLowerCase()) return "";
    return h.slice(0, 100);
  } catch {
    return "";
  }
}

export function recordView(input: { path: string; referrer: string; ua: string; ip: string; host: string }) {
  if (!input.ua || BOT.test(input.ua)) return;
  const path = cleanPath(input.path);
  if (!path) return;
  const day = new Date().toISOString().slice(0, 10);
  const visitor = crypto.createHmac("sha256", `${key()}:${day}`).update(`${input.ip}|${input.ua}`).digest("hex").slice(0, 16);
  const c = db();
  c.prepare("INSERT INTO page_views (day, path, referrer, visitor, device, browser) VALUES (?, ?, ?, ?, ?, ?)")
    .run(day, path, referrerHost(input.referrer, input.host), visitor, deviceFromUA(input.ua), browserFromUA(input.ua));
  // Keep about 13 months of history.
  if (Math.random() < 0.01) c.prepare("DELETE FROM page_views WHERE day < date('now', '-400 days')").run();
}

export type DayPoint = { day: string; visitors: number; views: number };
export type Row = { label: string; visitors: number; views: number };
export type AnalyticsSummary = {
  days: number;
  visitors: number;
  views: number;
  today: { visitors: number; views: number };
  prev: { visitors: number; views: number };
  trend: DayPoint[];
  pages: Row[];
  referrers: Row[];
  devices: Row[];
  browsers: Row[];
};

const plain = <T,>(rows: unknown[]) => rows.map((r) => ({ ...(r as object) }) as T);

export function getAnalytics(days: number): AnalyticsSummary {
  const c = db();
  const since = `-${days - 1} days`;
  const totals = (from: string, to: string) =>
    ({ ...(c.prepare(
      "SELECT COUNT(DISTINCT visitor || day) AS visitors, COUNT(*) AS views FROM page_views WHERE day >= date('now', ?) AND day <= date('now', ?)"
    ).get(from, to) as object) }) as { visitors: number; views: number };

  const range = totals(since, "+0 days");
  const prev = totals(`-${days * 2 - 1} days`, `-${days} days`);
  const today = totals("+0 days", "+0 days");

  const byDay = new Map(
    plain<DayPoint>(c.prepare(
      "SELECT day, COUNT(DISTINCT visitor) AS visitors, COUNT(*) AS views FROM page_views WHERE day >= date('now', ?) GROUP BY day"
    ).all(since)).map((d) => [d.day, d])
  );
  const trend: DayPoint[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    trend.push(byDay.get(d) ?? { day: d, visitors: 0, views: 0 });
  }

  const group = (col: string, where = "", limit = 10) =>
    plain<Row>(c.prepare(
      `SELECT ${col} AS label, COUNT(DISTINCT visitor || day) AS visitors, COUNT(*) AS views
       FROM page_views WHERE day >= date('now', ?) ${where} GROUP BY ${col} ORDER BY visitors DESC, views DESC LIMIT ${limit}`
    ).all(since));

  return {
    days,
    visitors: range.visitors,
    views: range.views,
    today,
    prev,
    trend,
    pages: group("path"),
    referrers: group("referrer", "AND referrer != ''"),
    devices: group("device", "", 3),
    browsers: group("browser", "", 6),
  };
}
