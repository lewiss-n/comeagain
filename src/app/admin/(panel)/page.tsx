import Link from "next/link";
import { db } from "@/lib/db";
import { listOrders } from "@/lib/store";
import { kes } from "@/lib/format";
import { getAnalytics } from "@/lib/analytics";
import { Card, PageTitle, StatusBadge } from "./ui";
import { RankList, StatTiles, TrendChart } from "./analytics-view";

export default function AdminHome() {
  const q = (sql: string) => (db().prepare(sql).get() as { n: number }).n;
  const stats = [
    ["Orders to pack", q("SELECT COUNT(*) AS n FROM orders WHERE status IN ('pending','paid')")],
    ["Revenue (30 days)", kes(q("SELECT COALESCE(SUM(total),0) AS n FROM orders WHERE status != 'cancelled' AND created_at >= datetime('now','-30 days')"))],
    ["Live products", q("SELECT COUNT(*) AS n FROM products WHERE active = 1")],
    ["Low stock (≤3)", q("SELECT COUNT(*) AS n FROM products WHERE active = 1 AND stock <= 3")],
  ];
  const recent = listOrders().slice(0, 8);
  const a = getAnalytics(14);
  return (
    <>
      <PageTitle action={<Link href="/admin/products/new" className="btn btn-primary">Add product</Link>}>Overview</PageTitle>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(([label, value]) => (
          <Card key={label as string} className="p-5">
            <p className="text-sm text-ink-soft">{label}</p>
            <p className="mt-1 font-display text-3xl font-bold">{value}</p>
          </Card>
        ))}
      </div>
      <div className="mt-10 mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-bold">Visitors</h2>
        <Link href="/admin/analytics" className="text-sm font-semibold text-plum">Full report</Link>
      </div>
      <StatTiles a={a} />
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
        <TrendChart data={a.trend} />
        <RankList title="Top pages" rows={a.pages.slice(0, 6)} kind="page" empty="No visits yet." />
      </div>
      <h2 className="mt-10 mb-4 text-xl font-bold">Recent orders</h2>
      <Card className="divide-y divide-line">
        {recent.length === 0 && <p className="p-6 text-ink-soft">No orders yet.</p>}
        {recent.map((o) => (
          <Link key={o.id} href={`/admin/orders/${o.ref}`} className="flex items-center gap-4 p-4 hover:bg-cream">
            <span className="font-mono text-sm font-semibold">{o.ref}</span>
            <span className="flex-1 truncate text-ink-soft">{o.customer_name} · {o.disguise_option}</span>
            <StatusBadge status={o.status} />
            <span className="font-semibold w-28 text-right hidden sm:block">{kes(o.total)}</span>
          </Link>
        ))}
      </Card>
    </>
  );
}
