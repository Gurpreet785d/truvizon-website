import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { organizationLd } from "@/lib/seo";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Reveals } from "@/components/providers/Reveals";
import { Analytics, GtmNoScript } from "@/components/providers/Analytics";
import { ClickTracking } from "@/components/providers/ClickTracking";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { JsonLd } from "@/components/ui/JsonLd";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-manrope", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Truvizon — Creative & Digital Growth Agency in Tricity, India", template: "%s | Truvizon" },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: site.name, type: "website", locale: "en_IN", url: site.url, title: "Truvizon — Creative Minds. Meaningful Growth.", description: site.description },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#50118A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <GtmNoScript />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <CustomCursor />
        <SmoothScroll />
        <Reveals />
        <ClickTracking />
        <Analytics />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
