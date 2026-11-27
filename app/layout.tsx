import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieCard } from "@/components/layout/CookieCard";
import { RouteProgress } from "@/components/layout/RouteProgress";
import { JsonLd } from "@/components/layout/JsonLd";
import { organizationJsonLd, branchesJsonLd } from "@/lib/seo";

/**
 * Fonts are self-hosted from npm (@fontsource-variable) through next/font/local, so builds never depend
 * on reaching Google Fonts. Fraunces uses the "opsz" variable file (weight + optical size axes).
 */
const fraunces = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Cormorant Garamond", "Georgia", "serif"],
});
const manrope = localFont({
  src: [{ path: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.fullName} · Colombo, Nugegoda & Kandy`,
    template: `%s · ${siteConfig.fullName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.fullName,
  keywords: ["hair salon Colombo", "balayage Sri Lanka", "bridal dressing Kandy", "salon Nugegoda", "gel nails Colombo", "keratin treatment Sri Lanka"],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.fullName,
    url: siteConfig.url,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F2EC" },
    { media: "(prefers-color-scheme: dark)", color: "#141113" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-LK" suppressHydrationWarning className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="min-h-dvh bg-bg text-fg antialiased">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
          >
            Skip to content
          </a>
          <RouteProgress />
          <Header />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
          <CookieCard />
        </Providers>
        <JsonLd data={[organizationJsonLd(), ...branchesJsonLd()]} />
      </body>
    </html>
  );
}
