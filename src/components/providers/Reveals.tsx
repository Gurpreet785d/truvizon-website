"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide scroll animations, declared with data attributes:
 *  data-reveal          fade + rise (staggered in batches)
 *  data-reveal-mask     clip-path image reveal
 *  data-split           heading lines/words rise through a mask
 *  data-parallax="0.1"  scroll-driven vertical drift (desktop)
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-reveal],[data-reveal-mask]", { clearProps: "all", opacity: 1 });
        return;
      }

      // Split headings into words wrapped in overflow masks.
      document.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])").forEach((el) => {
        el.setAttribute("data-split-done", "");
        const walk = (node: Node) => {
          Array.from(node.childNodes).forEach((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
              const parts = (child.textContent || "").split(/(\s+)/);
              const frag = document.createDocumentFragment();
              parts.forEach((p) => {
                if (!p) return;
                if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
                else {
                  const outer = document.createElement("span");
                  outer.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:0.08em;margin-bottom:-0.08em";
                  const inner = document.createElement("span");
                  inner.style.display = "inline-block";
                  inner.setAttribute("data-word", "");
                  inner.textContent = p;
                  outer.appendChild(inner);
                  frag.appendChild(outer);
                }
              });
              child.parentNode?.replaceChild(frag, child);
            } else if (child.nodeType === Node.ELEMENT_NODE && (child as HTMLElement).tagName !== "BR") {
              walk(child);
            }
          });
        };
        walk(el);
        const words = el.querySelectorAll("[data-word]");
        gsap.from(words, {
          yPercent: 110,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.04,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-mask]").forEach((el) => {
        gsap.to(el, {
          clipPath: "inset(0% 0 0 0)",
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = parseFloat(el.dataset.parallax || "0.1");
          gsap.fromTo(
            el,
            { yPercent: speed * 100 },
            { yPercent: -speed * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
    });

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(id);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
