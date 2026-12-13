"use client";
import Link from "next/link";
import { useCart } from "@/components/cart";
import { ProductImage } from "@/components/product-image";
import { kes } from "@/lib/format";
import { FREE_DELIVERY_OVER } from "@/lib/config";
import { ArrowIcon } from "@/components/icons";

export default function CartPage() {
  const { lines, subtotal, setQty, remove, ready } = useCart();
  const toFree = FREE_DELIVERY_OVER - subtotal;

  if (!ready) return <div className="min-h-[50vh]" />;

  if (!lines.length)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold">Your bag is empty</h1>
        <p className="mt-3 text-ink-soft">Have a look around the shop and add something.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Start shopping <ArrowIcon /></Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-28 lg:pb-0">
      <h1 className="text-3xl sm:text-5xl font-extrabold">Your bag</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px] items-start [&>*]:min-w-0">
        <ul className="min-w-0 divide-y divide-line border-y border-line">
          {lines.map((l) => (
            <li key={l.id} className="py-5 flex gap-4">
              <Link href={`/p/${l.slug}`} className="size-24 sm:size-28 shrink-0 rounded-2xl bg-white ring-1 ring-line overflow-hidden">
                <ProductImage src={l.image} alt={l.name} className="size-full object-contain p-2" />
              </Link>
              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex justify-between gap-3">
                  <Link href={`/p/${l.slug}`} className="font-semibold leading-snug line-clamp-2 hover:text-plum">{l.name}</Link>
                  <p className="font-bold whitespace-nowrap">{kes(l.price * l.qty)}</p>
                </div>
                <p className="text-sm text-ink-soft">{kes(l.price)} each</p>
                <div className="mt-auto pt-3 flex items-center justify-between">
                  <div className="flex items-center rounded-full ring-1 ring-ink/15 bg-white">
                    <button className="size-10 text-lg active:scale-90" onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease">−</button>
                    <span className="w-6 text-center font-semibold">{l.qty}</span>
                    <button className="size-10 text-lg active:scale-90" onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <button className="text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-cherry" onClick={() => remove(l.id)}>Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="rounded-2xl bg-white ring-1 ring-line p-6 lg:sticky lg:top-24">
          <div className="flex justify-between text-lg"><span>Subtotal</span><span className="font-bold">{kes(subtotal)}</span></div>
          <p className="mt-1 text-sm text-ink-soft">You choose delivery and a parcel sticker at checkout.</p>
          <div className="mt-5 rounded-2xl bg-lilac-soft p-4 text-sm">
            {toFree > 0 ? <>Add <b>{kes(toFree)}</b> more for free delivery.</> : <>Your delivery is <b>free</b>.</>}
            <div className="mt-2 h-1.5 rounded-full bg-white overflow-hidden">
              <div className="h-full bg-plum transition-[width] duration-300 ease-out-soft" style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_OVER) * 100)}%` }} />
            </div>
          </div>
          <Link href="/checkout" className="btn btn-primary w-full mt-5 hidden lg:flex">Checkout <ArrowIcon /></Link>
        </aside>
      </div>
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-cream/95 backdrop-blur border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <Link href="/checkout" className="btn btn-primary w-full">Checkout · {kes(subtotal)}</Link>
      </div>
    </div>
  );
}
