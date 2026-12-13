import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, getProductImages, listCategories } from "@/lib/store";
import { ProductImage } from "@/components/product-image";
import { deleteImage, deleteProduct, makeCover } from "../../../actions";
import { Card, PageTitle } from "../../ui";
import { ProductForm } from "../product-form";

export default async function EditProduct({ params, searchParams }: PageProps<"/admin/products/[id]">) {
  const p = getProductById(Number((await params).id));
  if (!p) notFound();
  const created = (await searchParams).created;
  const images = getProductImages(p.id);
  return (
    <>
      <Link href="/admin/products" className="text-sm text-ink-soft hover:text-plum">← Products</Link>
      <PageTitle action={p.active ? <Link href={`/p/${p.slug}`} target="_blank" className="btn btn-ghost btn-sm">View in store ↗</Link> : null}>{p.name}</PageTitle>
      {created && <p className="mb-4 rounded-2xl bg-lilac-soft p-3 font-medium text-plum">Product created.</p>}

      <Card className="p-5 sm:p-7 mb-4">
        <h2 className="font-bold text-lg">Images</h2>
        {images.length ? (
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-5 gap-3">
            {images.map((img, i) => (
              <div key={img.id} className="space-y-2">
                <div className={`aspect-square rounded-2xl bg-cream overflow-hidden ring-2 ${i === 0 ? "ring-plum" : "ring-line"}`}>
                  <ProductImage src={img.url} alt="" className="size-full object-contain p-1.5" />
                </div>
                <div className="flex justify-between text-xs font-medium">
                  {i === 0 ? <span className="text-plum">Cover</span> : (
                    <form action={makeCover}><input type="hidden" name="image_id" value={img.id} /><button className="hover:text-plum underline">Make cover</button></form>
                  )}
                  <form action={deleteImage}><input type="hidden" name="image_id" value={img.id} /><button className="text-ink-soft hover:text-cherry underline">Remove</button></form>
                </div>
              </div>
            ))}
          </div>
        ) : <p className="mt-2 text-ink-soft">No images yet. Upload some below.</p>}
      </Card>

      <Card className="p-5 sm:p-7"><ProductForm product={p} categories={listCategories()} /></Card>

      <form action={deleteProduct} className="mt-6">
        <input type="hidden" name="id" value={p.id} />
        <button className="text-sm font-medium text-cherry underline underline-offset-4">Delete this product permanently</button>
      </form>
      <p className="mt-1 text-sm text-ink-soft">Tip: untick “Visible in store” to hide a product without losing it.</p>
    </>
  );
}
