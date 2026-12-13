import Link from "next/link";
import { listCategories, listDisguises, listProducts } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { ArrowIcon } from "@/components/icons";
import { FREE_DELIVERY_OVER, site } from "@/lib/config";
import { kes } from "@/lib/format";

const FAQ: [string, string][] = [
  ["Will the rider know what’s inside?", "No. Everything goes in a plain brown box with no shop name on it. If you picked a sticker at checkout, that’s all anyone sees."],
  ["Can I pay when it arrives?", "Yes. In Nairobi you can pay the rider by M-Pesa when the parcel gets to you. You can also pay by Paybill before we dispatch."],
  ["Do you deliver outside Nairobi?", "Yes, we send by courier to any town in Kenya. It usually takes 1 to 3 days and you collect from the courier office."],
  ["What name shows on my M-Pesa message?", "A neutral business name. Nothing about toys."],
];

export default function Home() {
  const allFeatured = listProducts({ featured: true, limit: 8 });
  // Keep the grid full on desktop (rows of 4).
  const featured = allFeatured.slice(0, allFeatured.length >= 8 ? 8 : 4);
  const shown = new Set(featured.map((p) => p.id));
  const latest = listProducts({ sort: "new", limit: 20 }).filter((p) => !shown.has(p.id)).slice(0, 10);
  const categories = listCategories().filter((c) => (c.product_count ?? 0) > 0);
  const disguises = listDisguises().flatMap((t) => t.options.slice(0, 2)).slice(0, 8);
  const heroPicks = (allFeatured.length >= 3 ? allFeatured : [...allFeatured, ...latest]).filter((p) => p.image).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 pb-12 sm:pt-12 lg:pt-16 grid gap-8 lg:gap-14 lg:grid-cols-[1fr_1.05fr] items-center">
        <div>
          <h1 className="text-[clamp(2.4rem,8.5vw,4.75rem)] font-extrabold leading-[0.95]">
            Adult toys, delivered in a plain box<span className="text-cherry">.</span>
          </h1>
          <p className="mt-5 max-w-md text-[17px] sm:text-lg text-ink-soft leading-relaxed">
            We’re a small shop in Nairobi. Order here or on WhatsApp, pay with M-Pesa, and get it the same day in Nairobi
            or by courier anywhere else in Kenya.
          </p>
          <div className="mt-7 flex flex-col min-[400px]:flex-row gap-3">
            <Link href="/shop" className="btn btn-primary">Shop now <ArrowIcon /></Link>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="btn btn-ghost">Order on WhatsApp</a>
          </div>
        </div>

        {heroPicks.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {heroPicks.map((p, i) => (
              <Link key={p.id} href={`/p/${p.slug}`}
                className={`group relative overflow-hidden rounded-2xl bg-white ring-1 ring-line ${i === 0 ? "row-span-2" : ""}`}>
                <div className={i === 0 ? "aspect-[3/4] h-full" : "aspect-square"}>
                  <ProductImage src={p.image} alt={p.name} priority
                    className="size-full object-contain p-4 sm:p-6 transition-transform duration-300 ease-out-soft group-hover:scale-[1.03]" />
                </div>
                <div className="absolute left-2 bottom-2 sm:left-3 sm:bottom-3 max-w-[calc(100%-1rem)] rounded-lg bg-cream/95 px-2.5 py-1.5 text-[13px] sm:text-sm leading-tight">
                  <span className={`font-semibold line-clamp-1 ${i === 0 ? "" : "hidden sm:block"}`}>{p.name}</span>
                  <span className="font-bold whitespace-nowrap">{kes(p.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Facts */}
      <section className="border-y border-line bg-white">
        <ul className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-wrap gap-x-6 gap-y-1.5 text-[15px] font-medium">
          <li>No shop name on the box</li>
          <li>Same day in Nairobi</li>
          <li>Pay the rider by M-Pesa</li>
          <li>Free delivery over {kes(FREE_DELIVERY_OVER)}</li>
        </ul>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16">
          <h2 className="text-2xl sm:text-3xl font-bold">Shop by category</h2>
          <div className="no-scrollbar mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-4 lg:grid-cols-7 gap-3 overflow-x-auto snap-x scroll-px-4 sm:scroll-px-6">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop/${c.slug}`}
                className="group snap-start shrink-0 w-[38%] min-[400px]:w-[30%] sm:w-auto">
                <div className="aspect-square rounded-2xl bg-white ring-1 ring-line overflow-hidden">
                  <ProductImage src={c.image ?? null} alt="" className="size-full object-contain p-3 transition-transform duration-300 ease-out-soft group-hover:scale-[1.04]" />
                </div>
                <p className="mt-2 font-semibold leading-tight group-hover:text-plum">{c.name}</p>
                <p className="text-sm text-ink-soft">{c.product_count} items</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Best sellers */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-20">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold">Best sellers</h2>
            <Link href="/shop" className="inline-flex items-center gap-1 font-semibold text-plum">See all <ArrowIcon /></Link>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-8">
            {featured.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      )}

      {/* Disguise */}
      <section className="mt-16 sm:mt-24 bg-plum text-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 grid gap-8 lg:grid-cols-[1fr_1.2fr] items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.02]">Make your parcel look like something else</h2>
            <p className="mt-4 max-w-md text-cream/85 text-[17px] leading-relaxed">
              At checkout you pick a sticker and we put it on the box. The watchman sees mangoes. Your flatmate sees brake pads.
            </p>
            <Link href="/discreet-delivery" className="btn mt-6 bg-cream text-plum hover:bg-sand">How delivery works</Link>
          </div>
          {disguises.length > 0 && (
            <ul className="grid grid-cols-2 min-[400px]:grid-cols-4 gap-2.5">
              {disguises.map((o) => (
                <li key={o.id} className="flex flex-col items-center gap-2 rounded-2xl bg-cream/10 px-2 py-4 text-center">
                  <span className="text-4xl leading-none" aria-hidden>{o.icon}</span>
                  <span className="text-sm font-semibold leading-tight">{o.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* New in */}
      {latest.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 sm:pt-20">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold">Just arrived</h2>
            <Link href="/shop" className="inline-flex items-center gap-1 font-semibold text-plum">See all <ArrowIcon /></Link>
          </div>
          <div className="no-scrollbar mt-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 flex gap-3 sm:gap-4 overflow-x-auto snap-x scroll-px-4 sm:scroll-px-6 pb-2">
            {latest.map((p) => (
              <div key={p.id} className="snap-start shrink-0 w-[44%] min-[400px]:w-[40%] sm:w-[30%] md:w-[23%] lg:w-[18%]">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 pt-14 sm:pt-20">
        <h2 className="text-2xl sm:text-3xl font-bold">Questions people ask us</h2>
        <div className="mt-5 divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[17px]">
                {q}<span className="text-2xl leading-none text-plum transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-2 text-ink-soft leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-5 text-ink-soft">
          Something else? <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" className="font-semibold text-plum underline underline-offset-4">WhatsApp us</a>, we reply Monday to Saturday, 9am to 8pm.
        </p>
      </section>
    </>
  );
}
