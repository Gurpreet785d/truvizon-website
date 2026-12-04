import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { MagneticButton } from "./MagneticButton";

type Variant = "primary" | "dark" | "light" | "ghost" | "ghost-on-brand";

const styles: Record<Variant, { base: string; icon: string }> = {
  primary: { base: "bg-brand text-white hover:bg-brand-violet", icon: "bg-white text-brand" },
  dark: { base: "bg-[#2a0848] text-white hover:bg-brand-deep", icon: "bg-white text-brand-deep" },
  light: { base: "bg-white text-ink shadow-button hover:bg-lavender", icon: "bg-brand text-white" },
  ghost: { base: "border border-line bg-white text-ink hover:border-ink", icon: "" },
  "ghost-on-brand": { base: "border border-white/40 text-white hover:bg-white/10", icon: "" },
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode | false;
  size?: "md" | "lg";
  magnetic?: boolean;
  external?: boolean;
  className?: string;
  onClickTrack?: string;
};

export function Button({ href, children, variant = "primary", icon, size = "md", magnetic = true, external, className = "", onClickTrack }: Props) {
  const s = styles[variant];
  const hasIcon = icon !== false && (variant === "primary" || variant === "dark" || variant === "light");
  const h = size === "lg" ? "h-[58px] text-base" : "h-[52px] text-[15px]";
  const pad = hasIcon ? "pl-6 pr-1.5 sm:pl-7" : "px-6 sm:px-7";
  const cls = `group inline-flex items-center gap-3 whitespace-nowrap rounded-full font-semibold transition-colors duration-200 ${h} ${pad} ${s.base} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {hasIcon && (
        <span
          data-magnetic-icon
          className={`grid place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${size === "lg" ? "size-[46px]" : "size-10"} ${s.icon}`}
        >
          {icon ?? <ArrowUpRight className="size-[18px]" strokeWidth={1.75} aria-hidden />}
        </span>
      )}
      {!hasIcon && icon ? icon : null}
    </>
  );
  const link = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} data-track={onClickTrack}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls} data-track={onClickTrack}>
      {content}
    </Link>
  );
  return magnetic ? <MagneticButton>{link}</MagneticButton> : link;
}
