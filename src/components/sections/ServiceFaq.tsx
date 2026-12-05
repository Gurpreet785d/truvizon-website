"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";

import { faqLd, type Faq } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export function serviceFaqs(service: string): Faq[] {
  return [
    { q: `How do you price ${service.toLowerCase()}?`, a: "Every business is different, so we quote after a short discovery call. You'll get a clear scope, timeline and monthly or project fee before anything starts." },
    { q: "How soon can we get started?", a: "Usually within one to two weeks of agreeing the scope. The first few weeks focus on understanding your business and setting up what's needed." },
    { q: "Will we get regular reports?", a: "Yes. You'll get plain-language reports that explain what we did, what happened and what we'll do next, plus a regular call to talk it through." },
    { q: "Do you guarantee results?", a: "No honest agency can guarantee specific results. What we do promise is a clear strategy, careful execution, transparent reporting and continuous improvement." },
  ];
}

export function ServiceFaq({ service, faqs = serviceFaqs(service ?? ""), title = "Good to know." }: { service?: string; faqs?: Faq[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-title" className="container-x section-y">
      <JsonLd data={faqLd(faqs)} />
      <div className="flex flex-wrap gap-12">
        <div className="flex-[1_1_360px]">
          <p className="eyebrow" data-reveal>Questions</p>
          <h2 id="faq-title" className="h-section mt-4" data-split>{title}</h2>
        </div>
        <div className="min-w-0 flex-[2_1_560px] divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold tracking-[-0.01em] sm:text-[22px]"
                  >
                    {f.q}
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-brand text-white" : "bg-lavender text-brand"}`}>
                      <Plus className="size-5" aria-hidden />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <p className="max-w-2xl pb-6 text-[17px] leading-7 text-ink-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
