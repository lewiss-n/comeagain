import { listCategories } from "@/lib/store";
import { deleteCategory } from "../../actions";
import { Card, PageTitle } from "../ui";
import { CategoryForm } from "./category-form";

export default function CategoriesPage() {
  const cats = listCategories();
  return (
    <>
      <PageTitle>Categories</PageTitle>
      <Card className="p-5 sm:p-6">
        <h2 className="font-bold text-lg mb-4">New category</h2>
        <CategoryForm />
      </Card>
      <div className="mt-6 space-y-3">
        {cats.map((c) => (
          <Card key={c.id} className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4 gap-3">
              <p className="font-display text-xl font-bold">{c.name} <span className="text-sm font-sans font-normal text-ink-soft">· {c.product_count} live products</span></p>
              <form action={deleteCategory}>
                <input type="hidden" name="id" value={c.id} />
                <button className="text-sm font-medium text-ink-soft hover:text-cherry underline underline-offset-4">Delete</button>
              </form>
            </div>
            <CategoryForm cat={c} />
          </Card>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft">Deleting a category keeps its products. They just become uncategorised.</p>
    </>
  );
}
