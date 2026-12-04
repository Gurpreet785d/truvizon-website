"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Tracks WhatsApp, phone, email and any [data-track] clicks site-wide. */
export function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.includes("wa.me") || href.includes("whatsapp")) track("whatsapp_click", { link_url: href, page: location.pathname });
      else if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
      else if (href.startsWith("mailto:")) track("email_click", { page: location.pathname });
      const label = a.dataset.track;
      if (label) track("cta_click", { label, page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
