"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./cart";
import { CheckIcon } from "./icons";

export function AddToCart({ product }: { product: { id: number; slug: string; name: string; price: number; image: string | null; stock: number } }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (product.stock <= 0) return <button className="btn btn-ghost w-full" disabled>Sold out</button>;
  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex items-center rounded-full ring-1 ring-ink/15 bg-white">
          <button type="button" className="size-12 text-xl active:scale-90" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
          <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
          <button type="button" className="size-12 text-xl active:scale-90" onClick={() => setQty((q) => Math.min(product.stock, 20, q + 1))} aria-label="Increase quantity">+</button>
        </div>
        <button
          type="button"
          className="btn btn-primary flex-1"
          onClick={() => {
            const { stock: _s, ...line } = product;
            add(line, qty);
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
        >
          {added ? <><CheckIcon /> Added</> : "Add to bag"}
        </button>
      </div>
      {added && (
        <Link href="/cart" className="btn btn-hot w-full rise">View bag & check out</Link>
      )}
    </div>
  );
}
