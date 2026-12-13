export function kes(n: number) {
  return "KES\u00a0" + Math.round(n).toLocaleString("en-KE");
}

export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "");
  let m = digits.match(/^\+?254([17]\d{8})$/);
  if (m) return "+254" + m[1];
  m = digits.match(/^0([17]\d{8})$/);
  if (m) return "+254" + m[1];
  return null;
}
