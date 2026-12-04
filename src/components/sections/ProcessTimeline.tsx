"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const visuals = [
  { label: "Discover", chips: ["Your customers", "Your market", "What makes you different"] },
  { label: "Strategise", chips: ["Goals", "Channels", "Roadmap", "Budget"] },
  { label: "Create & Execute", chips: ["Content", "Design", "Development", "Campaigns"] },
  { label: "Measure & Improve", chips: ["Tracking", "Reporting", "Insights", "Next steps"] },
];

export function ProcessTimeline() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-progress]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: true } },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
        ScrollTrigger.create({ trigger: step, start: "top 60%", end: "bottom 60%", onToggle: (self) => self.isActive && setActive(i) });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const v = visuals[active];

  return (
    <section ref={root} aria-labelledby="process-title" className="container-x section-y">
      <div className="flex flex-wrap gap-16">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="eyebrow" data-reveal>How we work</p>
          <h2 id="process-title" className="h-section mt-4" data-split>No guesswork.<br />Just a clear direction.</h2>
          <ol data-steps className="relative mt-14">
            <span aria-hidden className="absolute bottom-10 left-[27px] top-7 w-0.5 bg-line" />
            <span aria-hidden data-progress className="absolute bottom-10 left-[27px] top-7 w-0.5 origin-top bg-brand" />
            {processSteps.map((s, i) => (
              <li key={s.n} data-step className="relative grid grid-cols-[56px_1fr] gap-6 pb-14 last:pb-0">
                <span className={`relative grid size-14 place-items-center rounded-full border-[1.5px] font-display font-bold transition-colors duration-500 ${i <= active ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-muted"}`}>{s.n}</span>
                <div className={`transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-60 lg:opacity-50"}`}>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-[26px] text-ink-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="hidden min-w-0 flex-[1_1_440px] lg:block">
          <div className="sticky top-32 flex h-[560px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-deep to-brand-violet p-10 text-white">
            <div className="flex justify-between text-[13px] font-semibold text-white/80">
              <span>Stage 0{active + 1} / 04</span>
              <span>{v.label}</span>
            </div>
            <div aria-hidden className="relative h-[280px]">
              <div className="absolute left-[8%] top-[6%] size-[190px] rounded-full border border-white/40 transition-transform duration-700 ease-out-expo" style={{ transform: `translate(${active * 24}px, ${active * 6}px)` }} />
              <div className="absolute left-[30%] top-[22%] size-[190px] rounded-full bg-brand-soft/55 transition-transform duration-700 ease-out-expo" style={{ transform: `translate(${-active * 18}px, ${active * 10}px) scale(${1 + active * 0.06})` }} />
              <div className="absolute inset-0 flex flex-wrap content-end gap-2.5">
                {v.chips.map((c, i) => (
                  <span key={`${active}-${c}`} className={`animate-[chip_0.6s_var(--ease-out-expo)_both] rounded-2xl px-4 py-3 text-sm font-semibold ${i === 0 ? "bg-white text-brand-deep" : "glass"}`} style={{ animationDelay: `${i * 70}ms` }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <p className="font-display text-[28px] font-bold leading-tight tracking-[-0.02em]">{processSteps[active].text}</p>
          </div>
        </div>
      </div>
      <style>{`@keyframes chip{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
