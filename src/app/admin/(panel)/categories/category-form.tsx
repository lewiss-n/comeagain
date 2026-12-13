"use client";
import { useActionState } from "react";
import { saveCategory, type FormState } from "../../actions";

type Cat = { id: number; name: string; slug: string; tagline: string; sort: number };

export function CategoryForm({ cat }: { cat?: Cat }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveCategory, {});
  return (
    <form action={action} className="grid sm:grid-cols-[1fr_1fr_2fr_80px_auto] gap-3 items-end">
      {cat && <input type="hidden" name="id" value={cat.id} />}
      <div><label className="label">Name</label><input name="name" className="input" defaultValue={cat?.name} required /></div>
      <div><label className="label">Slug</label><input name="slug" className="input" defaultValue={cat?.slug} placeholder="auto" /></div>
      <div><label className="label">Tagline</label><input name="tagline" className="input" defaultValue={cat?.tagline} /></div>
      <div><label className="label">Order</label><input name="sort" type="number" className="input" defaultValue={cat?.sort ?? 0} /></div>
      <button className="btn btn-primary" disabled={pending}>{cat ? "Save" : "Add"}</button>
      {(state.error || state.ok) && (
        <p className={`sm:col-span-5 text-sm font-medium ${state.error ? "text-cherry" : "text-plum"}`}>{state.error ?? state.ok}</p>
      )}
    </form>
  );
}
