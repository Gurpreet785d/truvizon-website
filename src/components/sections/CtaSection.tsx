import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappHref } from "@/lib/site";

export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="px-3 py-16 sm:px-4 lg:py-[120px]">
      <div className="cta-gradient on-brand relative mx-auto max-w-[1416px] overflow-hidden rounded-[28px] px-6 py-20 text-center text-white sm:rounded-[40px] sm:py-28">
        <svg aria-hidden className="absolute -left-16 -top-16 size-[240px] text-white/20 animate-[spin_60s_linear_infinite] motion-reduce:animate-none" viewBox="0 0 220 220" fill="none" stroke="currentColor"><circle cx="110" cy="110" r="108" strokeDasharray="4 8" /><circle cx="110" cy="110" r="70" /></svg>
        <svg aria-hidden className="absolute right-[16%] top-16 size-8 text-white/75" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" /></svg>
        <span aria-hidden className="absolute -bottom-24 -right-10 size-[280px] rounded-full bg-brand-soft/40 blur-2xl" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-white/85" data-reveal>Let&apos;s build something better</p>
        <h2 id="cta-title" className="relative mt-5 font-display text-[44px] font-extrabold leading-[1] tracking-[-0.04em] sm:text-[64px] lg:text-[88px]" data-split>
          Your next chapter<br />starts here.
        </h2>
        <p className="relative mx-auto mt-7 max-w-[600px] text-lg leading-7 text-white/88" data-reveal>
          Whether you&apos;re building a brand, improving your digital presence or looking for a better marketing partner, we&apos;d love to hear what you have in mind.
        </p>
        <div className="relative mt-10 flex flex-wrap justify-center gap-4" data-reveal>
          <Button href="/contact" variant="light" size="lg" onClickTrack="cta_lets_talk">Let&apos;s Talk Business</Button>
          <Button href={whatsappHref()} variant="ghost-on-brand" size="lg" external icon={<MessageCircle className="size-[18px]" aria-hidden />}>
            Connect on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
