import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { MobileStickyCta } from "@/components/mobile-sticky-cta";
import { Preloader } from "@/components/preloader";
import { SiteHeader } from "@/components/site-header";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://copamenswear.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Copa's Men Wear | Men's Formal Wear & Tailoring · Providence, RI",
    template: "%s · Copa's Men Wear",
  },
  description:
    "Men's formal wear, tailoring, and alterations in Providence — private fittings for suits, tuxedos, wedding, and prom. By appointment.",
  keywords: [
    "menswear Providence",
    "tailored suits Rhode Island",
    "custom tailoring Providence",
    "wedding suits Providence",
    "prom tuxedo Providence",
    "mens alterations Providence",
    "luxury menswear",
    "tailoring Providence",
    "Copa's Men Wear",
  ],
  authors: [{ name: "Copa's Men Wear" }],
  creator: "Copa's Men Wear",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Copa's Men Wear",
    title: "Copa's Men Wear | Men's Formal Wear & Tailoring · Providence",
    description:
      "Private fittings for suits, tuxedos, wedding, and prom. Tailoring and alterations by appointment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Copa's Men Wear | Men's Formal Wear & Tailoring",
    description:
      "Cut for the room you’re entering. Tailored for who you already are.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-warm-white">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-warm-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink opacity-0 transition-all focus:translate-y-0 focus:opacity-100"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <MobileStickyCta />
        <Preloader />
      </body>
    </html>
  );
}
