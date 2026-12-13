import type { Metadata, Viewport } from "next";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: { default: "Come Again | Discreet pleasure, delivered across Kenya", template: "%s | Come Again" },
  description:
    "Body-safe adult toys delivered in plain packaging across Kenya. Disguise your parcel, pay with M-Pesa, and get same-day delivery in Nairobi.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fcf7f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
