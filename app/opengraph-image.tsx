import { ImageResponse } from "next/og";

export const alt: string =
  "SchemaVaults — one schema for every app, agent and workflow";
export const size = { width: 1200, height: 630 };
export const contentType: string = "image/png";

/**
 * Social preview card. Rendered at build time so links to schemavaults.com
 * posted in Slack, Discord, X or LinkedIn show something other than a bare
 * URL.
 */
export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0b1020 0%, #141a33 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            letterSpacing: "-0.02em",
            color: "#93a4ff",
            marginBottom: 28,
          }}
        >
          SchemaVaults
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: 940,
          }}
        >
          One schema. Every app, agent and workflow.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            lineHeight: 1.4,
            color: "#aab3cc",
            marginTop: 32,
            maxWidth: 900,
          }}
        >
          Define your data types once. Store, validate and re-use them
          everywhere — with end-to-end type safety.
        </div>
      </div>
    ),
    size,
  );
}
