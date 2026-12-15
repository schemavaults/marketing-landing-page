import type { PropsWithChildren } from "react";
import type { Metadata } from "next";
import "@schemavaults/theme/globals.css";
import ClientProviders from "./client-providers";
import AnalyticsConsentProvider from "@/providers/AnalyticsConsentProvider";

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SchemaVaults",
  description: "Schema-validated secure cloud data storage",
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
