import Image from "next/image";
import { clientLogos, services } from "@/lib/content";

/**
 * Seamless marquee of client logos in glass tiles. Until genuine logos are
 * added in content.ts it shows Truvizon's capabilities instead, so no fake
 * client names ever appear.
 */
export function LogoMarquee() {
  const hasLogos = clientLogos.length > 0;
  const items = hasLogos ? clientLogos.map((l) => ({ key: l.name, node: <Image src={l.src} alt={l.name} width={140} height={40} className="h-9 w-auto object-contain opacity-90" /> })) : services.map((s) => ({ key: s.slug, node: <span className="text-sm font-semibold">{s.title}</span> }));
  // Repeat so one half always overfills the viewport, then duplicate for the -50% loop.
  const half = [...items, ...items];
  const track = [...half, ...half];

  return (
    <div className="mask-x group overflow-hidden" aria-label={hasLogos ? "Clients we work with" : "What we do"} role="region">
      <ul className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] sm:gap-4 motion-reduce:animate-none" style={{ ["--marquee-duration" as string]: "45s" }}>
        {track.map((it, i) => (
          <li
            key={`${it.key}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className="glass grid h-16 w-[170px] place-items-center rounded-xl px-4 text-center text-white transition-transform duration-300 hover:scale-[1.04] sm:h-[76px] sm:w-[190px]"
          >
            {it.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
