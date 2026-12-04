import type { Service } from "@/lib/content";

/** Small illustrative visuals for each service card (decorative, aria-hidden). */
export function ServiceVisual({ icon }: { icon: Service["icon"] }) {
  switch (icon) {
    case "share":
      return (
        <div aria-hidden className="pointer-events-none absolute -bottom-12 right-[-10px] hidden rotate-[-6deg] gap-3.5 transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:rotate-[-4deg] md:flex" data-visual>
          {["bg-lavender", "bg-gradient-to-br from-brand-soft to-brand -translate-y-8", "bg-brand-deep"].map((c, i) => (
            <div key={i} className={`h-[230px] w-[128px] rounded-[22px] border-[6px] border-ink p-2.5 ${c}`}>
              <div className="h-1.5 w-8 rounded-full bg-white/60" />
              <div className="mt-[120px] h-1.5 w-16 rounded-full bg-white/70" />
              <div className="mt-1.5 h-1.5 w-10 rounded-full bg-white/50" />
            </div>
          ))}
        </div>
      );
    case "target":
      return (
        <svg aria-hidden viewBox="0 0 320 120" className="mt-auto w-full" data-visual>
          <path d="M0 110 C60 100 90 78 140 82 S230 34 320 12 V120 H0z" fill="rgba(181,107,231,.25)" />
          <path d="M0 110 C60 100 90 78 140 82 S230 34 320 12" fill="none" stroke="#B56BE7" strokeWidth="3" />
          <circle cx="320" cy="12" r="6" fill="#fff" />
        </svg>
      );
    case "monitor":
      return (
        <div aria-hidden className="relative mt-auto h-[150px]" data-visual>
          <div className="absolute bottom-0 left-0 right-12 h-[140px] rounded-t-[14px] border border-b-0 border-line bg-surface-alt p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="h-2 w-2/5 rounded-full bg-brand" />
            <div className="mt-3 h-12 rounded-lg bg-lavender" />
            <div className="mt-2 h-2 w-3/4 rounded-full bg-line" />
          </div>
          <div className="absolute bottom-0 right-0 h-[140px] w-[76px] rounded-t-[16px] border-[5px] border-b-0 border-ink bg-brand transition-transform duration-500 group-hover:-translate-y-3" />
        </div>
      );
    case "search":
      return (
        <div aria-hidden className="mt-auto space-y-2.5" data-visual>
          <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-3.5 text-sm text-ink-muted">
            <svg className="size-4 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            best clinic near me
          </div>
          <div className="rounded-2xl border-[1.5px] border-brand bg-white p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-2"><span className="rounded-md bg-lavender px-1.5 py-0.5 text-[11px] font-semibold text-brand">#1</span><div className="h-2 w-1/2 rounded-full bg-brand" /></div>
            <div className="mt-2 h-1.5 w-4/5 rounded-full bg-line" />
          </div>
        </div>
      );
    case "clapperboard":
      return (
        <div aria-hidden className="mt-auto space-y-1.5" data-visual>
          <div className="flex gap-1">
            <div className="h-9 flex-[3] rounded-lg bg-brand" />
            <div className="h-9 flex-[2] rounded-lg bg-brand-soft" />
            <div className="h-9 flex-[4] rounded-lg bg-brand-deep" />
          </div>
          <div className="flex gap-1">
            <div className="h-4 flex-[5] rounded-md bg-lavender" />
            <div className="h-4 flex-[3] rounded-md bg-line" />
          </div>
          <div className="relative h-0.5 bg-line">
            <div className="absolute -top-1.5 left-[30%] h-3.5 w-0.5 bg-ink transition-[left] duration-[1.2s] ease-out-expo group-hover:left-[78%]" />
          </div>
        </div>
      );
    case "palette":
      return (
        <div aria-hidden className="flex items-end gap-3" data-visual>
          {["h-[140px] bg-brand-deep", "h-[112px] bg-brand", "h-[88px] bg-brand-soft", "h-[64px] bg-lavender"].map((c, i) => (
            <div key={i} className={`w-14 rounded-full transition-transform duration-500 sm:w-[72px] ${c}`} style={{ transitionDelay: `${i * 60}ms` }} />
          ))}
          <div className="pl-3 font-display text-[80px] font-extrabold leading-[0.8] tracking-[-0.05em] sm:text-[96px]">Aa</div>
        </div>
      );
  }
}
