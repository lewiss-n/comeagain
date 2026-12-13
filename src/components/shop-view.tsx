import Link from "next/link";
import { listCategories, listProducts } from "@/lib/store";
import { ProductCard } from "./product-card";
import { SearchIcon } from "./icons";

const SORTS = [
  ["", "Recommended"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["name", "Name"],
];

export function ShopView({ category, q, sort, focus }: { category?: { slug: string; name: string; tagline: string }; q?: string; sort?: string; focus?: boolean }) {
  const products = listProducts({ category: category?.slug, q: q?.trim() || undefined, sort });
  const categories = listCategories();
  const action = category ? `/shop/${category.slug}` : "/shop";
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 sm:pt-10">
      <h1 className="text-3xl sm:text-5xl font-extrabold">
        {category ? category.name : "All products"}
      </h1>
      {category?.tagline && <p className="mt-2 text-lg text-ink-soft">{category.tagline}</p>}

      <form action={action} className="mt-8 flex flex-col sm:flex-row gap-3">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <SearchIcon className="size-5 absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input name="q" defaultValue={q} placeholder="Search toys, brands…" className="input pl-11" autoFocus={focus} type="search" />
        </label>
        <div className="flex gap-3">
          <select name="sort" defaultValue={sort ?? ""} className="input sm:w-56" aria-label="Sort">
            {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <button className="btn btn-primary shrink-0">Go</button>
        </div>
      </form>

      <nav className="no-scrollbar mt-5 -mx-4 px-4 flex gap-2 overflow-x-auto" aria-label="Categories">
        <Link href="/shop" className="chip shrink-0" aria-current={!category ? "page" : undefined}>All</Link>
        {categories.map((c) => (
          <Link key={c.id} href={`/shop/${c.slug}`} className="chip shrink-0" aria-current={category?.slug === c.slug ? "page" : undefined}>
            {c.name}
          </Link>
        ))}
      </nav>

      <p className="mt-6 text-sm text-ink-soft">{products.length} {products.length === 1 ? "product" : "products"}{q ? ` for “${q}”` : ""}</p>
      {products.length ? (
        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-8">
          {products.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl bg-white ring-1 ring-line p-10 text-center">
          <p className="font-display text-2xl font-bold">Nothing found</p>
          <p className="mt-2 text-ink-soft">Try a different word, or WhatsApp us and we’ll tell you what we have.</p>
          <Link href="/shop" className="btn btn-primary mt-6">Shop all</Link>
        </div>
      )}
    </div>
  );
}
