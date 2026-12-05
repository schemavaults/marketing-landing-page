import "@schemavaults/theme/globals.css";

import { Inter } from "next/font/google";
import type { Metadata } from "next";
import GlobalNotFoundView from "@/components/GlobalNotFoundView";
import type { ReactElement } from "react";

const inter = Inter({ subsets: ["latin"] });

// global-not-found renders its own <html>, so it does not inherit the root
// layout's metadata — metadataBase has to be repeated here or Next falls back
// to http://localhost:3000 when resolving absolute URLs.
export const metadata: Metadata = {
  metadataBase: new URL("https://schemavaults.com"),
  title: "404 - Page Not Found | SchemaVaults",
  description: "The page you are looking for does not exist.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlobalNotFound(): ReactElement {
  return (
    <html
      lang="en"
      className="w-full h-auto min-h-screen scroll-smooth"
      suppressHydrationWarning
    >
      <body
        className={`${inter.className} w-full flex flex-col grow min-h-screen h-full scroll-smooth`}
      >
        <GlobalNotFoundView />
      </body>
    </html>
  );
}
