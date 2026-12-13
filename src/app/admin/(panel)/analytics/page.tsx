import Link from "next/link";
import { getAnalytics } from "@/lib/analytics";
import { PageTitle } from "../ui";
import { RankList, StatTiles, TrendChart } from "../analytics-view";

const RANGES = [7, 30, 90];

export default async function AnalyticsPage({ searchParams }: PageProps<"/admin/analytics">) {
  const raw = Number((await searchParams).days);
  const days = RANGES.includes(raw) ? raw : 30;
  const a = getAnalytics(days);
  return (
    <>
      <PageTitle
        action={
          <div className="flex gap-1 rounded-full bg-white p-1 ring-1 ring-line">
            {RANGES.map((r) => (
              <Link key={r} href={`/admin/analytics?days=${r}`} data-active={r === days}
                className="rounded-full px-3.5 py-1.5 text-sm font-semibold data-[active=true]:bg-ink data-[active=true]:text-cream">
                {r} days
              </Link>
            ))}
          </div>
        }
      >
        Visitors
      </PageTitle>
      <StatTiles a={a} />
      <div className="mt-4"><TrendChart data={a.trend} /></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <RankList title="Top pages" rows={a.pages} kind="page" empty="No visits yet." />
        <RankList title="Where they came from" rows={a.referrers} empty="Everyone typed the address or came from a bookmark." />
        <RankList title="Devices" rows={a.devices} kind="device" empty="No visits yet." />
        <RankList title="Browsers" rows={a.browsers} empty="No visits yet." />
      </div>
      <p className="mt-6 max-w-2xl text-sm text-ink-soft">
        Counted on this server only. No cookies and no outside trackers. A visitor is counted once per day; IP addresses are never saved.
        Admin pages, bots and browsers that ask not to be tracked are left out.
      </p>
    </>
  );
}
