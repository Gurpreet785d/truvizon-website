"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="grid size-11 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-deep"
    >
      <ArrowUp className="size-4" aria-hidden />
    </button>
  );
}
