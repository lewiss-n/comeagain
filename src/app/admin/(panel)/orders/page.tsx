import Link from "next/link";
import { listOrders } from "@/lib/store";
import { ORDER_STATUSES } from "@/lib/config";
import { kes } from "@/lib/format";
import { Card, PageTitle, StatusBadge } from "../ui";

export default async function OrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  const s = (await searchParams).status;
  const status = typeof s === "string" && (ORDER_STATUSES as readonly string[]).includes(s) ? s : undefined;
  const orders = listOrders(status);
  return (
    <>
      <PageTitle>Orders</PageTitle>
      <nav className="no-scrollbar flex gap-2 overflow-x-auto mb-5">
        <Link href="/admin/orders" className="chip shrink-0" data-active={!status}>All</Link>
        {ORDER_STATUSES.map((st) => (
          <Link key={st} href={`/admin/orders?status=${st}`} className="chip shrink-0 capitalize" data-active={status === st}>{st}</Link>
        ))}
      </nav>
      <Card className="overflow-x-auto">
        <table className="w-full text-left text-[15px]">
          <thead className="text-xs uppercase tracking-wider text-ink-soft">
            <tr className="border-b border-line">
              <th className="p-4">Order</th><th className="p-4">Customer</th><th className="p-4">Sticker</th>
              <th className="p-4">Status</th><th className="p-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-cream">
                <td className="p-4"><Link href={`/admin/orders/${o.ref}`} className="font-mono font-semibold text-plum hover:underline">{o.ref}</Link>
                  <div className="text-xs text-ink-soft">{new Date(o.created_at + "Z").toLocaleString("en-KE", { timeZone: "Africa/Nairobi", dateStyle: "medium", timeStyle: "short" })}</div></td>
                <td className="p-4">{o.customer_name}<div className="text-xs text-ink-soft">{o.phone}</div></td>
                <td className="p-4 whitespace-nowrap">{o.disguise_option}<div className="text-xs font-mono text-ink-soft">{o.sticker_code}</div></td>
                <td className="p-4"><StatusBadge status={o.status} /></td>
                <td className="p-4 text-right font-semibold whitespace-nowrap">{kes(o.total)}</td>
              </tr>
            ))}
            {!orders.length && <tr><td colSpan={5} className="p-6 text-ink-soft">No orders here.</td></tr>}
          </tbody>
        </table>
      </Card>
    </>
  );
}
