import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { demoPasswordHint, isAdmin } from "@/lib/auth";
import { Logo } from "@/components/logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin login", robots: { index: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const hint = demoPasswordHint();
  return (
    <div className="min-h-dvh grid place-items-center p-5 bg-lilac-soft">
      <div className="w-full max-w-sm rounded-2xl bg-cream p-8 ring-1 ring-line">
        <Logo className="text-3xl" />
        <h1 className="mt-6 text-2xl font-bold">Store admin</h1>
        {hint && (
          <p className="mt-2 text-sm text-ink/70">
            This is a demo. The password is <strong className="font-semibold text-ink">{hint}</strong>.
          </p>
        )}
        <LoginForm />
      </div>
    </div>
  );
}
