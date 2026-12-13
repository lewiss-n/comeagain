"use client";
import { useActionState, useState } from "react";
import { saveProduct, type FormState } from "../../actions";
import type { Category, Product } from "@/lib/store";

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProduct, {});
  const [previews, setPreviews] = useState<string[]>([]);
  return (
    <form action={action} className="space-y-5">
      {product && <input type="hidden" name="id" value={product.id} />}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2"><label className="label" htmlFor="name">Product name</label><input id="name" name="name" className="input" defaultValue={product?.name} required /></div>
        <div><label className="label" htmlFor="brand">Brand</label><input id="brand" name="brand" className="input" defaultValue={product?.brand} /></div>
        <div>
          <label className="label" htmlFor="category_id">Category</label>
          <select id="category_id" name="category_id" className="input" defaultValue={product?.category_id ?? ""}>
            <option value="">Uncategorised</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div><label className="label" htmlFor="price">Price (KES)</label><input id="price" name="price" className="input" inputMode="numeric" defaultValue={product?.price} required /></div>
        <div><label className="label" htmlFor="compare_at">“Was” price (KES, optional)</label><input id="compare_at" name="compare_at" className="input" inputMode="numeric" defaultValue={product?.compare_at ?? ""} /></div>
        <div><label className="label" htmlFor="stock">Stock</label><input id="stock" name="stock" type="number" min={0} className="input" defaultValue={product?.stock ?? 10} required /></div>
        <div><label className="label" htmlFor="slug">Link name (slug)</label><input id="slug" name="slug" className="input" defaultValue={product?.slug} placeholder="generated from the name" /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="summary">Short summary</label><textarea id="summary" name="summary" className="input" rows={2} defaultValue={product?.summary} /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="description">Full description</label><textarea id="description" name="description" className="input" rows={6} defaultValue={product?.description} /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="features">Key features <span className="font-normal text-ink-soft">(one per line)</span></label><textarea id="features" name="features" className="input" rows={4} defaultValue={product?.features} /></div>
      </div>

      <div className="rounded-2xl bg-cream ring-1 ring-line p-4">
        <label className="label" htmlFor="images">Upload images</label>
        <input id="images" name="images" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" multiple
          className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-plum file:px-4 file:py-2.5 file:font-semibold file:text-cream"
          onChange={(e) => setPreviews(Array.from(e.target.files ?? []).map((f) => URL.createObjectURL(f)))} />
        {previews.length > 0 && (
          <div className="mt-3 flex gap-2 flex-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {previews.map((src) => <img key={src} src={src} alt="" className="size-20 rounded-xl object-cover ring-1 ring-line" />)}
          </div>
        )}
        <p className="mt-2 text-sm text-ink-soft">JPG, PNG, WEBP, AVIF or GIF, up to 8 MB each. Square images on a light background look best.</p>
        <label className="label mt-4" htmlFor="image_url">…or add an image link</label>
        <input id="image_url" name="image_url" className="input" placeholder="https://…" />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 font-medium"><input type="checkbox" name="active" defaultChecked={product ? !!product.active : true} className="accent-plum size-5" /> Visible in store</label>
        <label className="flex items-center gap-2 font-medium"><input type="checkbox" name="featured" defaultChecked={!!product?.featured} className="accent-plum size-5" /> Feature on homepage</label>
      </div>

      {(state.error || state.ok) && <p className={`text-sm font-medium ${state.error ? "text-cherry" : "text-plum"}`} role="status">{state.error ?? state.ok}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? "Saving…" : product ? "Save changes" : "Create product"}</button>
    </form>
  );
}
