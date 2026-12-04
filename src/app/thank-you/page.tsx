import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappHref } from "@/lib/site";
import { ConversionPing } from "@/components/ui/ConversionPing";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false }, alternates: { canonical: "/thank-you" } };

export default function ThankYouPage() {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="hero-gradient on-brand relative grid min-h-[86svh] place-items-center overflow-hidden rounded-[28px] px-6 pb-20 pt-36 text-center text-white sm:rounded-[40px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85">Enquiry received</p>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-[48px] font-extrabold leading-[1] tracking-[-0.04em] sm:text-[80px]" data-split>Thank you. We&apos;ll be in touch soon.</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-7 text-white/88">Someone from our team will reply within one working day. If it&apos;s urgent, WhatsApp is the quickest way to reach us.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/" variant="light">Back to home</Button>
            <Button href={whatsappHref()} external variant="ghost-on-brand" icon={<MessageCircle className="size-[18px]" aria-hidden />}>Connect on WhatsApp</Button>
          </div>
        </div>
      </div>
      <ConversionPing />
      <div className="h-16" />
    </section>
  );
}
