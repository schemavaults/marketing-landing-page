import type { PropsWithChildren } from "react";
import type { Metadata, Viewport } from "next";
import "@schemavaults/theme/globals.css";
import ClientProviders from "./client-providers";
import AnalyticsConsentProvider from "@/providers/AnalyticsConsentProvider";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://schemavaults.com" as const;
const SITE_NAME = "SchemaVaults" as const;
const SITE_TAGLINE = "Define the shape. The vault follows." as const;
const SITE_DESCRIPTION =
  "SchemaVaults vaults are graph databases built from a schema. Describe your data once, and every record your apps, workflows and AI agents write lands in exactly that shape." as const;

/**
 * Shared link previews matter for a landing page: most first visits arrive
 * from a link pasted into Slack, X or LinkedIn, and a preview card with a
 * title, a description and an image converts far better than a bare URL.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "schema validation",
    "graph database",
    "type-safe data",
    "AI agent memory",
    "Model Context Protocol",
    "MCP",
    "data workflows",
    "TypeScript SDK",
    "schema registry",
    "self-hosted database",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020817" },
  ],
};

const googleMeasurementId: string | undefined =
  process.env.NEXT_PUBLIC_GOOGLE_MEASUREMENT_ID?.trim() || undefined;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang="en"
      className="w-full h-auto min-h-screen scroll-smooth"
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} w-full flex flex-col grow min-h-screen h-full scroll-smooth`}
      >
        <ClientProviders>
          {/* Google Analytics loads only after the visitor allows it in the consent banner. */}
          <AnalyticsConsentProvider measurementId={googleMeasurementId}>
            {children}
          </AnalyticsConsentProvider>
        </ClientProviders>
      </body>
    </html>
  );
}
