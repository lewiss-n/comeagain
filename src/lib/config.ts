export const DELIVERY_ZONES = [
  { id: "nairobi-cbd", label: "Nairobi CBD & nearby", eta: "Same day", fee: 250 },
  { id: "greater-nairobi", label: "Greater Nairobi (Westlands, Kilimani, Ruaka, Rongai, Kitengela…)", eta: "Same or next day", fee: 400 },
  { id: "countrywide", label: "Countrywide courier (Mombasa, Kisumu, Nakuru, Eldoret…)", eta: "1–3 days", fee: 600 },
  { id: "pickup", label: "Collect from a pick-up point", eta: "Next day", fee: 0 },
] as const;

export const FREE_DELIVERY_OVER = 10000;

export const PAYMENT_METHODS = [
  { id: "mpesa-delivery", label: "M-Pesa on delivery", note: "Pay the rider when your parcel arrives." },
  { id: "mpesa-paybill", label: "M-Pesa Paybill now", note: "We confirm your payment and dispatch right away." },
] as const;

export const ORDER_STATUSES = ["pending", "paid", "packed", "dispatched", "delivered", "cancelled"] as const;

export function deliveryFee(zoneId: string, subtotal: number) {
  const z = DELIVERY_ZONES.find((d) => d.id === zoneId);
  if (!z) return null;
  if (subtotal >= FREE_DELIVERY_OVER) return 0;
  return z.fee;
}

export const site = {
  paybill: process.env.MPESA_PAYBILL || "000000",
  accountHint: process.env.MPESA_ACCOUNT_HINT || "Your order number",
  whatsapp: process.env.SUPPORT_WHATSAPP || "254700000000",
  url: process.env.SITE_URL || "http://localhost:3000",
};
