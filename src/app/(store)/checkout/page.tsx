import type { Metadata } from "next";
import { listDisguises } from "@/lib/store";
import { DELIVERY_ZONES, FREE_DELIVERY_OVER, PAYMENT_METHODS } from "@/lib/config";
import { CheckoutForm } from "./checkout-form";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-10">
      <h1 className="text-3xl sm:text-5xl font-extrabold">Checkout</h1>
      <p className="mt-2 text-ink-soft">No account needed. Just a name, phone number and where to deliver.</p>
      <CheckoutForm
        disguises={listDisguises()}
        zones={DELIVERY_ZONES.map((z) => ({ ...z }))}
        payments={PAYMENT_METHODS.map((p) => ({ ...p }))}
        freeOver={FREE_DELIVERY_OVER}
      />
    </div>
  );
}
