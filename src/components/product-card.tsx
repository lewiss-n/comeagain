import Link from "next/link";
import { kes } from "@/lib/format";
import type { Product } from "@/lib/store";
import { ProductImage } from "./product-image";

export function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  const sale = p.compare_at && p.compare_at > p.price;
  return (
    <Link href={`/p/${p.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white ring-1 ring-line">
        <ProductImage src={p.image} alt={p.name} priority={priority}
          className="size-full object-contain p-3 sm:p-4 transition-transform duration-300 ease-out-soft group-hover:scale-[1.04]" />
        {sale ? (
          <span className="absolute left-3 top-3 rounded-full bg-cherry px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cream">Sale</span>
        ) : null}
        {p.stock <= 0 && (
          <span className="absolute inset-x-3 bottom-3 rounded-full bg-ink/85 py-1.5 text-center text-xs font-semibold text-cream">Sold out</span>
        )}
      </div>
      <div className="mt-3 px-1">
        {p.brand && <p className="text-xs text-ink-soft">{p.brand}</p>}
        <h3 className="mt-0.5 font-sans font-semibold leading-snug text-[15px] line-clamp-2 group-hover:text-plum transition-colors">{p.name}</h3>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="font-bold">{kes(p.price)}</span>
          {sale && <span className="text-sm text-ink-soft line-through">{kes(p.compare_at!)}</span>}
        </p>
      </div>
    </Link>
  );
}
