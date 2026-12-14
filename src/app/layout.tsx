import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteShell } from "@/components/layout/SiteShell";
import { PLAUSIBLE_DOMAIN } from "@/constants/config";
import { rootMetadata } from "@/lib/seo";
import { Providers } from "./providers";
import Script from "next/script";
import "../styles/main.scss";
import "lenis/dist/lenis.css";

// Fonts are self-hosted from ./fonts (variable latin woff2, OFL, via
// Fontsource) so the build never has to fetch from Google Fonts. A failed
// fetch there broke a production deploy on 2026-12-11.
const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", style: "normal" },
    { path: "./fonts/dm-sans-latin-wght-italic.woff2", weight: "100 1000", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
  fallback: ["system-ui", "Helvetica Neue", "Arial", "sans-serif"],
});

// JetBrains Mono powers every eyebrow, micro-caps label, vertical tag,
// and dl key across the design system (per Figma source of truth).
const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={`${dmSans.variable} ${jetBrainsMono.variable}`} data-theme="paper">
      {/* suppressHydrationWarning: Grammarly + other extensions inject
          data-* attributes on <body> after SSR. Per Next.js docs, the
          recommended fix is to suppress hydration warnings on the
          single element they touch (body), not site-wide. */}
      <body suppressHydrationWarning>
        {process.env.NODE_ENV === "production" ? (
          <Script defer data-domain={PLAUSIBLE_DOMAIN} src="https://plausible.io/js/script.js" />
        ) : null}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
