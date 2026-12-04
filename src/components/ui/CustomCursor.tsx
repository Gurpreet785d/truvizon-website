"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Desktop-only cursor label shown over elements with data-cursor="…". */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      setLabel(target ? target.dataset.cursor || null : null);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block">
      <div
        className={`-translate-x-1/2 -translate-y-1/2 grid size-[104px] place-items-center rounded-full bg-brand text-center text-[13px] font-semibold text-white transition-[scale,opacity] duration-300 ease-out-expo ${label ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
      >
        {label}
      </div>
    </div>
  );
}
