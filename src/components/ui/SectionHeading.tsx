import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "split" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "split", as = "h2", className = "" }: Props) {
  const H = as;
  if (align === "center") {
    return (
      <div className={`mx-auto max-w-3xl text-center ${className}`}>
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <H className="h-section mt-4" data-split>{title}</H>
        {lead && <p className="lead mx-auto mt-6 max-w-xl" data-reveal>{lead}</p>}
      </div>
    );
  }
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-12 gap-y-6 ${className}`}>
      <div className="max-w-3xl flex-[1_1_560px]">
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <H className="h-section mt-4" data-split>{title}</H>
      </div>
      {lead && align === "split" && <p className="lead max-w-md flex-[0_1_420px]" data-reveal>{lead}</p>}
      {lead && align === "left" && <p className="lead basis-full max-w-xl" data-reveal>{lead}</p>}
    </div>
  );
}
