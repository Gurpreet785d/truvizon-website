export type Tone = "deep" | "brand" | "soft" | "lavender" | "violet" | "neutral";

export const toneClass: Record<Tone, string> = {
  deep: "bg-brand-deep text-white",
  brand: "bg-brand text-white",
  violet: "bg-brand-violet text-white",
  soft: "bg-brand-soft text-ink",
  lavender: "bg-lavender text-brand-deep",
  neutral: "bg-line text-ink",
};
