import type { PropsWithChildren } from "react";
import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "@schemavaults/theme/globals.css";
import ClientProviders from "./client-providers";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://schemavaults.com";

const siteDescription: string =
  "Define your data types once as schemas, then validate and store that data across your AI agents, workflows, apps, and content management systems. Cloud, in-memory, or self-hosted.";

const ogImagePath: string = "/media/marketing-landing-page/og-card.png";

/**
 * Link previews are the first impression for every visitor who arrives from a
 * shared link (Slack, X, LinkedIn, iMessage). Without OpenGraph tags those
 * links render as a bare URL, which costs clicks before anyone reaches the
 * page at all.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SchemaVaults — Type-safe data for AI agents, workflows, and apps",
    template: "%s | SchemaVaults",
  },
  description: siteDescription,
  applicationName: "SchemaVaults",
  keywords: [
    "schema validation",
    "graph database",
    "type-safe storage",
    "AI agent memory",
    "Model Context Protocol",
    "MCP server",
    "data vault",
    "headless CMS",
    "TypeScript SDK",
    "self-hosted database",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "SchemaVaults",
    url: siteUrl,
    title: "Define your data once. Trust it everywhere.",
    description: siteDescription,
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: "SchemaVaults — type-safe data storage for AI agents, workflows, and apps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Define your data once. Trust it everywhere.",
    description: siteDescription,
    images: [ogImagePath],
  },
  robots: {
    index: true,
    follow: true,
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
        <ClientProviders>{children}</ClientProviders>
      </body>
      {googleMeasurementId && <GoogleAnalytics gaId={googleMeasurementId} />}
    </html>
  );
}
