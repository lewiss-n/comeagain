"use client";
import { useActionState, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart";
import { ProductImage } from "@/components/product-image";
import { kes } from "@/lib/format";
import type { DisguiseTheme } from "@/lib/store";
import { placeOrder, type CheckoutState } from "./actions";

type Zone = { id: string; label: string; eta: string; fee: number };
type Pay = { id: string; label: string; note: string };

function Section({ n, title, children, sub }: { n: number; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-2xl bg-white ring-1 ring-line p-4 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="grid place-items-center size-8 rounded-full bg-ink text-cream text-sm font-bold">{n}</span>
        <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
      </div>
      {sub && <p className="mt-2 text-ink-soft">{sub}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Err({ msg }: { msg?: string }) {
  return msg ? <p className="mt-1.5 text-sm font-medium text-cherry">{msg}</p> : null;
}

export function CheckoutForm({ disguises, zones, payments, freeOver }: { disguises: DisguiseTheme[]; zones: Zone[]; payments: Pay[]; freeOver: number }) {
  const { lines, subtotal, ready, clear } = useCart();
  const router = useRouter();
  const [state, action, pending] = useActionState<CheckoutState, FormData>(placeOrder, {});
  const [zone, setZone] = useState(zones[0].id);
  const options = useMemo(() => disguises.flatMap((t) => t.options), [disguises]);
  const [optionId, setOptionId] = useState<number>(options[0]?.id ?? 0);
  const fe = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.ok && state.ref) {
      clear();
      router.push(`/order/${state.ref}`);
    }
  }, [state, clear, router]);

  const option = options.find((o) => o.id === optionId);
  const fee = subtotal >= freeOver ? 0 : zones.find((z) => z.id === zone)?.fee ?? 0;
  const cartJson = useMemo(() => JSON.stringify(lines.map((l) => ({ id: l.id, qty: l.qty }))), [lines]);

  if (!ready) return <div className="min-h-[50vh]" />;
  if (!lines.length && !state.ok)
    return (
      <div className="mt-10 rounded-2xl bg-white ring-1 ring-line p-10 text-center">
        <p className="font-display text-2xl font-bold">Your bag is empty</p>
        <Link href="/shop" className="btn btn-primary mt-6">Go shopping</Link>
      </div>
    );

  return (
    <form action={action} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px] items-start pb-32 lg:pb-0" noValidate>
      <input type="hidden" name="cart" value={cartJson} />
      <input type="hidden" name="disguise" value={option ? option.id : 0} />
      <div className="space-y-6 min-w-0">
        <Section n={1} title="Disguise">
          <div className="grid grid-cols-3 md:grid-cols-4 gap-2 sm:gap-2.5" role="radiogroup" aria-label="Disguise">
            {[...options, { id: 0, icon: "📦", name: "Plain box" }].map((o) => {
              const on = optionId === o.id;
              return (
                <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => setOptionId(o.id)}
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl px-1.5 py-4 sm:py-5 text-center text-sm sm:text-base ring-2 transition-[background-color,box-shadow,transform] duration-150 ease-out-soft active:scale-[0.97] ${on ? "ring-plum bg-lilac-soft" : "ring-line bg-cream hover:ring-lilac"}`}>
                  <span className="text-4xl sm:text-5xl leading-none" aria-hidden>{o.icon}</span>
                  <span className="font-semibold leading-tight">{o.name}</span>
                </button>
              );
            })}
          </div>
        </Section>

        <Section n={2} title="Who’s receiving it?" sub="A nickname is fine. We only call to arrange delivery.">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="name">Name</label>
              <input id="name" name="name" className="input" autoComplete="given-name" required aria-invalid={!!fe.name} />
              <Err msg={fe.name} />
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone (M-Pesa)</label>
              <input id="phone" name="phone" className="input" type="tel" inputMode="tel" placeholder="0712 345 678" autoComplete="tel" required aria-invalid={!!fe.phone} />
              <Err msg={fe.phone} />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="email">Email <span className="font-normal text-ink-soft">(optional, for a receipt)</span></label>
              <input id="email" name="email" className="input" type="email" autoComplete="email" aria-invalid={!!fe.email} />
              <Err msg={fe.email} />
            </div>
          </div>
        </Section>

        <Section n={3} title="Delivery">
          <div className="grid gap-2.5" role="radiogroup">
            {zones.map((z) => (
              <label key={z.id} className={`flex items-center gap-3 rounded-2xl p-4 ring-2 cursor-pointer transition-colors ${zone === z.id ? "ring-plum bg-lilac-soft" : "ring-line bg-cream"}`}>
                <input type="radio" name="zone" value={z.id} checked={zone === z.id} onChange={() => setZone(z.id)} className="accent-plum size-4" />
                <span className="flex-1 min-w-0">
                  <span className="block font-semibold">{z.label}</span>
                  <span className="text-sm text-ink-soft">{z.eta}</span>
                </span>
                <span className="font-bold whitespace-nowrap">{subtotal >= freeOver || z.fee === 0 ? "Free" : kes(z.fee)}</span>
              </label>
            ))}
          </div>
          <Err msg={fe.zone} />
          <div className="mt-4">
            <label className="label" htmlFor="location">{zone === "pickup" ? "Preferred pick-up area" : "Delivery location"}</label>
            <input id="location" name="location" className="input" placeholder={zone === "countrywide" ? "Town and courier office, e.g. Nakuru, Kenyatta Ave" : "Estate, building, landmark"} required aria-invalid={!!fe.location} />
            <Err msg={fe.location} />
          </div>
          <div className="mt-4">
            <label className="label" htmlFor="notes">Notes for the rider <span className="font-normal text-ink-soft">(optional)</span></label>
            <textarea id="notes" name="notes" className="input" rows={3} placeholder="e.g. Call when you’re at the gate, leave with the watchman" />
          </div>
        </Section>

        <Section n={4} title="Payment">
          <div className="grid gap-2.5">
            {payments.map((p, i) => (
              <label key={p.id} className="flex items-start gap-3 rounded-2xl p-4 ring-2 ring-line bg-cream cursor-pointer has-[:checked]:ring-plum has-[:checked]:bg-lilac-soft transition-colors">
                <input type="radio" name="payment" value={p.id} defaultChecked={i === 0} className="accent-plum size-4 mt-1" />
                <span>
                  <span className="block font-semibold">{p.label}</span>
                  <span className="text-sm text-ink-soft">{p.note}</span>
                </span>
              </label>
            ))}
          </div>
          <Err msg={fe.payment} />
        </Section>
      </div>

      <aside className="rounded-2xl bg-white ring-1 ring-line p-6 lg:sticky lg:top-24">
        <h2 className="text-xl font-bold">Order summary</h2>
        <ul className="mt-4 space-y-3">
          {lines.map((l) => (
            <li key={l.id} className="flex gap-3 items-center">
              <div className="relative size-14 shrink-0 rounded-xl bg-cream ring-1 ring-line overflow-hidden">
                <ProductImage src={l.image} alt="" className="size-full object-contain p-1" />
                <span className="absolute -top-0 -right-0 min-w-5 h-5 px-1 rounded-bl-lg bg-ink text-cream text-[11px] font-bold grid place-items-center">{l.qty}</span>
              </div>
              <span className="flex-1 text-sm font-medium line-clamp-2">{l.name}</span>
              <span className="text-sm font-semibold whitespace-nowrap">{kes(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[15px]">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{kes(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Delivery</dt><dd>{fee ? kes(fee) : "Free"}</dd></div>
          <div className="flex justify-between"><dt>Disguise</dt><dd className="text-right">{option ? `${option.icon} ${option.name}` : "📦 Plain box"}</dd></div>
          <div className="flex justify-between border-t border-line pt-3 text-lg font-bold"><dt>Total</dt><dd>{kes(subtotal + fee)}</dd></div>
        </dl>
        {state.error && <p className="mt-4 rounded-2xl bg-cherry/10 p-3 text-sm font-medium text-cherry" role="alert">{state.error}</p>}
        <button className="btn btn-primary w-full mt-5 hidden lg:flex" disabled={pending}>{pending ? "Placing order…" : `Place order · ${kes(subtotal + fee)}`}</button>
        <p className="mt-3 text-xs text-ink-soft text-center">By ordering you confirm you are 18 or older.</p>
      </aside>

      <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-cream/95 backdrop-blur border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button className="btn btn-primary w-full" disabled={pending}>{pending ? "Placing order…" : `Place order · ${kes(subtotal + fee)}`}</button>
      </div>
    </form>
  );
}
