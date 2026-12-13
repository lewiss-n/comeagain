"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { db, tx } from "@/lib/db";
import { slugify } from "@/lib/seed";
import { saveImage, deleteImageFile } from "@/lib/uploads";
import { ORDER_STATUSES } from "@/lib/config";

export type FormState = { error?: string; ok?: string };

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const int = (f: FormData, k: string) => {
  const n = Math.round(Number(str(f, k).replace(/[, ]/g, "")));
  return Number.isFinite(n) ? n : NaN;
};

// ---------- auth ----------
const attempts = new Map<string, { n: number; until: number }>();

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  const key = "admin";
  const a = attempts.get(key);
  if (a && a.until > Date.now()) return { error: "Too many attempts. Wait a minute and try again." };
  if (!checkPassword(str(form, "password"))) {
    const n = (a?.n ?? 0) + 1;
    attempts.set(key, { n, until: n >= 5 ? Date.now() + 60_000 : 0 });
    return { error: "Wrong password." };
  }
  attempts.delete(key);
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

// ---------- categories ----------
export async function saveCategory(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = int(form, "id");
  const name = str(form, "name");
  const slug = slugify(str(form, "slug") || name);
  const tagline = str(form, "tagline");
  const sort = int(form, "sort") || 0;
  if (!name) return { error: "Name is required." };
  if (!slug) return { error: "Slug is required." };
  try {
    if (id) db().prepare("UPDATE categories SET name=?, slug=?, tagline=?, sort=? WHERE id=?").run(name, slug, tagline, sort, id);
    else db().prepare("INSERT INTO categories (name, slug, tagline, sort) VALUES (?, ?, ?, ?)").run(name, slug, tagline, sort);
  } catch (e) {
    if (String(e).includes("UNIQUE")) return { error: `Another category already uses the slug “${slug}”.` };
    throw e;
  }
  revalidatePath("/", "layout");
  return { ok: id ? "Category updated." : "Category created." };
}

export async function deleteCategory(form: FormData) {
  await requireAdmin();
  db().prepare("DELETE FROM categories WHERE id = ?").run(int(form, "id"));
  revalidatePath("/", "layout");
}

