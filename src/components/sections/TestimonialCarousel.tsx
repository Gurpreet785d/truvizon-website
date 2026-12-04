"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { testimonials } from "@/lib/content";

/** Renders only when real testimonials exist in content.ts. Drag or use arrows; no auto-rotation. */
export function TestimonialCarousel() {
  const [[i, dir], set] = useState<[number, number]>([0, 0]);
  if (testimonials.length === 0) return null;
  const n = testimonials.length;
  const go = (d: number) => set(([cur]) => [(cur + d + n) % n, d]);
  const t = testimonials[i];

  return (
    <section aria-labelledby="testimonials-title" className="container-x section-y">
      <p className="eyebrow" data-reveal>Good words from good people</p>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="testimonials-title" className="h-section mt-4" data-split>The relationships<br />behind our work.</h2>
        {n > 1 && (
          <div className="flex gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-14 place-items-center rounded-full border border-line transition-colors hover:border-ink"><ArrowLeft className="size-5" aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-14 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-brand-violet"><ArrowRight className="size-5" aria-hidden /></button>
          </div>
        )}
      </div>
      <div className="relative mt-12 overflow-hidden rounded-[28px] border border-line bg-surface-alt" aria-live="polite">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.figure
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            drag={n > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
            className="flex cursor-grab flex-wrap items-center gap-10 p-8 active:cursor-grabbing sm:p-14"
          >
            {t.photo && (
              <div className="relative h-[240px] w-[200px] shrink-0 overflow-hidden rounded-3xl">
                <Image src={t.photo} alt={t.name} fill sizes="200px" className="object-cover" />
              </div>
            )}
            <div className="min-w-0 flex-[1_1_480px]">
              <span aria-hidden className="block font-serif text-[120px] leading-[0.6] text-brand-soft">&ldquo;</span>
              <blockquote className="mt-2 font-display text-[22px] font-semibold leading-[1.45] tracking-[-0.015em] sm:text-[28px]">{t.quote}</blockquote>
              <figcaption className="mt-6">
                <span className="block font-semibold">{t.name}</span>
                <span className="mt-1 block text-[15px] text-ink-muted">{t.role}, {t.company}</span>
              </figcaption>
            </div>
          </motion.figure>
        </AnimatePresence>
      </div>
    </section>
  );
}
