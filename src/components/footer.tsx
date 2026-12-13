import Link from "next/link";
import { Logo } from "./logo";

export function Footer({ whatsapp }: { whatsapp: string }) {
  return (
    <footer className="mt-16 sm:mt-24 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 grid gap-10 grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo className="text-4xl text-cream" />
          <p className="mt-4 max-w-sm text-cream/75 leading-relaxed">
            A small adult shop based in Nairobi. We pack every order in a plain box and deliver all over Kenya.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-cream">Shop</h4>
          <ul className="mt-4 space-y-2 text-cream/85">
            <li><Link href="/shop" className="hover:text-blush">All products</Link></li>
            <li><Link href="/shop/vibrators" className="hover:text-blush">Vibrators</Link></li>
            <li><Link href="/shop/couples" className="hover:text-blush">Couples</Link></li>
            <li><Link href="/shop/lubes-care" className="hover:text-blush">Lubes & care</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-cream">Delivery</h4>
          <ul className="mt-4 space-y-2 text-cream/85">
            <li><Link href="/discreet-delivery" className="hover:text-blush">How delivery works</Link></li>
            <li><Link href="/discreet-delivery#disguise" className="hover:text-blush">Parcel stickers</Link></li>
            <li><Link href="/discreet-delivery#privacy" className="hover:text-blush">Your privacy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-cream">Talk to us</h4>
          <ul className="mt-4 space-y-2 text-cream/85">
            <li><a href={`https://wa.me/${whatsapp}`} className="hover:text-blush" rel="noopener" target="_blank">WhatsApp</a></li>
            <li>Monday to Saturday, 9am to 8pm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row gap-2 justify-between text-sm text-cream/60">
          <p>© {new Date().getFullYear()} Come Again. Adults 18+ only.</p>
          <p>Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  );
}
