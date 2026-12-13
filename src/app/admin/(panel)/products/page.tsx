import Link from "next/link";
import { listProducts } from "@/lib/store";
import { kes } from "@/lib/format";
import { ProductImage } from "@/components/product-image";
import { Card, PageTitle } from "../ui";

export default async function ProductsPage({ searchParams }: PageProps<"/admin/products">) {
  const q = (await searchParams).q;
  const products = listProducts({ includeInactive: true, q: typeof q === "string" && q ? q : undefined, sort: "name" });
  return (
    <>
      <PageTitle action={<Link href="/admin/products/new" className="btn btn-primary">Add product</Link>}>Products</PageTitle>
      <form className="mb-4"><input name="q" defaultValue={typeof q === "string" ? q : ""} placeholder="Search products…" className="input max-w-sm" type="search" /></form>
      <Card className="divide-y divide-line">
        {products.map((p) => (
          <Link key={p.id} href={`/admin/products/${p.id}`} className="flex items-center gap-4 p-3 sm:p-4 hover:bg-cream">
            <div className="size-14 shrink-0 rounded-xl bg-cream ring-1 ring-line overflow-hidden">
              <ProductImage src={p.image} alt="" className="size-full object-contain p-1" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{p.name}</p>
              <p className="text-sm text-ink-soft truncate">{p.brand} · {p.category_name ?? "Uncategorised"}</p>
            </div>
            <div className="text-right text-sm">
              <p className="font-semibold">{kes(p.price)}</p>
              <p className={p.stock <= 3 ? "text-cherry font-semibold" : "text-ink-soft"}>{p.stock} in stock</p>
            </div>
            {!p.active && <span className="rounded-full bg-ink/10 px-2 py-1 text-xs font-bold">Hidden</span>}
          </Link>
        ))}
        {!products.length && <p className="p-6 text-ink-soft">No products yet.</p>}
      </Card>
    </>
  );
}
