import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-dvh grid place-items-center p-6 text-center">
      <div>
        <h1 className="text-5xl font-bold">Come <span className="serif-accent text-plum">again?</span></h1>
        <p className="mt-3 text-ink-soft">We couldn’t find that page.</p>
        <Link href="/" className="btn btn-primary mt-8">Back to the shop</Link>
      </div>
    </div>
  );
}
