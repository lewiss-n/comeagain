import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrder } from "@/lib/store";
import { DELIVERY_ZONES, ORDER_STATUSES, PAYMENT_METHODS } from "@/lib/config";
import { kes } from "@/lib/format";
import { setOrderStatus } from "../../../actions";
import { Card, PageTitle, StatusBadge } from "../../ui";
import { PrintButton } from "./print-button";

export default async function OrderDetail({ params }: PageProps<"/admin/orders/[ref]">) {
  const data = getOrder((await params).ref);
  if (!data) notFound();
  const { order: o, items } = data;
  const zone = DELIVERY_ZONES.find((z) => z.id === o.delivery_zone);
  const pay = PAYMENT_METHODS.find((p) => p.id === o.payment_method);
  return (
    <>
      <Link href="/admin/orders" className="text-sm text-ink-soft hover:text-plum print:hidden">← All orders</Link>
      <PageTitle action={<div className="flex gap-2 items-center print:hidden"><StatusBadge status={o.status} /><PrintButton /></div>}>
        <span className="font-mono">{o.ref}</span>
      </PageTitle>

      <div className="rounded-2xl bg-plum text-cream p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-lilac">Sticker to apply</p>
          <p className="mt-2 font-display text-4xl font-extrabold">{o.disguise_option}</p>
          <p className="text-cream/75">{o.disguise_theme === "Plain" ? "Plain box, no sticker" : `${o.disguise_theme} theme`}</p>
        </div>
        <p className="font-mono text-3xl sm:text-4xl font-bold rounded-2xl bg-cream text-plum px-5 py-3 self-start sm:self-auto">{o.sticker_code}</p>
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <Card className="p-6">
          <h2 className="font-bold text-lg">Customer</h2>
          <p className="mt-2">{o.customer_name}</p>
          <p><a href={`tel:${o.phone}`} className="text-plum font-semibold">{o.phone}</a></p>
          {o.email && <p className="text-ink-soft">{o.email}</p>}
          <h2 className="mt-5 font-bold text-lg">Delivery</h2>
          <p className="mt-2">{zone?.label ?? o.delivery_zone}</p>
          <p className="text-ink-soft">{o.location}</p>
          {o.notes && <p className="mt-2 rounded-xl bg-sand p-3 text-sm">“{o.notes}”</p>}
          <h2 className="mt-5 font-bold text-lg">Payment</h2>
          <p className="mt-2">{pay?.label ?? o.payment_method}</p>
        </Card>
        <Card className="p-6">
          <h2 className="font-bold text-lg">Items</h2>
          <ul className="mt-2 divide-y divide-line">
            {items.map((i) => (
              <li key={i.id} className="py-2 flex justify-between gap-3"><span><b>{i.qty}×</b> {i.name}</span><span className="whitespace-nowrap">{kes(i.price * i.qty)}</span></li>
            ))}
          </ul>
          <dl className="mt-3 border-t border-line pt-3 space-y-1">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{kes(o.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{kes(o.delivery_fee)}</dd></div>
            <div className="flex justify-between font-bold text-lg"><dt>Total</dt><dd>{kes(o.total)}</dd></div>
          </dl>
        </Card>
      </div>

      <Card className="mt-4 p-6 print:hidden">
        <h2 className="font-bold text-lg">Update status</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ORDER_STATUSES.map((s) => (
            <form key={s} action={setOrderStatus}>
              <input type="hidden" name="id" value={o.id} />
              <input type="hidden" name="status" value={s} />
              <button className="chip capitalize h-10 px-4" data-active={o.status === s} disabled={o.status === s}>{s}</button>
            </form>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-soft">Cancelling an order puts its items back in stock.</p>
      </Card>
    </>
  );
}
