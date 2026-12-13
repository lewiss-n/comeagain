import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrder } from "@/lib/store";
import { kes } from "@/lib/format";
import { DELIVERY_ZONES, site } from "@/lib/config";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Order received", robots: { index: false } };

export default async function OrderPage({ params }: PageProps<"/order/[ref]">) {
  const data = getOrder((await params).ref);
  if (!data) notFound();
  const { order, items } = data;
  const zone = DELIVERY_ZONES.find((z) => z.id === order.delivery_zone);
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-12">
      <div className="text-center">
        <span className="mx-auto grid place-items-center size-16 rounded-full bg-plum text-cream rise"><CheckIcon className="size-8" /></span>
        <h1 className="mt-6 text-3xl sm:text-5xl font-extrabold rise rise-2">Asante, {order.customer_name}!</h1>
        <p className="mt-3 text-lg text-ink-soft rise rise-3">Order <b className="text-ink font-mono">{order.ref}</b> is in. We’ll call or text {order.phone} to confirm delivery.</p>
      </div>

      {order.payment_method === "mpesa-paybill" && order.status === "pending" && (
        <div className="mt-10 rounded-2xl bg-ink text-cream p-6 sm:p-8">
          <h2 className="text-2xl font-bold">Pay with M-Pesa</h2>
          <ol className="mt-4 space-y-2 text-cream/85">
            <li>1. Go to <b className="text-cream">Lipa na M-Pesa → Paybill</b></li>
            <li>2. Business number: <b className="text-cream font-mono text-lg">{site.paybill}</b></li>
            <li>3. Account number: <b className="text-cream font-mono text-lg">{order.ref}</b></li>
            <li>4. Amount: <b className="text-cream">{kes(order.total)}</b></li>
          </ol>
          <p className="mt-4 text-sm text-cream/60">We dispatch as soon as your payment comes through.</p>
        </div>
      )}

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white ring-1 ring-line p-6">
          <p className="text-sm font-semibold text-ink-soft">Parcel sticker</p>
          <p className="mt-2 font-display text-2xl font-bold">{order.disguise_option}</p>
                  </div>
        <div className="rounded-2xl bg-white ring-1 ring-line p-6">
          <p className="text-sm font-semibold text-ink-soft">Delivery</p>
          <p className="mt-2 font-semibold">{zone?.label ?? order.delivery_zone}</p>
          <p className="text-ink-soft">{order.location}</p>
          <p className="text-sm text-ink-soft mt-1">{zone?.eta}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-white ring-1 ring-line p-6">
        <ul className="divide-y divide-line">
          {items.map((i) => (
            <li key={i.id} className="py-3 flex justify-between gap-4"><span>{i.qty} × {i.name}</span><span className="font-semibold whitespace-nowrap">{kes(i.price * i.qty)}</span></li>
          ))}
        </ul>
        <dl className="mt-3 border-t border-line pt-3 space-y-1">
          <div className="flex justify-between"><dt>Delivery</dt><dd>{order.delivery_fee ? kes(order.delivery_fee) : "Free"}</dd></div>
          <div className="flex justify-between text-lg font-bold"><dt>Total</dt><dd>{kes(order.total)}</dd></div>
        </dl>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi, about order ${order.ref}`)}`} className="btn btn-ghost" target="_blank" rel="noopener">Questions? WhatsApp us</a>
        <Link href="/shop" className="btn btn-primary">Keep shopping</Link>
      </div>
      <p className="mt-6 text-center text-sm text-ink-soft">Bookmark this page to check your order later.</p>
    </div>
  );
}
