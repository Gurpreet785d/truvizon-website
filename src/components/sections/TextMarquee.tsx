"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const words = ["Strategy", "Creativity", "Technology", "Growth"];

/** Oversized outlined/filled type that drifts and reverses with scroll direction. Static under reduced motion. */
export function TextMarquee() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(el, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        gsap.to(tween, { timeScale: self.direction * Math.min(4, 1 + Math.abs(self.getVelocity()) / 800), duration: 0.3, overwrite: true });
        gsap.to(tween, { timeScale: self.direction, duration: 1, delay: 0.3 });
      },
    });
    return () => {
      tween.kill();
      st.kill();
    };
  }, []);

  const row = [...words, ...words];
  return (
    <section aria-label="Strategy, creativity, technology, growth" className="overflow-hidden bg-lavender py-8 sm:py-10">
      <div ref={track} aria-hidden className="flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-8 sm:gap-10">
                <span className={`font-display text-[56px] font-extrabold uppercase leading-none tracking-[-0.04em] sm:text-[88px] lg:text-[112px] ${i % 2 ? "text-outline" : "text-brand-deep"}`}>{w}</span>
                <span className="text-[40px] text-brand-soft sm:text-[64px]">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
