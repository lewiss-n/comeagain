"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Sends one first-party page view per page to /api/v. No cookies, nothing third-party. */
export function PageView() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    const ref = first.current ? document.referrer : "";
    first.current = false;
    const body = JSON.stringify({ p: path, r: ref });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/v", new Blob([body], { type: "application/json" }));
    else fetch("/api/v", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
  }, [path]);
  return null;
}
