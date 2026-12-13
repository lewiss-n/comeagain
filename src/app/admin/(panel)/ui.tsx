export function PageTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold">{children}</h1>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white ring-1 ring-line ${className}`}>{children}</div>;
}

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-tangerine/15 text-[#9a5300]",
  paid: "bg-lilac-soft text-plum",
  packed: "bg-blush/20 text-[#a3204f]",
  dispatched: "bg-plum text-cream",
  delivered: "bg-[#e3f3e6] text-[#1f6b33]",
  cancelled: "bg-ink/10 text-ink-soft",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${STATUS_STYLES[status] ?? "bg-ink/10"}`}>{status}</span>;
}
