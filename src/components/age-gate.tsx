"use client";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

const KEY = "ca_age_ok";

export function AgeGate() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem(KEY)) setShow(true);
  }, []);
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "";
  }, [show]);
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-ink/70 backdrop-blur-xl grid place-items-center p-5" role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="rise w-full max-w-md rounded-2xl bg-cream p-8 text-center shadow-2xl shadow-ink/30">
        <Logo className="text-3xl" />
        <h2 id="age-title" className="mt-6 text-3xl font-bold">Are you 18 or older?</h2>
        <p className="mt-3 text-ink-soft leading-relaxed">
          This store sells adult products. Please confirm you are of legal age to continue.
        </p>
        <div className="mt-7 grid gap-3">
          <button
            className="btn btn-primary"
            onClick={() => {
              localStorage.setItem(KEY, "1");
              setShow(false);
            }}
          >
            Yes, I’m 18+
          </button>
          <a href="https://www.google.com" className="btn btn-ghost">No, take me back</a>
        </div>
      </div>
    </div>
  );
}
