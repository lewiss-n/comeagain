"use client";
import { useState } from "react";
import { ProductImage } from "./product-image";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="aspect-square rounded-2xl bg-white ring-1 ring-line overflow-hidden">
        <ProductImage src={images[i] ?? null} alt={alt} priority className="size-full object-contain p-6" />
      </div>
      {images.length > 1 && (
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, k) => (
            <button key={src + k} onClick={() => setI(k)} aria-label={`Image ${k + 1}`}
              className={`size-20 shrink-0 rounded-2xl bg-white overflow-hidden ring-2 transition-colors ${k === i ? "ring-plum" : "ring-transparent"}`}>
              <ProductImage src={src} alt="" className="size-full object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
