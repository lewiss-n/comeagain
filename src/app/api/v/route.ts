import { NextResponse, type NextRequest } from "next/server";
import { recordView } from "@/lib/analytics";

// First-party page-view beacon. No cookies, no third parties. See src/lib/analytics.ts.
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { p?: unknown; r?: unknown };
    if (req.headers.get("dnt") === "1" || req.headers.get("sec-gpc") === "1") return new NextResponse(null, { status: 204 });
    const ip = (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "").trim();
    recordView({
      path: typeof body.p === "string" ? body.p : "",
      referrer: typeof body.r === "string" ? body.r : "",
      ua: req.headers.get("user-agent") || "",
      ip,
      host: req.headers.get("host")?.split(":")[0] || "",
    });
  } catch {
    // Never let analytics break the store.
  }
  return new NextResponse(null, { status: 204 });
}
