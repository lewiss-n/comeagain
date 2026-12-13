import type { Metadata } from "next";
import Link from "next/link";
import { listDisguises } from "@/lib/store";
import { DELIVERY_ZONES, FREE_DELIVERY_OVER, site } from "@/lib/config";
import { kes } from "@/lib/format";

export const metadata: Metadata = { title: "Delivery & privacy", description: "How Come Again packs and delivers your order across Kenya, and what we do with your details." };

export default function DiscreetPage() {
  const options = listDisguises().flatMap((t) => t.options);
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-8 sm:pt-12">
      <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.02]">Delivery & privacy</h1>
      <p className="mt-4 text-[17px] sm:text-lg text-ink-soft leading-relaxed max-w-2xl">
        Here’s exactly what happens after you order, so there are no surprises at the gate.
      </p>

      <section className="mt-10 space-y-6 text-[17px] leading-relaxed">
        <div>
          <h2 className="text-xl font-bold">How we pack it</h2>
          <p className="mt-1 text-ink-soft">
            Every order goes in a plain brown box with no logo and no product names. We wrap the toy inside so nothing moves around.
            The sender on the label is “CA Supplies”.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold">Who brings it</h2>
          <p className="mt-1 text-ink-soft">
            In Nairobi, one of our riders brings it the same day or the next. They only know the box and where to drop it, and they
            call when they’re close so you can come out yourself. Outside Nairobi we send it by courier and you pick it up at their office.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold">Paying</h2>
          <p className="mt-1 text-ink-soft">
            Pay the rider by M-Pesa when the parcel arrives, or pay by Paybill first. Your M-Pesa message shows a neutral business name.
          </p>
        </div>
      </section>

      {options.length > 0 && (
        <section id="disguise" className="mt-14 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Parcel stickers</h2>
          <p className="mt-2 text-ink-soft max-w-xl">Pick one at checkout and we put it on the box. Or skip it and get a plain box.</p>
          <ul className="mt-6 grid grid-cols-2 min-[400px]:grid-cols-3 md:grid-cols-5 gap-2.5">
            {options.map((o) => (
              <li key={o.id} className="flex flex-col items-center gap-2 rounded-2xl bg-white ring-1 ring-line px-2 py-5 text-center">
                <span className="text-5xl leading-none" aria-hidden>{o.icon}</span>
                <span className="font-semibold leading-tight">{o.name}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-14">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Delivery times and fees</h2>
        <div className="mt-5 rounded-2xl bg-white ring-1 ring-line divide-y divide-line">
          {DELIVERY_ZONES.map((z) => (
            <div key={z.id} className="p-4 sm:p-5 grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_7rem] gap-x-4 gap-y-0.5 items-baseline">
              <p className="font-semibold">{z.label}</p>
              <p className="font-bold text-right sm:order-last">{z.fee ? kes(z.fee) : "Free"}</p>
              <p className="text-ink-soft text-sm sm:text-base">{z.eta}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-soft">Delivery is free on orders over {kes(FREE_DELIVERY_OVER)}.</p>
      </section>

      <section id="privacy" className="mt-14 scroll-mt-24 rounded-2xl bg-ink text-cream p-6 sm:p-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold">Your details</h2>
        <ul className="mt-5 space-y-3 text-cream/85 leading-relaxed list-disc pl-5">
          <li>You don’t need an account, and we don’t build a profile of what you buy.</li>
          <li>We ask for a name (a nickname is fine), a phone number and where to deliver. That’s it.</li>
          <li>We won’t send you promo SMS unless you ask.</li>
          <li>Only the rider delivering your parcel sees your number and location.</li>
          <li>Our visitor stats are counted on our own server. No Google, no Facebook pixel, no cookies.</li>
        </ul>
        <div className="mt-7 flex flex-col min-[400px]:flex-row gap-3">
          <Link href="/shop" className="btn bg-cream text-ink hover:bg-sand">Go to the shop</Link>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="btn ring-1 ring-cream/30 text-cream hover:bg-cream/10">WhatsApp us</a>
        </div>
      </section>
    </div>
  );
}
