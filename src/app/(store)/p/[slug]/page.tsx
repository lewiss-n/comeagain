import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getProductImages, listProducts } from "@/lib/store";
import { kes } from "@/lib/format";
import { Gallery } from "@/components/gallery";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { BoxIcon, CheckIcon, LockIcon, ScooterIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const p = getProductBySlug((await params).slug);
  return p ? { title: p.name, description: p.summary } : { title: "Not found" };
}

export default async function ProductPage({ params }: PageProps<"/p/[slug]">) {
  const p = getProductBySlug((await params).slug);
  if (!p) notFound();
  const images = getProductImages(p.id).map((i) => i.url);
  const features = p.features.split("\n").map((f) => f.trim()).filter(Boolean);
  const related = p.category_slug ? listProducts({ category: p.category_slug, limit: 5 }).filter((r) => r.id !== p.id).slice(0, 4) : [];
  const sale = p.compare_at && p.compare_at > p.price;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 sm:pt-10">
      <nav className="text-sm text-ink-soft flex gap-2" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-plum">Shop</Link>
        {p.category_slug && <><span>/</span><Link href={`/shop/${p.category_slug}`} className="hover:text-plum">{p.category_name}</Link></>}
      </nav>
      <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Gallery images={images} alt={p.name} />
        <div className="lg:pt-4">
          {p.brand && <p className="text-sm font-semibold text-plum">{p.brand}</p>}
          <h1 className="mt-2 text-[1.75rem] sm:text-5xl font-extrabold leading-[1.05]">{p.name}</h1>
          <p className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold">{kes(p.price)}</span>
            {sale && <span className="text-lg text-ink-soft line-through">{kes(p.compare_at!)}</span>}
          </p>
          <p className="mt-4 text-lg text-ink-soft leading-relaxed">{p.summary}</p>
          {features.length > 0 && (
            <ul className="mt-6 grid sm:grid-cols-2 gap-2">
              {features.map((f) => (
                <li key={f} className="flex gap-2 items-start"><CheckIcon className="size-5 text-plum shrink-0 mt-0.5" />{f}</li>
              ))}
            </ul>
          )}
          <div className="mt-8"><AddToCart product={{ id: p.id, slug: p.slug, name: p.name, price: p.price, image: p.image, stock: p.stock }} /></div>
          <div className="mt-8 rounded-2xl bg-sand p-5 space-y-3 text-[15px]">
            <p className="flex gap-3"><BoxIcon className="size-5 text-plum shrink-0" /> Plain box, no shop name. You can pick a sticker at checkout.</p>
            <p className="flex gap-3"><ScooterIcon className="size-5 text-plum shrink-0" /> Same-day in Nairobi, 1–3 days countrywide.</p>
            <p className="flex gap-3"><LockIcon className="size-5 text-plum shrink-0" /> Your M-Pesa message shows a neutral name.</p>
          </div>
          {p.description && p.description !== p.summary && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="text-xl font-bold">Details</h2>
              <div className="mt-3 space-y-3 text-ink-soft leading-relaxed whitespace-pre-line">{p.description}</div>
            </div>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="pt-14 sm:pt-20">
          <h2 className="text-2xl sm:text-3xl font-bold">More from {p.category_name}</h2>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-8">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
