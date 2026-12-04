"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Desktop: pinned, scroll-driven horizontal track. Mobile/tablet: natural vertical stack. */
export function HorizontalScroller({ children, className = "" }: { children: ReactNode; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, t.scrollWidth - w.clientWidth);
      if (distance() < 40) return;
      gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: w, start: "top 15%", end: () => `+=${distance()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <div ref={track} className="container-x flex flex-col gap-12 lg:w-max lg:max-w-none lg:flex-row lg:items-start lg:gap-8 lg:pr-[10vw]">
        {children}
      </div>
    </div>
  );
}
