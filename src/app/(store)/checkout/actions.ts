"use server";
import crypto from "node:crypto";
import { tx } from "@/lib/db";
import { DELIVERY_ZONES, PAYMENT_METHODS, deliveryFee } from "@/lib/config";
import { normalizePhone } from "@/lib/format";

export type CheckoutState = { ok?: boolean; ref?: string; error?: string; fieldErrors?: Record<string, string> };

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function makeRef() {
  const bytes = crypto.randomBytes(8);
  return "CA-" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

export async function placeOrder(_prev: CheckoutState, form: FormData): Promise<CheckoutState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name").slice(0, 120);
  const phoneRaw = get("phone");
  const email = get("email").slice(0, 200);
  const zone = get("zone");
  const location = get("location").slice(0, 500);
  const notes = get("notes").slice(0, 1000);
  const payment = get("payment");
  const disguiseId = Number(get("disguise"));

  let items: { id: number; qty: number }[] = [];
  try {
    items = (JSON.parse(get("cart")) as { id: number; qty: number }[])
      .map((i) => ({ id: Math.trunc(Number(i.id)), qty: Math.trunc(Number(i.qty)) }))
      .filter((i) => i.id > 0 && i.qty > 0 && i.qty <= 20);
  } catch {}

  const fieldErrors: Record<string, string> = {};
  const phone = normalizePhone(phoneRaw);
  if (name.length < 2) fieldErrors.name = "Tell us who to deliver to (a first name or nickname is fine).";
  if (!phone) fieldErrors.phone = "Enter a Kenyan number, like 0712 345 678.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "That email doesn’t look right.";
  if (!DELIVERY_ZONES.some((z) => z.id === zone)) fieldErrors.zone = "Choose a delivery option.";
  if (location.length < 3) fieldErrors.location = "Tell us where to deliver.";
  if (!PAYMENT_METHODS.some((p) => p.id === payment)) fieldErrors.payment = "Choose how you’ll pay.";
  if (!items.length) return { error: "Your bag is empty." };
  if (Object.keys(fieldErrors).length) return { fieldErrors, error: "Please fix the highlighted fields." };

  try {
    const ref = tx((c) => {
      let disguise: { theme: string; option: string; code: string } = { theme: "Plain", option: "Plain box", code: "PLAIN" };
      if (disguiseId) {
        const d = c.prepare(
          `SELECT t.name AS theme, o.name AS option, o.sticker_code AS code FROM disguise_options o
           JOIN disguise_themes t ON t.id = o.theme_id WHERE o.id = ? AND o.active = 1 AND t.active = 1`
        ).get(disguiseId) as typeof disguise | undefined;
        if (!d) throw new UserError("That disguise is no longer available. Please pick another.");
        disguise = d;
      }
      const getP = c.prepare("SELECT id, name, price, stock FROM products WHERE id = ? AND active = 1");
      const lines = items.map((i) => {
        const p = getP.get(i.id) as { id: number; name: string; price: number; stock: number } | undefined;
        if (!p) throw new UserError("Something in your bag is no longer available. Please review your bag.");
        if (p.stock < i.qty) throw new UserError(`Only ${p.stock} of “${p.name}” left. Please update your bag.`);
        return { ...p, qty: i.qty };
      });
      const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
      const fee = deliveryFee(zone, subtotal)!;
      const ref = makeRef();
      const orderId = Number(
        c.prepare(
          `INSERT INTO orders (ref, customer_name, phone, email, delivery_zone, location, notes, payment_method,
             disguise_theme, disguise_option, sticker_code, subtotal, delivery_fee, total)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).run(ref, name, phone!, email, zone, location, notes, payment, disguise.theme, disguise.option, disguise.code, subtotal, fee, subtotal + fee).lastInsertRowid
      );
      const insItem = c.prepare("INSERT INTO order_items (order_id, product_id, name, price, qty) VALUES (?, ?, ?, ?, ?)");
      const dec = c.prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
      for (const l of lines) {
        insItem.run(orderId, l.id, l.name, l.price, l.qty);
        dec.run(l.qty, l.id);
      }
      return ref;
    });
    return { ok: true, ref };
  } catch (e) {
    if (e instanceof UserError) return { error: e.message };
    console.error("placeOrder failed", e);
    return { error: "We couldn’t place your order. Please try again." };
  }
}

class UserError extends Error {}
