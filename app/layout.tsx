import type { PropsWithChildren } from "react";
import type { Metadata } from "next";
import "@schemavaults/theme/globals.css";
import ClientProviders from "./client-providers";
import AnalyticsConsentProvider from "@/providers/AnalyticsConsentProvider";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://schemavaults.com" as const;

const SITE_DESCRIPTION: string =
  "SchemaVaults vaults are graph databases built from a schema. Describe your" +
  " data once, and every record your apps, workflows and AI agents write lands" +
  " in exactly that shape.";

/**
 * A link to the landing page gets pasted into Slack, X and Discord far more
 * often than it gets typed, so the page needs a title, description and
 * preview image of its own rather than a bare URL card.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SchemaVaults — type-safe data for AI agents, workflows & apps",
    template: "%s | SchemaVaults",
  },
  description: SITE_DESCRIPTION,
  applicationName: "SchemaVaults",
  keywords: [
    "schema",
    "graph database",
    "type-safe data",
    "AI agents",
    "Model Context Protocol",
    "MCP",
    "TypeScript SDK",
    "data validation",
    "workflows",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "SchemaVaults",
    title: "SchemaVaults — type-safe data for AI agents, workflows & apps",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/media/marketing-landing-page/feature-flow-images/1-schema-editor.png",
        width: 3024,
        height: 1646,
        alt: "The SchemaVaults visual schema editor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SchemaVaults — type-safe data for AI agents, workflows & apps",
    description: SITE_DESCRIPTION,
    images: [
      "/media/marketing-landing-page/feature-flow-images/1-schema-editor.png",
    ],
  },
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
