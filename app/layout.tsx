import type { PropsWithChildren } from "react";
import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "@schemavaults/theme/globals.css";
import ClientProviders from "./client-providers";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://schemavaults.com";

const siteTitle = "SchemaVaults — Type-safe data for AI agents, workflows & apps";
const siteDescription =
  "Define your data types once as schemas, then re-use and compose them to" +
  " validate and store data across your workflows, websites, mobile apps and" +
  " content management systems. Self-host or run on our cloud.";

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
    "type-safe data",
    "graph database",
    "AI agents",
    "Model Context Protocol",
    "MCP",
    "data validation",
    "TypeScript SDK",
    "headless CMS",
    "data pipelines",
  ],
  alternates: {
    canonical: "/",
  },
  // Without these, every link to the site shared in Slack, Discord, iMessage,
  // LinkedIn or X renders as a bare URL with no title, description or image.
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "SchemaVaults",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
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
        <ClientProviders>{children}</ClientProviders>
      </body>
      {googleMeasurementId && <GoogleAnalytics gaId={googleMeasurementId} />}
    </html>
  );
}
