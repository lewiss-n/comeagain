import Link from "next/link";
import { listCategories } from "@/lib/store";
import { Card, PageTitle } from "../../ui";
import { ProductForm } from "../product-form";

export default function NewProduct() {
  return (
    <>
      <Link href="/admin/products" className="text-sm text-ink-soft hover:text-plum">← Products</Link>
      <PageTitle>New product</PageTitle>
      <Card className="p-5 sm:p-7"><ProductForm categories={listCategories()} /></Card>
    </>
  );
}
