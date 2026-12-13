/**
 * Demo mode: the store runs with no setup and no secrets.
 *
 * On by default when deployed to Vercel (VERCEL=1), or anywhere with DEMO_MODE=true.
 * Turn it off with DEMO_MODE=false. In demo mode:
 * - the database lives in its own temp folder (DEMO_DATA_DIR to override), never in DATA_DIR,
 *   and is wiped and rebuilt with sample data every time the server starts
 * - sample orders and visitor stats are added so the admin has something to show
 * - the admin password defaults to DEMO_ADMIN_PASSWORD ("demo") unless ADMIN_PASSWORD is set
 * - a slim banner tells visitors that orders are not real
 */
export const IS_VERCEL = !!process.env.VERCEL;

export const DEMO =
  process.env.DEMO_MODE === "true" || (IS_VERCEL && process.env.DEMO_MODE !== "false");

export const DEMO_ADMIN_PASSWORD = "demo";
