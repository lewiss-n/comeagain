import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO, DEMO_ADMIN_PASSWORD, IS_VERCEL } from "./demo";

const COOKIE = "ca_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) {
    // Demo deploys need no secrets: derive one from the admin password and project, so a
    // custom ADMIN_PASSWORD also makes the cookie unforgeable without it.
    if (DEMO) {
      const basis = `${process.env.ADMIN_PASSWORD || DEMO_ADMIN_PASSWORD}:${process.env.VERCEL_PROJECT_ID || "local"}`;
      return crypto.createHash("sha256").update("come-again-demo:" + basis).digest("hex");
    }
    if (process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET must be set (at least 16 characters)");
    return "dev-only-secret-change-me";
  }
  return s;
}

function sign(value: string) {
  return crypto.createHmac("sha256", secret()).update(value).digest("hex");
}

export function checkPassword(input: string) {
  const expected =
    process.env.ADMIN_PASSWORD || (DEMO ? DEMO_ADMIN_PASSWORD : process.env.NODE_ENV === "production" ? "" : "admin");
  if (!expected) return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function createSession() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `admin.${exp}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE === "true" || IS_VERCEL,
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const i = raw.lastIndexOf(".");
  const payload = raw.slice(0, i);
  const sig = raw.slice(i + 1);
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const exp = Number(payload.split(".")[1]);
  return exp > Date.now() / 1000;
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** The password to show on the login page in demo mode, or null when it must stay hidden. */
export function demoPasswordHint() {
  return DEMO && !process.env.ADMIN_PASSWORD ? DEMO_ADMIN_PASSWORD : null;
}
