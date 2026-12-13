export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold tracking-tight leading-none ${className}`} style={{ fontVariationSettings: '"wdth" 85' }}>
      come <span className="serif-accent font-normal text-plum">again</span>
      <span className="text-cherry">.</span>
    </span>
  );
}
