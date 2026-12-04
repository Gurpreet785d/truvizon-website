"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { CalendarDays, ChartLine, Compass, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { photos } from "@/lib/content";

const cards = [
  { title: "Strategy First", text: "Marketing with a clear direction.", Icon: Compass, pos: "left-[4%] top-[55%] xl:left-[7%]", depth: 18, mobile: true },
  { title: "Performance Driven", text: "Focused on meaningful results.", Icon: ChartLine, pos: "left-[11%] top-[72%] xl:left-[13%]", depth: 30, mobile: false },
  { title: "Creative Studio", text: "Ideas brought to life.", Icon: Sparkles, pos: "right-[5%] top-[51%] xl:right-[9%]", depth: 24, mobile: true },
  { title: "Digital Growth", text: "Built around your business.", Icon: TrendingUp, pos: "right-[3%] top-[69%] xl:right-[5%]", depth: 14, mobile: false },
];

export function HeroSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-bg]", { opacity: 0, duration: 0.3, ease: "none" }, 0)
        .from("[data-nav]", { y: -24, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.2)
        .from("[data-hero-eyebrow]", { y: 16, opacity: 0, duration: 0.6 }, 0.35)
        .from("[data-hero-line]", { yPercent: 110, duration: 0.7, stagger: 0.12 }, 0.4)
        .from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.8)
        .from("[data-hero-cta]", { scale: 0.85, opacity: 0, duration: 0.5, ease: "power3.out" }, 1.0)
        .from("[data-hero-photo]", { yPercent: 18, opacity: 0, duration: 1.0 }, 0.7)
        .from("[data-hero-card]", { y: 30, opacity: 0, scale: 0.92, duration: 0.7, stagger: 0.1 }, 1.2)
        .from("[data-hero-deco]", { opacity: 0, scale: 0.6, duration: 0.8, stagger: 0.05 }, 1.2)
        .from("[data-hero-marquee]", { y: 30, opacity: 0, duration: 0.7, ease: "power3.out" }, 1.5);

      // Gentle independent floating for each card.
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((c, i) => {
        gsap.to(c, {
          y: gsap.utils.random(-16, -8),
          rotation: gsap.utils.random(-3, 3) || 1.5,
          duration: gsap.utils.random(3, 6),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.4,
        });
      });

      // Slow glow drift behind the subjects.
      gsap.to(el, { "--glow-x": "56%", "--glow-y": "70%", duration: 14, ease: "sine.inOut", repeat: -1, yoyo: true });

      // Cursor parallax (desktop only), lerped through quickTo.
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine) and (min-width: 1024px)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((node) => ({
          x: gsap.quickTo(node, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(node, "y", { duration: 1.2, ease: "power3.out" }),
          d: parseFloat(node.dataset.depth || "10"),
        }));
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.d);
            l.y(ny * l.d);
          });
        };
        el.addEventListener("pointermove", onMove);
        return () => el.removeEventListener("pointermove", onMove);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative px-3 pt-3 sm:px-4 sm:pt-4">
      <div data-hero-bg className="hero-gradient on-brand relative isolate overflow-hidden rounded-[28px] text-white sm:rounded-[40px] min-h-[820px] md:min-h-[940px] lg:h-[max(1000px,calc(100svh-32px))] lg:max-h-[1080px]">
        {/* decorative */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <span data-hero-deco data-depth="40" className="absolute left-[11%] top-[30%] hidden size-[72px] rounded-full border border-white/30 md:block" />
          <span data-hero-deco data-depth="-30" className="absolute right-[18%] top-[24%] hidden size-3 rounded-full bg-white/70 md:block" />
          <svg data-hero-deco data-depth="-20" className="absolute right-[13%] top-[30%] hidden size-7 text-white/75 md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" /></svg>
          <svg data-hero-deco data-depth="25" className="absolute left-[22%] top-[52%] hidden size-4 text-white/60 md:block" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" /></svg>
          <span data-hero-deco data-depth="-35" className="absolute right-[6%] top-[46%] hidden size-[88px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#e6c7ff,#7c28c5_70%)] opacity-90 lg:block" />
          <svg data-hero-deco data-depth="15" className="absolute -left-20 top-[38%] hidden h-[300px] w-[420px] text-white/15 md:block" viewBox="0 0 420 300" fill="none" stroke="currentColor"><path d="M0 280C120 260 180 120 420 20" strokeWidth="1.5" /></svg>
          <span data-hero-deco className="absolute left-[30%] top-[18%] hidden text-xl text-white/50 md:block">+</span>
          <span data-hero-deco className="absolute right-[28%] top-[44%] hidden text-lg text-white/40 md:block">+</span>
        </div>

        <div className="relative z-20 mx-auto max-w-5xl px-5 pt-32 text-center sm:pt-40 lg:pt-[150px]">
          <p data-hero-eyebrow className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 sm:text-xs">
            Independent creative &amp; digital growth agency
          </p>
          <h1 id="hero-title" className="mt-5 font-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[64px] lg:text-[92px] lg:leading-[0.98] lg:tracking-[-0.045em]">
            <span className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block">Creative Minds.</span></span>
            <span className="block overflow-hidden pb-[0.06em]"><span data-hero-line className="block">Meaningful Growth.</span></span>
          </h1>
          <p data-hero-sub className="mx-auto mt-6 max-w-[560px] text-base leading-7 text-white/85 sm:text-lg">
            We bring strategy, creativity and technology together to help businesses stand out, connect with the right people and grow with confidence.
          </p>
          <div data-hero-cta className="mt-8">
            <Button href="/contact" variant="dark" size="lg" onClickTrack="hero_book_call" icon={<CalendarDays className="size-[18px]" strokeWidth={1.75} aria-hidden />}>
              Book a Strategy Call
            </Button>
          </div>
        </div>

        {/* photography */}
        <div data-hero-photo className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
          <div data-depth="6" className="relative h-[260px] w-[92%] sm:h-[330px] md:w-[66%] lg:h-[370px] lg:w-[56%] xl:w-[54%]">
            {photos.heroTeam ? (
              <Image src={photos.heroTeam} alt="Two members of the Truvizon team" fill priority sizes="(max-width: 768px) 92vw, 60vw" className="object-contain object-bottom" />
            ) : photos.heroArches ? (
              <div className="flex h-full items-end justify-center gap-3 sm:gap-4">
                {photos.heroArches.map((ph, i) => (
                  <div key={ph.src} className={`relative flex-1 overflow-hidden rounded-t-[220px] border-[6px] border-b-0 border-white/25 ${i === 0 ? "h-[88%]" : "h-full"}`}>
                    <Image src={ph.src} alt={ph.alt} fill priority sizes="(max-width: 768px) 46vw, 30vw" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-deep/40 via-transparent to-transparent" />
                  </div>
                ))}
              </div>
            ) : (
              <div role="img" aria-label="Image placeholder: Truvizon team photography" className="flex h-full items-end justify-center gap-3 sm:gap-4">
                <div className="grid h-[88%] flex-1 place-items-center rounded-t-[220px] border-[1.5px] border-b-0 border-dashed border-white/55 bg-gradient-to-b from-white/20 to-white/5 p-6 text-center text-sm text-white">
                  Team photo · creative with laptop
                </div>
                <div className="grid h-full flex-1 place-items-center rounded-t-[220px] border-[1.5px] border-b-0 border-dashed border-white/55 bg-gradient-to-b from-white/20 to-white/5 p-6 text-center text-sm text-white">
                  Team photo · second creative
                </div>
              </div>
            )}
          </div>
        </div>

        {/* floating cards */}
        {cards.map(({ title, text, Icon, pos, depth, mobile }) => (
          <div key={title} data-hero-card className={`absolute z-20 ${pos} ${mobile ? "hidden md:block" : "hidden lg:block"}`}>
            <div data-depth={depth}>
              <div data-float className="glass w-[176px] rounded-[20px] p-4 xl:w-[200px]">
                <span className="grid size-[34px] place-items-center rounded-full bg-white text-brand">
                  <Icon className="size-[18px]" strokeWidth={1.75} aria-hidden />
                </span>
                <p className="mt-3 font-display text-[17px] font-bold leading-tight">{title}</p>
                <p className="mt-1 text-[13px] leading-[18px] text-white/85">{text}</p>
              </div>
            </div>
          </div>
        ))}

        <div data-hero-marquee className="absolute inset-x-0 bottom-5 z-30 sm:bottom-7">
          <LogoMarquee />
        </div>
      </div>
    </section>
  );
}
