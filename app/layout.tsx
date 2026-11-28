import type { PropsWithChildren } from "react";
import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "@schemavaults/theme/globals.css";
import ClientProviders from "./client-providers";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

const siteUrl: string = "https://schemavaults.com";
const siteTitle: string =
  "SchemaVaults — one schema for every app, agent and workflow";
const siteDescription: string =
  "Define your data types once as schemas, then store, validate and re-use them across your AI agents, workflows, websites, mobile apps and CMS — with end-to-end type safety.";

/**
 * Shared links are a top-of-funnel surface: without Open Graph / Twitter card
 * metadata, every link to schemavaults.com posted in Slack, Discord, X or
 * LinkedIn renders as a bare URL with no title, description or image.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | SchemaVaults",
  },
  description: siteDescription,
  applicationName: "SchemaVaults",
  keywords: [
    "schema",
    "data validation",
    "graph database",
    "type safety",
    "TypeScript",
    "AI agents",
    "Model Context Protocol",
    "MCP",
    "headless CMS",
    "data workflows",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SchemaVaults",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
