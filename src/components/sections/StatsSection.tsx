"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/** Renders only when verified stats exist in content.ts. */
export function StatsSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((n) => {
        const target = Number(n.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 85%", once: true },
          onUpdate: () => { n.textContent = Math.round(obj.v).toLocaleString("en-IN"); },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  if (stats.length === 0) return null;

  return (
    <section ref={root} aria-label="Truvizon in numbers" className="container-x py-20 lg:py-28">
      <dl className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-l border-line pl-6 lg:pl-8">
            <dt className="order-2 mt-3 text-base font-medium text-ink-muted">{s.label}</dt>
            <dd className="order-1 font-display text-[56px] font-extrabold leading-none tracking-[-0.04em] text-brand lg:text-[76px]">
              <span data-count={s.value}>{s.value.toLocaleString("en-IN")}</span>
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
