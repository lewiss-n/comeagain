import Link from "next/link";
import { DEMO, DEMO_ADMIN_PASSWORD } from "@/lib/demo";

/** Slim notice shown only in demo mode. */
export function DemoBanner({ admin = false }: { admin?: boolean }) {
  if (!DEMO) return null;
  const showPassword = !process.env.ADMIN_PASSWORD;
  return (
    <p className="print:hidden bg-plum text-cream text-center text-[13px] font-medium px-4 py-2">
      {admin ? (
        <>Demo admin. Sample data resets now and then, so feel free to change anything.</>
      ) : (
        <>
          Demo store: orders aren’t real and nothing ships.{" "}
          <Link href="/admin" className="underline underline-offset-2">See the admin</Link>
          {showPassword && <> (password “{DEMO_ADMIN_PASSWORD}”)</>}
        </>
      )}
    </p>
  );
}
