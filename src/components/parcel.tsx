"use client";
import { useEffect, useState } from "react";

export type ParcelSticker = { icon: string; name: string; theme: string; code: string };

/** A kraft parcel with a disguise sticker. Cycles through stickers when `cycle` is set. */
export function Parcel({ stickers, cycle = false, className = "" }: { stickers: ParcelSticker[]; cycle?: boolean; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!cycle || stickers.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % stickers.length), 2200);
    return () => clearInterval(t);
  }, [cycle, stickers.length]);
  const s = stickers[i % Math.max(stickers.length, 1)];
  return (
    <div className={`relative aspect-[5/4] w-full ${className}`}>
      <div className="absolute inset-0 rounded-[26px] bg-[#d9b78c] shadow-[0_30px_60px_-30px_rgba(43,27,23,0.55)] overflow-hidden">
        <div className="absolute inset-0 opacity-30 mix-blend-multiply"
          style={{ backgroundImage: "repeating-linear-gradient(115deg, transparent 0 6px, rgba(90,60,30,.12) 6px 7px)" }} />
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[16%] bg-[#c9a170]/70" />
        <div className="absolute left-5 top-5 rounded-md bg-white/85 px-3 py-2 text-[10px] leading-tight font-mono text-ink/80 shadow-sm">
          <div>TO: ████ ████</div>
          <div>FROM: CA Supplies Ltd</div>
        </div>
      </div>
      {s && (
        <div key={s.code} className="rise absolute right-[8%] bottom-[12%] w-[52%] -rotate-6 rounded-2xl bg-cream p-3 sm:p-4 shadow-xl ring-1 ring-ink/10">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl leading-none">{s.icon}</span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-plum truncate">{s.theme}</p>
              <p className="font-display font-bold text-lg sm:text-xl leading-tight truncate">{s.name}</p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-dashed border-ink/20 pt-2 text-[10px] font-mono text-ink-soft">
            <span>HANDLE WITH CARE</span>
            <span>{s.code}</span>
          </div>
        </div>
      )}
    </div>
  );
}
