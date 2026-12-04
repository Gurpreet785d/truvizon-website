export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "Truvizon — Creative Minds. Meaningful Growth.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#fff", background: "linear-gradient(180deg,#50118A 0%,#6D0FA4 45%,#7C28C5 70%,#B56BE7 100%)" }}>
        <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>Truvizon</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>Creative Minds.</div>
          <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>Meaningful Growth.</div>
          <div style={{ marginTop: 28, fontSize: 28, opacity: 0.85 }}>Creative &amp; digital growth agency · Tricity, India</div>
        </div>
      </div>
    ),
    size,
  );
}
