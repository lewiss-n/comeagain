import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Logo } from "@/components/logo";
import { logout } from "../actions";
import { AdminNav } from "./nav";
import { DemoBanner } from "@/components/demo-banner";

export const metadata = { robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="print:hidden bg-ink text-cream lg:min-h-dvh lg:sticky lg:top-0 lg:h-dvh flex lg:flex-col">
        <div className="flex items-center justify-between w-full lg:block px-4 lg:px-6 py-4 lg:py-6">
          <Link href="/admin"><Logo className="text-2xl text-cream" /></Link>
          <p className="hidden lg:block mt-1 text-xs uppercase tracking-[0.16em] text-lilac">Admin</p>
          <div className="lg:hidden flex gap-2">
            <Link href="/" className="btn btn-sm bg-cream/10 text-cream" target="_blank">Store</Link>
            <form action={logout}><button className="btn btn-sm bg-cream/10 text-cream">Log out</button></form>
          </div>
        </div>
        <div className="hidden lg:flex flex-col flex-1 px-3">
          <AdminNav />
          <div className="mt-auto p-3 space-y-2">
            <Link href="/" className="block text-sm text-cream/70 hover:text-cream" target="_blank">View store ↗</Link>
            <form action={logout}><button className="text-sm text-cream/70 hover:text-cream">Log out</button></form>
          </div>
        </div>
      </aside>
      <div className="print:hidden lg:hidden sticky top-0 z-30 bg-ink border-t border-cream/10 px-2 overflow-x-auto no-scrollbar"><AdminNav horizontal /></div>
      <div className="min-w-0">
        <DemoBanner admin />
        <main className="px-4 sm:px-8 py-8 max-w-6xl w-full">{children}</main>
      </div>
    </div>
  );
}
