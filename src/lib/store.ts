import "server-only";
import { db } from "./db";

// node:sqlite returns null-prototype rows; copy them into plain objects so they can cross into client components.
const plain = <T,>(r: unknown): T => (r ? { ...(r as object) } : r) as T;
const plainAll = <T,>(rows: unknown[]): T[] => rows.map((r) => ({ ...(r as object) }) as T);

export type Category = { id: number; name: string; slug: string; tagline: string; sort: number; product_count?: number; image?: string | null };
export type Product = {
  id: number; category_id: number | null; name: string; slug: string; brand: string; price: number;
  compare_at: number | null; summary: string; description: string; features: string; stock: number;
  active: number; featured: number; image: string | null; category_name?: string | null; category_slug?: string | null;
};
export type ProductImage = { id: number; product_id: number; url: string; sort: number };
export type DisguiseOption = { id: number; theme_id: number; name: string; icon: string; sticker_code: string; sort: number; active: number };
export type DisguiseTheme = { id: number; name: string; blurb: string; icon: string; sort: number; active: number; options: DisguiseOption[] };
export type Order = {
  id: number; ref: string; status: string; customer_name: string; phone: string; email: string; delivery_zone: string;
  location: string; notes: string; payment_method: string; disguise_theme: string; disguise_option: string;
  sticker_code: string; subtotal: number; delivery_fee: number; total: number; created_at: string;
};
export type OrderItem = { id: number; order_id: number; product_id: number | null; name: string; price: number; qty: number };

const PRODUCT_SELECT = `
  SELECT p.*, c.name AS category_name, c.slug AS category_slug,
    (SELECT url FROM product_images i WHERE i.product_id = p.id ORDER BY sort, id LIMIT 1) AS image
  FROM products p LEFT JOIN categories c ON c.id = p.category_id`;

export function listCategories(): Category[] {
  return plainAll<Category>(db().prepare(
    `SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id AND p.active = 1) AS product_count,
       (SELECT i.url FROM products p JOIN product_images i ON i.product_id = p.id
         WHERE p.category_id = c.id AND p.active = 1 ORDER BY p.featured DESC, p.id, i.sort, i.id LIMIT 1) AS image
     FROM categories c ORDER BY sort, name`
  ).all());
}

export function getCategory(slug: string): Category | undefined {
  return plain<Category | undefined>(db().prepare("SELECT * FROM categories WHERE slug = ?").get(slug));
}

export type ProductQuery = { category?: string; q?: string; sort?: string; featured?: boolean; limit?: number; includeInactive?: boolean };

export function listProducts(opts: ProductQuery = {}): Product[] {
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (!opts.includeInactive) where.push("p.active = 1");
  if (opts.category) { where.push("c.slug = ?"); args.push(opts.category); }
  if (opts.featured) where.push("p.featured = 1");
  if (opts.q) {
    where.push("(p.name LIKE ? OR p.brand LIKE ? OR p.summary LIKE ? OR c.name LIKE ?)");
    const like = `%${opts.q}%`;
    args.push(like, like, like, like);
  }
  const order =
    opts.sort === "price-asc" ? "p.price ASC" :
    opts.sort === "price-desc" ? "p.price DESC" :
    opts.sort === "name" ? "p.name ASC" :
    opts.sort === "new" ? "p.created_at DESC, p.id DESC" : "p.featured DESC, p.created_at DESC, p.id DESC";
  const sql = `${PRODUCT_SELECT} ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY ${order} ${opts.limit ? "LIMIT " + Number(opts.limit) : ""}`;
  return plainAll<Product>(db().prepare(sql).all(...args));
}

export function getProductBySlug(slug: string): Product | undefined {
  return plain<Product | undefined>(db().prepare(`${PRODUCT_SELECT} WHERE p.slug = ? AND p.active = 1`).get(slug));
}

export function getProductById(id: number): Product | undefined {
  return plain<Product | undefined>(db().prepare(`${PRODUCT_SELECT} WHERE p.id = ?`).get(id));
}

export function getProductImages(productId: number): ProductImage[] {
  return plainAll<ProductImage>(db().prepare("SELECT * FROM product_images WHERE product_id = ? ORDER BY sort, id").all(productId));
}

export function listDisguises(includeInactive = false): DisguiseTheme[] {
  const themes = plainAll<DisguiseTheme>(db().prepare(
    `SELECT * FROM disguise_themes ${includeInactive ? "" : "WHERE active = 1"} ORDER BY sort, id`
  ).all());
  const opts = plainAll<DisguiseOption>(db().prepare(
    `SELECT * FROM disguise_options ${includeInactive ? "" : "WHERE active = 1"} ORDER BY sort, id`
  ).all());
  return themes.map((t) => ({ ...t, options: opts.filter((o) => o.theme_id === t.id) }));
}

export function getOrder(ref: string): { order: Order; items: OrderItem[] } | undefined {
  const order = plain<Order | undefined>(db().prepare("SELECT * FROM orders WHERE ref = ?").get(ref));
  if (!order) return undefined;
  const items = plainAll<OrderItem>(db().prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id));
  return { order, items };
}

export function listOrders(status?: string): Order[] {
  const rows = status
    ? db().prepare("SELECT * FROM orders WHERE status = ? ORDER BY id DESC LIMIT 500").all(status)
    : db().prepare("SELECT * FROM orders ORDER BY id DESC LIMIT 500").all();
  return plainAll<Order>(rows);
}
