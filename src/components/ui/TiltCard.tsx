"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

/** Subtle 3D tilt + cursor-following inner visual on fine-pointer devices. */
export function TiltCard({ children, className = "", max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
    const visual = el.querySelector<HTMLElement>("[data-visual]");
    const vx = visual ? gsap.quickTo(visual, "x", { duration: 0.8, ease: "power3.out" }) : null;
    const vy = visual ? gsap.quickTo(visual, "y", { duration: 0.8, ease: "power3.out" }) : null;
    gsap.set(el, { transformPerspective: 1200 });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      rx(-ny * max);
      ry(nx * max);
      vx?.(nx * 12);
      vy?.(ny * 12);
    };
    const leave = () => {
      rx(0); ry(0); vx?.(0); vy?.(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
