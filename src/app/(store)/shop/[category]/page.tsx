import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/shop-view";
import { getCategory } from "@/lib/store";

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const c = getCategory((await params).category);
  return { title: c?.name ?? "Shop" };
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/shop/[category]">) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const sp = await searchParams;
  const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  return <ShopView category={c} q={str(sp.q)} sort={str(sp.sort)} />;
}
