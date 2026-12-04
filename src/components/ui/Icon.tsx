import { Clapperboard, Monitor, Palette, Search, Share2, Target } from "lucide-react";
import type { Service } from "@/lib/content";

const map = { share: Share2, target: Target, monitor: Monitor, search: Search, clapperboard: Clapperboard, palette: Palette };

export function ServiceIcon({ name, className = "size-5" }: { name: Service["icon"]; className?: string }) {
  const I = map[name];
  return <I className={className} strokeWidth={1.75} aria-hidden />;
}
