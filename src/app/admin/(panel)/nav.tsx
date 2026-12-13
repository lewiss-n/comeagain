"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  ["/admin", "Overview"],
  ["/admin/analytics", "Visitors"],
  ["/admin/orders", "Orders"],
  ["/admin/products", "Products"],
  ["/admin/categories", "Categories"],
  ["/admin/disguises", "Disguises"],
];

export function AdminNav({ horizontal = false }: { horizontal?: boolean }) {
  const path = usePathname();
  return (
    <nav className={horizontal ? "flex gap-1 py-2" : "flex flex-col gap-1"}>
      {ITEMS.map(([href, label]) => {
        const on = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return (
          <Link key={href} href={href}
            className={`rounded-xl px-3 py-2 text-[15px] font-medium whitespace-nowrap transition-colors ${on ? "bg-cream text-ink" : "text-cream/80 hover:bg-cream/10"}`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
