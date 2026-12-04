"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Fires a page-level conversion event on the thank-you page (use as a GA4/GTM conversion trigger). */
export function ConversionPing() {
  useEffect(() => {
    track("thank_you_view", { page: "/thank-you" });
  }, []);
  return null;
}
