"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { useCart } from "./cart";

type NavCat = { name: string; slug: string };

export function Header({ categories }: { categories: NavCat[] }) {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <p className="bg-ink text-cream text-center text-[13px] font-medium px-4 py-2">
        Free delivery on orders over KES 10,000
      </p>
      <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md border-b border-line/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center gap-4">
          <button className="lg:hidden -ml-2 p-2 rounded-full active:scale-95" onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </button>
          <Link href="/" className="text-[26px]" aria-label="Come Again home">
            <Logo />
          </Link>
          <nav className="hidden lg:flex items-center gap-1 ml-6 text-[15px] font-medium">
            <Link href="/shop" className="px-3 py-2 rounded-full hover:bg-white">Shop all</Link>
            {categories.slice(0, 5).map((c) => (
              <Link key={c.slug} href={`/shop/${c.slug}`} className="px-3 py-2 rounded-full hover:bg-white">{c.name}</Link>
            ))}
            <Link href="/discreet-delivery" className="px-3 py-2 rounded-full hover:bg-white">Delivery</Link>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Link href="/shop?focus=search" className="p-2.5 rounded-full hover:bg-white" aria-label="Search">
              <SearchIcon />
            </Link>
            <Link href="/cart" className="relative p-2.5 rounded-full hover:bg-white" aria-label={`Cart, ${count} items`}>
              <BagIcon />
              {ready && count > 0 && (
                <span className="absolute top-1 right-0.5 min-w-5 h-5 px-1 rounded-full bg-cherry text-cream text-[11px] font-bold grid place-items-center">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ease-out-soft ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
        <div
          className={`absolute inset-y-0 left-0 w-[86%] max-w-sm bg-cream p-6 flex flex-col transition-transform duration-200 ease-out-soft ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between">
            <Logo className="text-2xl" />
            <button onClick={() => setOpen(false)} className="p-2 -mr-2" aria-label="Close menu"><CloseIcon /></button>
          </div>
          <nav className="mt-8 flex flex-col text-2xl font-display font-semibold">
            <Link href="/shop" className="py-2.5 border-b border-line">Shop all</Link>
            {categories.map((c) => (
              <Link key={c.slug} href={`/shop/${c.slug}`} className="py-2.5 border-b border-line">{c.name}</Link>
            ))}
            <Link href="/discreet-delivery" className="py-2.5">Delivery & privacy</Link>
          </nav>
          <p className="mt-auto text-sm text-ink-soft">Adults 18+ only.</p>
        </div>
      </div>
    </>
  );
}
