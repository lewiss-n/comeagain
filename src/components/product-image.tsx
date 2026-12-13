"use client";
import { useEffect, useRef, useState } from "react";

/** Plain <img> with a branded fallback when the image is missing or fails to load. */
export function ProductImage({ src, alt, className = "", priority = false }: { src: string | null; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // An image can fail before React hydrates, in which case onError never fires.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);
  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-lilac-soft/60 ${className}`} role="img" aria-label={alt}>
        <span className="font-display text-3xl font-extrabold text-plum/25">ca.</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async"
      referrerPolicy="no-referrer" onError={() => setFailed(true)} />
  );
}