// ---------- products ----------
export async function saveProduct(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const id = int(form, "id") || 0;
  const name = str(form, "name");
  const slug = slugify(str(form, "slug") || `${str(form, "brand")} ${name}`);
  const price = int(form, "price");
  const compareRaw = str(form, "compare_at");
  const compareAt = compareRaw ? int(form, "compare_at") : null;
  const stock = int(form, "stock");
  const categoryId = int(form, "category_id") || null;
  if (!name) return { error: "Product name is required." };
  if (!Number.isFinite(price) || price <= 0) return { error: "Enter a price in KES greater than 0." };
  if (compareAt !== null && !Number.isFinite(compareAt)) return { error: "“Was” price must be a number." };
  if (!Number.isFinite(stock) || stock < 0) return { error: "Stock must be 0 or more." };

  const files = form.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  const urls: string[] = [];
  try {
    for (const f of files) urls.push(await saveImage(f));
  } catch (e) {
    for (const u of urls) await deleteImageFile(u);
    return { error: (e as Error).message };
  }
  const imageUrl = str(form, "image_url");
  if (imageUrl) {
    if (!/^https:\/\/\S+$/i.test(imageUrl)) return { error: "Image link must start with https://" };
    urls.push(imageUrl);
  }

  let newId = id;
  try {
    tx((c) => {
      const vals = [
        categoryId, name, slug, str(form, "brand"), price, compareAt, str(form, "summary"), str(form, "description"),
        str(form, "features"), stock, form.get("active") ? 1 : 0, form.get("featured") ? 1 : 0,
      ];
      if (id) {
        c.prepare(
          `UPDATE products SET category_id=?, name=?, slug=?, brand=?, price=?, compare_at=?, summary=?, description=?,
           features=?, stock=?, active=?, featured=?, updated_at=datetime('now') WHERE id=?`
        ).run(...vals, id);
      } else {
        newId = Number(
          c.prepare(
            `INSERT INTO products (category_id, name, slug, brand, price, compare_at, summary, description, features, stock, active, featured)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).run(...vals).lastInsertRowid
        );
      }
      const max = c.prepare("SELECT COALESCE(MAX(sort), -1) AS m FROM product_images WHERE product_id = ?").get(newId) as { m: number };
      const ins = c.prepare("INSERT INTO product_images (product_id, url, sort) VALUES (?, ?, ?)");
      urls.forEach((u, i) => ins.run(newId, u, max.m + 1 + i));
    });
  } catch (e) {
    for (const u of urls) await deleteImageFile(u);
    if (String(e).includes("UNIQUE")) return { error: `Another product already uses the link name “${slug}”. Change the slug.` };
    throw e;
  }
  revalidatePath("/", "layout");
  if (!id) redirect(`/admin/products/${newId}?created=1`);
  return { ok: "Saved." };
}

export async function deleteProduct(form: FormData) {
  await requireAdmin();
  const id = int(form, "id");
  const imgs = db().prepare("SELECT url FROM product_images WHERE product_id = ?").all(id) as { url: string }[];
  db().prepare("DELETE FROM products WHERE id = ?").run(id);
  for (const i of imgs) await deleteImageFile(i.url);
  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function deleteImage(form: FormData) {
  await requireAdmin();
  const id = int(form, "image_id");
  const row = db().prepare("SELECT url FROM product_images WHERE id = ?").get(id) as { url: string } | undefined;
  if (!row) return;
  db().prepare("DELETE FROM product_images WHERE id = ?").run(id);
  await deleteImageFile(row.url);
  revalidatePath("/", "layout");
}

export async function makeCover(form: FormData) {
  await requireAdmin();
  const id = int(form, "image_id");
  const row = db().prepare("SELECT product_id FROM product_images WHERE id = ?").get(id) as { product_id: number } | undefined;
  if (!row) return;
  tx((c) => {
    c.prepare("UPDATE product_images SET sort = sort + 1 WHERE product_id = ?").run(row.product_id);
    c.prepare("UPDATE product_images SET sort = 0 WHERE id = ?").run(id);
  });
  revalidatePath("/", "layout");
}

// ---------- orders ----------
export async function setOrderStatus(form: FormData) {
  await requireAdmin();
  const status = str(form, "status");
  if (!(ORDER_STATUSES as readonly string[]).includes(status)) return;
  const id = int(form, "id");
  tx((c) => {
    const prev = c.prepare("SELECT status FROM orders WHERE id = ?").get(id) as { status: string } | undefined;
    if (!prev || prev.status === status) return;
    // Put stock back when an order is cancelled, and take it again if it is un-cancelled.
    const items = c.prepare("SELECT product_id, qty FROM order_items WHERE order_id = ? AND product_id IS NOT NULL").all(id) as { product_id: number; qty: number }[];
    const sign = status === "cancelled" ? 1 : prev.status === "cancelled" ? -1 : 0;
    if (sign) {
      const upd = c.prepare("UPDATE products SET stock = MAX(0, stock + ?) WHERE id = ?");
      for (const i of items) upd.run(sign * i.qty, i.product_id);
    }
    c.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, id);
  });
  revalidatePath("/admin", "layout");
}

// ---------- disguises ----------
export async function addTheme(form: FormData) {
  await requireAdmin();
  const name = str(form, "name");
  if (!name) return;
  const max = db().prepare("SELECT COALESCE(MAX(sort), -1) AS m FROM disguise_themes").get() as { m: number };
  db().prepare("INSERT INTO disguise_themes (name, blurb, icon, sort) VALUES (?, ?, ?, ?)").run(name, str(form, "blurb"), str(form, "icon") || "📦", max.m + 1);
  revalidatePath("/", "layout");
}

export async function addOption(form: FormData) {
  await requireAdmin();
  const themeId = int(form, "theme_id");
  const name = str(form, "name");
  if (!name || !themeId) return;
  const theme = db().prepare("SELECT name FROM disguise_themes WHERE id = ?").get(themeId) as { name: string } | undefined;
  if (!theme) return;
  const count = db().prepare("SELECT COUNT(*) AS n, COALESCE(MAX(sort), -1) AS m FROM disguise_options WHERE theme_id = ?").get(themeId) as { n: number; m: number };
  const prefix = theme.name.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase() || "OPT";
  const code = str(form, "sticker_code").toUpperCase() || `${prefix}-${String(count.n + 1).padStart(2, "0")}-${Date.now().toString(36).slice(-3).toUpperCase()}`;
  db().prepare("INSERT INTO disguise_options (theme_id, name, icon, sticker_code, sort) VALUES (?, ?, ?, ?, ?)").run(themeId, name, str(form, "icon") || "📦", code, count.m + 1);
  revalidatePath("/", "layout");
}

export async function toggleDisguise(form: FormData) {
  await requireAdmin();
  const table = str(form, "kind") === "theme" ? "disguise_themes" : "disguise_options";
  db().prepare(`UPDATE ${table} SET active = 1 - active WHERE id = ?`).run(int(form, "id"));
  revalidatePath("/", "layout");
}

export async function deleteDisguise(form: FormData) {
  await requireAdmin();
  const table = str(form, "kind") === "theme" ? "disguise_themes" : "disguise_options";
  db().prepare(`DELETE FROM ${table} WHERE id = ?`).run(int(form, "id"));
  revalidatePath("/", "layout");
}
