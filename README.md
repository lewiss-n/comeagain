# Come Again

A discreet, mobile-first online store for adult products in Kenya. Built with Next.js 16, React 19 and SQLite, packaged for Docker.

## What's inside

**Storefront**
- Home, shop (search, sort, category filters), product pages, bag, checkout and order confirmation
- 18+ age gate, plain-packaging messaging, “How it ships” page
- **Parcel disguises** at checkout: customers pick a theme (bike parts, fruit, electronics, kitchen, books, beauty) and an option (e.g. *Pineapple*). The choice and its **sticker code** are saved on the order so the packer knows which sticker to apply. “Plain box only” is also available.
- Kenyan delivery zones with fees (free over KES 10,000), M-Pesa on delivery or Paybill (instructions shown after ordering), phone numbers normalised to +254

**Admin panel** (`/admin`)
- Overview with orders to pack, 30-day revenue and low stock
- Orders: filter by status, big “sticker to apply” banner, printable packing slip, status updates (cancelling restocks items)
- Products: create/edit, multiple image upload (or image links), cover image, stock, sale price, featured, hide/show
- Categories: create, edit, reorder, delete
- Disguises: add/hide/delete themes and options, set sticker codes

## Brand

| Role | Colour |
| --- | --- |
| Primary | `#7138a5` purple, `#d6001c` red |
| Secondary | `#ff6b9d` pink, `#cbb0ea` lilac, `#ff8a00` orange |
| Neutral | `#fcf7f2` cream, `#fff2e0` sand, `#2b1b17` ink |

Fonts are self-hosted from npm (no Google requests): **Bricolage Grotesque** for headings, **Figtree** for body text and **Instrument Serif Italic** for accent words. Change them in `src/app/globals.css`.

## Deploy the demo to Vercel

The repo deploys to Vercel as-is, with no environment variables and no database to set up.
On Vercel the store runs in **demo mode**: storefront, checkout, admin, orders and visitor stats all work,
filled with the demo catalogue, 24 sample orders and 30 days of sample visitor stats.

**Steps**
1. Put this folder in a GitHub repo (or run `npx vercel` from inside it and skip to step 4).
2. In Vercel, **Add New → Project**, import the repo. Vercel detects Next.js; keep the default build settings.
3. Under **Settings → General → Node.js Version** pick **22.x or 24.x** (the store uses Node's built-in SQLite).
4. Deploy. Open the site, then `/admin` and log in with the password **demo**.

**Optional environment variables** (Settings → Environment Variables, then redeploy)

| Variable | Effect |
| --- | --- |
| `ADMIN_PASSWORD` | Use your own admin password. The “demo” hint is hidden once this is set. |
| `SESSION_SECRET` | Your own signing key (`openssl rand -hex 32`). Not needed for the demo. |
| `MPESA_PAYBILL`, `SUPPORT_WHATSAPP` | Shown to customers, as in `.env.example`. |
| `DEMO_MODE=false` | Turns demo mode off (not recommended on Vercel, see below). |

**What “demo” means**
- Vercel servers have no permanent disk. The SQLite database lives in the server's temp folder and is rebuilt
  with the sample data whenever Vercel starts a fresh server (after some idle time or a redeploy).
  New orders, product edits and uploads last only until then.
- Vercel can run more than one server at once under traffic, each with its own copy of the data,
  so an order placed on one may not show in the admin on another. With light demo traffic this rarely happens.
- Uploads are limited to about 4.5 MB per save on Vercel.
- A purple banner tells visitors the store is a demo. It only shows in demo mode.

For the real shop, use Docker (below), which keeps the database and uploads on a volume.
Nothing above changes production: without Vercel or `DEMO_MODE=true`, the store behaves exactly as before
(`ADMIN_PASSWORD` and `SESSION_SECRET` required, data in `DATA_DIR`). Demo mode never reads or writes `DATA_DIR`;
it uses its own temp folder that is wiped on every start.

Try demo mode on your computer:

```powershell
# Windows PowerShell
$env:DEMO_MODE="true"; npm run dev
```

```sh
# macOS / Linux
DEMO_MODE=true npm run dev
```

## Run with Docker (production)

```sh
cp .env.example .env        # then edit ADMIN_PASSWORD and SESSION_SECRET
docker compose up -d --build
```

The site is on http://localhost:3000 and the admin at http://localhost:3000/admin.
The database and uploaded images live in the `store-data` volume (`/app/data`), so they survive rebuilds.

**HTTPS:** point your domain at the server, set `DOMAIN` and `COOKIE_SECURE=true` in `.env`, then run
`docker compose --profile https up -d`. Caddy gets a certificate automatically.

**Backups:** copy the volume, e.g.
`docker run --rm -v come-again_store-data:/data -v "$PWD":/backup alpine tar czf /backup/store-backup.tgz -C /data .`

## Run locally (development)

Node 22.13 or newer.

```sh
npm install
npm run dev     # http://localhost:3000, admin password "admin" in dev unless ADMIN_PASSWORD is set
```

## Settings (`.env`)

| Variable | What it does |
| --- | --- |
| `ADMIN_PASSWORD` | Admin login password (required in production) |
| `SESSION_SECRET` | Long random string for signing admin sessions (`openssl rand -hex 32`) |
| `MPESA_PAYBILL` | Paybill number shown to customers |
| `SUPPORT_WHATSAPP` | WhatsApp number, e.g. `254712345678` |
| `SEED_DEMO_DATA` | `true` loads the demo catalogue into an empty database |
| `COOKIE_SECURE` | `true` once you serve over HTTPS |
| `SITE_URL`, `APP_PORT`, `DOMAIN` | Public URL, published port, domain for Caddy |

Delivery zones, fees and the free-delivery threshold are in `src/lib/config.ts`.

## Demo catalogue: replace before launch

On first start the store is filled with 26 demo products. Their names, brands and **photo links point to items on shevibe.com**. They are placeholders only: those photos belong to their owners, and hot-linking them on a live store is a copyright risk. Before launch, upload your supplier's photos in **Admin → Products** (or delete the demo products), or start with an empty catalogue by setting `SEED_DEMO_DATA=false` before the first run. The seed list is in `src/lib/seed.ts`.

## Next steps worth considering

- M-Pesa STK push (Daraja API) so customers pay from a prompt on their phone
- SMS/WhatsApp order notifications

## Visitor analytics

Admin → Visitors shows visitors, page views, top pages, where people came from, devices and a daily chart.
It is counted on this server only: the store sends a small first-party ping to `/api/v` on each page, which is
saved to the `page_views` table in SQLite. No cookies, no Google Analytics or Facebook pixel, and IP addresses
are never stored (a visitor is a daily-rotating hash). Admin pages, bots and browsers sending Do Not Track or
Global Privacy Control are skipped. Rows older than about 13 months are cleaned up automatically.
