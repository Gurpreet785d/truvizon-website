import Image from "next/image";

type Props = {
  label: string;
  src?: string | { src: string; alt: string };
  alt?: string;
  className?: string;
  tone?: "light" | "brand" | "glass" | "soft" | "deep";
  sizes?: string;
  priority?: boolean;
};

const tones = {
  light: "bg-lavender text-brand-deep",
  brand: "bg-brand text-white",
  deep: "bg-brand-deep text-white",
  soft: "bg-brand-soft text-ink",
  glass: "bg-white/15 text-white border border-dashed border-white/50",
};

/**
 * Shows a real image when `src` is set; otherwise a clearly labelled slot so
 * nobody mistakes a placeholder for real photography.
 */
export function PhotoSlot({ label, src, alt, className = "", tone = "light", sizes = "(max-width: 768px) 100vw, 50vw", priority }: Props) {
  if (src) {
    const s = typeof src === "string" ? { src, alt: alt ?? label } : src;
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={s.src} alt={alt ?? s.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div role="img" aria-label={`Image placeholder: ${label}`} className={`grid place-items-center p-6 text-center text-sm font-medium ${tones[tone]} ${className}`}>
      <span className="max-w-[24ch] opacity-90">{label}</span>
    </div>
  );
}
