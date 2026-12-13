import type { DatabaseSync } from "node:sqlite";

/**
 * Demo catalogue used on first start (SEED_DEMO_DATA=true).
 *
 * Product names, brands and image links reference items listed on shevibe.com and
 * are here ONLY as placeholder data while the store is being set up. Those photos
 * belong to their owners: replace them with your supplier's images (Admin → Products)
 * before launch, or set SEED_DEMO_DATA=false on a fresh database to start empty.
 */

const CDN = "https://cdn.shopify.com/s/files/1/0799/8613/1252/files/";

type SeedCategory = { name: string; slug: string; tagline: string };
type SeedProduct = {
  cat: string;
  name: string;
  brand: string;
  price: number;
  compareAt?: number;
  image: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

export const DEMO_CATEGORIES: SeedCategory[] = [
  { name: "Vibrators", slug: "vibrators", tagline: "Rabbits, bullets and everything that buzzes" },
  { name: "Wands", slug: "wands", tagline: "Broad, rumbly, full-body favourites" },
  { name: "Couples", slug: "couples", tagline: "Toys built for two (or more)" },
  { name: "Dildos", slug: "dildos", tagline: "Body-safe silicone in every shape" },
  { name: "Anal Play", slug: "anal-play", tagline: "Plugs and prostate massagers, beginner to bold" },
  { name: "For Him", slug: "for-him", tagline: "Strokers, rings and sleeves" },
  { name: "Lubes & Care", slug: "lubes-care", tagline: "Lubricants, arousal oils and hygiene" },
];

export const DEMO_PRODUCTS: SeedProduct[] = [
  { cat: "vibrators", name: "Nora 2 Rotating Rabbit Vibrator", brand: "Lovense", price: 14500, compareAt: 16500, image: "Nora2.jpg", featured: true,
    summary: "App-controlled rabbit with a rotating head and a flexible clitoral arm. Long-distance play over Wi-Fi.",
    features: ["Rotating G-spot head", "App and long-distance control", "IPX7 waterproof", "Up to 3 hours per charge"] },
  { cat: "vibrators", name: "ILY Petite Rabbit Bullet", brand: "Je Joue", price: 5200, image: "ILY-by-Je-Joue-G-Spot-Rabbit-Bullet---99634.jpg", featured: true,
    summary: "A palm-sized rabbit with a soft squishy tip and fluttering ears. Small enough for a makeup bag.",
    features: ["Dual stimulation", "Ultra-soft silicone tip", "USB rechargeable", "Whisper quiet"] },
  { cat: "vibrators", name: "Mood Mini Power Rabbit", brand: "Doc Johnson", price: 4900, image: "1472_08.jpg",
    summary: "Two motors in a compact, travel-friendly rabbit. Independent controls for each arm.",
    features: ["Two independent motors", "Travel-size", "Velvet-touch silicone", "Rechargeable"] },
  { cat: "vibrators", name: "Andria Tapping Rabbit with LED", brand: "Dolce Vive", price: 10500, image: "WEBP.webp",
    summary: "Internal vibration paired with a tapping clitoral stimulator and a soft LED glow.",
    features: ["Clit-tapping arm", "Internal G-spot vibration", "LED display", "Body-safe silicone"] },
  { cat: "vibrators", name: "Tip 4\" Pointy Bullet", brand: "Together", price: 2900, image: "COTOG-035.jpg", featured: true,
    summary: "A tapered precision tip for pinpoint sensation. The perfect first toy.",
    features: ["Tapered tip", "Pocket-sized", "Rechargeable", "Splash-proof"] },
  { cat: "vibrators", name: "Teaser 4\" Bullet", brand: "Together", price: 2900, image: "COTOG-034.jpg",
    summary: "Simple, quiet and quietly powerful. Slips into any bag without a second look.",
    features: ["Pocket-sized", "Body-safe silicone", "Multiple patterns", "Rechargeable"] },
  { cat: "vibrators", name: "Spark 3\" Mini Bullet", brand: "Together", price: 2600, image: "COTOG-030.jpg",
    summary: "Our smallest bullet, with velvety silicone over a sturdy core.",
    features: ["3 inches long", "Velvety silicone", "Travel lock", "Rechargeable"] },
  { cat: "wands", name: "Spark On-The-Go Mini Wand", brand: "Together", price: 4700, image: "COTOG-039.jpg", featured: true,
    summary: "A pocket wand with a flexible neck. Big wand feeling, small wand size.",
    features: ["Flexible neck", "Pocket-sized", "Multiple speeds", "Rechargeable"] },
  { cat: "wands", name: "Glow On-The-Go Mini Wand", brand: "Together", price: 3900, image: "COTOG-038.jpg",
    summary: "Lightweight, curved and easy to hold, for targeted external play.",
    features: ["Ergonomic curve", "Lightweight", "Body-safe silicone", "Rechargeable"] },
  { cat: "wands", name: "Tri Delight Dual-Ended Wand & Rabbit", brand: "Together", price: 15500, image: "TOG-015.jpg",
    summary: "A broad wand on one end and a dual-action rabbit on the other. Two toys in one.",
    features: ["Wand + rabbit in one", "Triple stimulation", "Rechargeable", "Waterproof"] },
  { cat: "couples", name: "Ménage à Trois Remote Egg Set", brand: "Together", price: 14500, image: "TOG-025.jpg", featured: true,
    summary: "Three ribbed vibrating eggs in different sizes, all synced to one remote.",
    features: ["Three eggs, one remote", "Wireless range", "Graduated sizes", "Rechargeable case"] },
  { cat: "couples", name: "Couples Collection Gift Set", brand: "Je Joue", price: 18000, image: "Je-Joue-Couples-Collection---99629_b2acb7f7-e75e-4011-9442-b0387751f33e.jpg",
    summary: "A vibrating ring and a G-spot bullet in one gift box. Made for date night.",
    features: ["Vibrating ring + bullet", "Luxury gift box", "Rechargeable", "Body-safe silicone"] },
  { cat: "couples", name: "Mio V2 Vibrating Ring with Remote", brand: "Je Joue", price: 14200, image: "99626-28-WEBPOFALLTHREE.webp", featured: true,
    summary: "A stretchy, vibrating ring with a remote, so either partner can take control.",
    features: ["Wireless remote", "Stretchy silicone", "Shared stimulation", "Rechargeable"] },
  { cat: "dildos", name: "Nebula 6\" Suction Dildo", brand: "b-Vibe", price: 3900, image: "nebula-6-inch-silicone-dildo-with-suction-base.jpg",
    summary: "Marbled pink-and-purple silicone with a strong suction base for hands-free play.",
    features: ["Suction base", "Liquid silicone", "Harness compatible", "6 inches"] },
  { cat: "dildos", name: "Galaxy Wave 7\" Suction Dildo", brand: "b-Vibe", price: 4500, image: "galaxy-7-inches-silicone-dildo-with-suction-base.jpg",
    summary: "Shimmering cosmic swirls, a sculpted wave shape and a firm suction base.",
    features: ["Suction base", "Liquid silicone", "Harness compatible", "7 inches"] },
  { cat: "dildos", name: "StarFloat Bliss Dildo", brand: "Together", price: 4400, image: "TOG-018.jpg",
    summary: "A floating star sealed inside seamless silicone. As pretty as it is pleasurable.",
    features: ["Seamless silicone", "Textured head", "Easy to clean", "7.9 inches"] },
  { cat: "dildos", name: "HeartFloat Bliss Dildo", brand: "Together", price: 4400, image: "TOG-017.jpg",
    summary: "A smooth contoured shape with a floating heart. A gentle, comfortable size.",
    features: ["Seamless silicone", "Comfortable size", "Easy to clean", "7.9 inches"] },
  { cat: "anal-play", name: "Mood Teaser Vibrating Micro Plug (Teal)", brand: "Doc Johnson", price: 5200, image: "1473_03.jpg",
    summary: "A small, beginner-friendly plug with surprisingly strong vibration.",
    features: ["Beginner size", "Flared base", "Rechargeable", "Velvet silicone"] },
  { cat: "anal-play", name: "Mood Teaser Vibrating Micro Plug (Lavender)", brand: "Doc Johnson", price: 5200, image: "1473_02.jpg",
    summary: "The same beginner-friendly micro plug in a soft lavender.",
    features: ["Beginner size", "Flared base", "Rechargeable", "Velvet silicone"] },
  { cat: "anal-play", name: "Electro Volt Prostate Plug with Remote", brand: "Jock", price: 9200, image: "CN1058.jpg",
    summary: "A curved, hands-free prostate massager with vibration, e-stim and a remote.",
    features: ["Curved P-spot shape", "Vibration + e-stim", "Wireless remote", "Rechargeable"] },
  { cat: "for-him", name: "Clear Shot Stroker", brand: "Zolo", price: 2900, image: "ZO6083.jpg",
    summary: "A see-through stroker with a soft, textured tunnel and a secure grip.",
    features: ["Textured tunnel", "Transparent", "Easy to clean", "Travel-size"] },
  { cat: "for-him", name: "Pop Show Stroker", brand: "Zolo", price: 2900, image: "ZO6082.jpg",
    summary: "Compact and travel-ready, with bold internal texture.",
    features: ["Bold texture", "Transparent", "Easy to clean", "Travel-size"] },
  { cat: "for-him", name: "Wand Masturbator Attachment", brand: "Le Wand", price: 2600, image: "LW-WEB-070-Slicer-Attachment.jpg",
    summary: "Turns most wand massagers into a rumbly stroker.",
    features: ["Fits most wands", "Stretchy TPE", "Textured inside", "Easy to clean"] },
  { cat: "lubes-care", name: "JO H2O Water-Based Lube", brand: "System JO", price: 1700, image: "JO-H2O-LUBRICANT---ORIGINAL---all.jpg", featured: true,
    summary: "A best-selling water-based lube. Toy-safe and condom-compatible.",
    features: ["Water-based", "Toy-safe", "Condom-compatible", "Easy clean-up"] },
  { cat: "lubes-care", name: "ON Arousal Oil", brand: "Sensuva", price: 3900, image: "SOVL108-ML-1.jpg",
    summary: "A botanical warming oil that wakes up sensitive skin. A little goes a long way.",
    features: ["Natural botanicals", "Tingling sensation", "Glass bottle", "7.5 mL"] },
  { cat: "lubes-care", name: "Silicone Angled Douche", brand: "Good Clean Fun", price: 3900, image: "IC2727.jpg",
    summary: "All-silicone cleansing bulb with an angled, flexible nozzle.",
    features: ["100% silicone", "Angled nozzle", "Easy to clean", "Large reservoir"] },
];

/** Packaging disguise themes. Each option has a sticker code printed on the matching label. */
export const DEFAULT_DISGUISES: { name: string; blurb: string; icon: string; options: [string, string][] }[] = [
  { name: "Bike parts", blurb: "Looks like a spare from the fundi", icon: "🚲",
    options: [["Brake pads", "⚙️"], ["Bicycle chain", "⛓️"], ["Bell & horn kit", "🔔"], ["Inner tube", "🛞"]] },
  { name: "Fresh fruit", blurb: "Straight from the market", icon: "🍍",
    options: [["Mangoes", "🥭"], ["Pineapple", "🍍"], ["Avocados", "🥑"], ["Bananas", "🍌"]] },
  { name: "Electronics", blurb: "Just another gadget delivery", icon: "📺",
    options: [["TV remote", "📺"], ["Phone charger", "🔌"], ["Earphones", "🎧"], ["Power bank", "🔋"]] },
  { name: "Kitchen & home", blurb: "Nothing to see but supplies", icon: "🫖",
    options: [["Spice set", "🌶️"], ["Coffee beans", "☕"], ["Tea leaves", "🍃"], ["Candles", "🕯️"], ["Sponges", "🧽"]] },
  { name: "Books & stationery", blurb: "Homework, basically", icon: "📚",
    options: [["Textbook", "📘"], ["Notebook set", "📓"], ["Pens & markers", "🖊️"], ["Phone case", "📱"]] },
  { name: "Beauty & care", blurb: "Your regular restock", icon: "🧴",
    options: [["Hair products", "💆"], ["Body lotion", "🧴"], ["Vitamins", "💊"], ["Perfume", "🌸"]] },
];

export function seedDisguises(db: DatabaseSync) {
  const insT = db.prepare("INSERT INTO disguise_themes (name, blurb, icon, sort) VALUES (?, ?, ?, ?)");
  const insO = db.prepare("INSERT INTO disguise_options (theme_id, name, icon, sticker_code, sort) VALUES (?, ?, ?, ?, ?)");
  DEFAULT_DISGUISES.forEach((t, ti) => {
    const { lastInsertRowid } = insT.run(t.name, t.blurb, t.icon, ti);
    const prefix = t.name.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
    t.options.forEach(([name, icon], oi) => {
      insO.run(Number(lastInsertRowid), name, icon, `${prefix}-${String(oi + 1).padStart(2, "0")}`, oi);
    });
  });
}

function slugify(s: string) {
  return s.toLowerCase().replace(/["'’]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function seedDemoData(db: DatabaseSync) {
  const catIds: Record<string, number> = {};
  const insC = db.prepare("INSERT INTO categories (name, slug, tagline, sort) VALUES (?, ?, ?, ?)");
  DEMO_CATEGORIES.forEach((c, i) => {
    catIds[c.slug] = Number(insC.run(c.name, c.slug, c.tagline, i).lastInsertRowid);
  });
  const insP = db.prepare(
    `INSERT INTO products (category_id, name, slug, brand, price, compare_at, summary, description, features, stock, featured)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const insI = db.prepare("INSERT INTO product_images (product_id, url, sort) VALUES (?, ?, 0)");
  for (const p of DEMO_PRODUCTS) {
    const id = Number(
      insP.run(
        catIds[p.cat],
        p.name,
        slugify(`${p.brand} ${p.name}`),
        p.brand,
        p.price,
        p.compareAt ?? null,
        p.summary,
        `${p.summary}\n\nShips in plain, unbranded packaging with the disguise of your choice. Body-safe materials. Clean before and after every use.`,
        p.features.join("\n"),
        12,
        p.featured ? 1 : 0
      ).lastInsertRowid
    );
    insI.run(id, CDN + p.image);
  }
}

export { slugify };

/**
 * Demo mode only: sample orders and 30 days of visitor stats, so the admin
 * Overview, Orders and Visitors pages have something to show on a fresh deploy.
 * Uses a fixed-seed random generator so every cold start looks the same.
 */
export function seedDemoActivity(db: DatabaseSync) {
  let s = 20261213;
  const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  const pick = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)];
  const DAY = 86400000;
  const stamp = (d: Date) => d.toISOString().slice(0, 19).replace("T", " ");

  const products = db.prepare("SELECT id, name, price FROM products").all() as { id: number; name: string; price: number }[];
  const options = db.prepare(
    "SELECT t.name AS theme, o.name AS option, o.sticker_code AS code FROM disguise_options o JOIN disguise_themes t ON t.id = o.theme_id"
  ).all() as { theme: string; option: string; code: string }[];

  const names = ["Wanjiru", "Otieno", "Achieng", "Kamau", "Njeri", "Mwangi", "Akinyi", "Kiprop", "Wambui", "Mutua", "Chebet", "Omondi", "Nyambura", "Baraka", "Zawadi", "Kendi"];
  const places = [
    ["nairobi-cbd", "Moi Avenue, near Archives. Call on arrival"],
    ["greater-nairobi", "Kilimani, Argwings Kodhek Rd, Apt B4"],
    ["greater-nairobi", "Westlands, Mpaka Rd, gate 2"],
    ["greater-nairobi", "Ruaka, Joyland, behind Quickmart"],
    ["greater-nairobi", "Rongai, Tumaini estate"],
    ["countrywide", "Nyali, Mombasa. G4S office"],
    ["countrywide", "Milimani, Kisumu"],
    ["countrywide", "Nakuru town, Kenyatta Ave"],
    ["pickup", "Pick-up point: Sarit Centre"],
  ] as const;
  const fees: Record<string, number> = { "nairobi-cbd": 250, "greater-nairobi": 400, countrywide: 600, pickup: 0 };
  const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  const insO = db.prepare(
    `INSERT INTO orders (ref, status, customer_name, phone, email, delivery_zone, location, notes, payment_method,
       disguise_theme, disguise_option, sticker_code, subtotal, delivery_fee, total, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  const insI = db.prepare("INSERT INTO order_items (order_id, product_id, name, price, qty) VALUES (?, ?, ?, ?, ?)");

  db.exec("BEGIN");
  for (let n = 0; n < 24; n++) {
    const ageDays = n < 4 ? rnd() * 0.8 : rnd() * 29;
    const created = new Date(Date.now() - ageDays * DAY);
    const status =
      ageDays < 1 ? pick(["pending", "pending", "paid"] as const)
      : ageDays < 3 ? pick(["paid", "packed", "dispatched"] as const)
      : pick(["delivered", "delivered", "delivered", "dispatched", "cancelled"] as const);
    const lines = Array.from({ length: 1 + Math.floor(rnd() * 2.4) }, () => ({ p: pick(products), qty: rnd() < 0.85 ? 1 : 2 }));
    const subtotal = lines.reduce((t, l) => t + l.p.price * l.qty, 0);
    const [zone, location] = pick(places);
    const fee = subtotal >= 10000 ? 0 : fees[zone];
    const d = rnd() < 0.15 ? { theme: "Plain", option: "Plain box", code: "PLAIN" } : pick(options);
    const ref = "CA-" + Array.from({ length: 8 }, () => ALPHA[Math.floor(rnd() * ALPHA.length)]).join("");
    const phone = "+2547" + String(10000000 + Math.floor(rnd() * 89999999));
    const id = Number(
      insO.run(ref, status, pick(names), phone, "", zone, location, rnd() < 0.3 ? "Please don't ring the bell." : "",
        rnd() < 0.6 ? "mpesa-delivery" : "mpesa-paybill", d.theme, d.option, d.code, subtotal, fee, subtotal + fee, stamp(created)).lastInsertRowid
    );
    for (const l of lines) insI.run(id, l.p.id, l.p.name, l.p.price, l.qty);
  }

  // Visitor stats: a gently rising daily curve with a weekend bump.
  const paths = ["/", "/", "/", "/shop", "/shop", "/shop/vibrators", "/shop/couples", "/shop/lubes-care", "/discreet-delivery", "/cart", "/checkout"];
  const slugs = (db.prepare("SELECT slug FROM products").all() as { slug: string }[]).map((r) => "/p/" + r.slug);
  const refs = ["", "", "", "", "google.com", "google.com", "instagram.com", "tiktok.com", "x.com", "facebook.com"];
  const devices = ["mobile", "mobile", "mobile", "mobile", "desktop", "tablet"];
  const browsers = ["Chrome", "Chrome", "Chrome", "Safari", "Samsung Internet", "Opera", "Firefox"];
  const insV = db.prepare("INSERT INTO page_views (day, path, referrer, visitor, device, browser, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)");
  for (let i = 29; i >= 0; i--) {
    const date = new Date(Date.now() - i * DAY);
    const day = date.toISOString().slice(0, 10);
    const weekend = [0, 6].includes(date.getUTCDay());
    const visitors = Math.round((18 + (29 - i) * 1.1) * (weekend ? 1.35 : 1) * (0.8 + rnd() * 0.4));
    for (let v = 0; v < visitors; v++) {
      const visitor = Math.floor(rnd() * 2 ** 48).toString(16).padStart(12, "0") + day.slice(8);
      const device = pick(devices), browser = pick(browsers), referrer = pick(refs);
      const views = 1 + Math.floor(rnd() * 4);
      for (let k = 0; k < views; k++) {
        insV.run(day, k === 0 ? pick(paths) : rnd() < 0.5 ? pick(slugs) : pick(paths), k === 0 ? referrer : "", visitor, device, browser, `${day} 12:00:00`);
      }
    }
  }
  db.exec("UPDATE products SET stock = 2 WHERE id IN (3, 11)");
  db.exec("COMMIT");
}
