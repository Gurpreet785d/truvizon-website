"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav, site, whatsappHref } from "@/lib/site";
import { services } from "@/lib/content";
import { ServiceIcon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMega(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const light = !scrolled && !pathname.startsWith("/contact"); // transparent only over a full-width purple hero

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    closeTimer.current = window.setTimeout(() => setMega(false), 120);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header data-nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[1400px] items-center justify-between gap-6 rounded-full transition-all duration-500 ease-out-expo ${
            light ? "px-4 py-4 text-white sm:px-8 sm:py-5" : "mt-1 border border-line bg-white/80 px-4 py-2.5 text-ink shadow-[0_10px_30px_-20px_rgba(80,17,138,0.35)] backdrop-blur-xl sm:pl-7 sm:pr-2.5"
          } ${light ? "on-brand" : ""}`}
        >
          <Link href="/" className="relative block h-9 w-[160px] shrink-0 sm:h-10 sm:w-[178px]" aria-label="Truvizon home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-white.png" alt="Truvizon — Digital Marketing Agency" width={900} height={202} className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" alt="" aria-hidden width={900} height={202} className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`} />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) =>
                item.mega ? (
                  <li key={item.href} className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
                    <button
                      type="button"
                      aria-expanded={mega}
                      aria-controls="mega-services"
                      onClick={() => setMega((m) => !m)}
                      className={`group relative flex items-center gap-1 py-1.5 text-[15px] font-medium ${isActive(item.href) ? "" : "opacity-90 hover:opacity-100"}`}
                    >
                      {item.label}
                      <ChevronDown className={`size-4 transition-transform duration-300 ${mega ? "rotate-180" : ""}`} aria-hidden />
                      <span className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 ${isActive(item.href) ? "scale-x-100" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {mega && (
                        <motion.div
                          id="mega-services"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-5"
                        >
                          <div className="grid grid-cols-[1fr_1fr_220px] gap-1 rounded-[28px] border border-line bg-white p-3 text-ink shadow-float">
                            <div className="col-span-2 grid grid-cols-2 gap-1">
                              {services.map((s) => (
                                <Link key={s.slug} href={`/services/${s.slug}`} className="group/item flex gap-3 rounded-2xl p-3.5 transition-colors hover:bg-surface-alt">
                                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-brand transition-colors group-hover/item:bg-brand group-hover/item:text-white">
                                    <ServiceIcon name={s.icon} className="size-[18px]" />
                                  </span>
                                  <span>
                                    <span className="block text-[15px] font-semibold">{s.title}</span>
                                    <span className="mt-1 block text-[13px] leading-[18px] text-ink-muted">{s.short}</span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                            <div className="flex flex-col justify-between rounded-[20px] bg-brand-deep p-5 text-white on-brand">
                              <p className="font-display text-xl font-bold leading-tight">Not sure where to start?</p>
                              <p className="mt-2 text-[13px] leading-5 text-white/80">Tell us about your business and we&apos;ll suggest the right mix.</p>
                              <Link href="/services" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline">
                                All services <ArrowUpRight className="size-4" aria-hidden />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="group relative py-1.5 text-[15px] font-medium"
                    >
                      {item.label}
                      <span className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 ${isActive(item.href) ? "scale-x-100" : ""}`} />
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <MagneticButton>
              <Link
                href="/contact"
                data-track="nav_lets_talk"
                className={`group hidden h-[50px] items-center gap-3 rounded-full pl-6 pr-1.5 text-[15px] font-semibold transition-colors sm:inline-flex ${
                  light ? "bg-white text-ink shadow-button" : "bg-brand text-white hover:bg-brand-violet"
                }`}
              >
                Let&apos;s Talk
                <span className={`grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${light ? "bg-brand text-white" : "bg-white text-brand"}`}>
                  <ArrowUpRight className="size-[18px]" strokeWidth={1.75} aria-hidden />
                </span>
              </Link>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`grid size-12 place-items-center rounded-full lg:hidden ${light ? "bg-white/15 text-white" : "bg-surface-alt text-ink"}`}
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hero-gradient on-brand fixed inset-0 z-[60] flex flex-col overflow-y-auto px-6 pb-8 pt-6 text-white"
          >
            <div className="flex items-center justify-between">
              <Link href="/" aria-label="Truvizon home" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-white.png" alt="Truvizon — Digital Marketing Agency" width={900} height={202} className="h-10 w-auto" />
              </Link>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-12 place-items-center rounded-full bg-white/15">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-12">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={item.href} className="flex items-center justify-between border-b border-white/15 py-4 font-display text-[34px] font-bold tracking-[-0.03em]">
                      {item.label}
                      <ArrowUpRight className="size-6 opacity-70" aria-hidden />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="mt-auto grid gap-3 pt-10">
              <Link href="/contact" className="flex h-14 items-center justify-center rounded-full bg-white font-semibold text-ink">
                Book a Strategy Call
              </Link>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center rounded-full border border-white/40 font-semibold">
                Connect on WhatsApp
              </a>
              <p className="mt-4 text-center text-sm text-white/75">{site.location}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
