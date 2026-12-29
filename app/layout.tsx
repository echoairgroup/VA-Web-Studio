import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteChrome } from "@/components/site-chrome";
import "./globals.css";
import "./readability.css";

export const metadata: Metadata = {
  title: { default: "VA Web Studio — Websites for virtual airlines", template: "%s | VA Web Studio" },
  description: "Custom websites and complete digital platforms for virtual airlines. Independent web development shaped around your airline.",
  applicationName: "VA Web Studio",
  openGraph: {
    type: "website",
    siteName: "VA Web Studio",
    title: "VA Web Studio — Websites for virtual airlines",
    description: "Custom websites and complete digital platforms for virtual airlines.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VA Web Studio — Websites for virtual airlines",
    description: "Custom websites and complete digital platforms for virtual airlines.",
  },
};

export const viewport: Viewport = { themeColor: "#111c2b", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteChrome header={<SiteHeader />} footer={<SiteFooter />}>
          <main id="main-content">{children}</main>
        </SiteChrome>
      </body>
    </html>
  );
}