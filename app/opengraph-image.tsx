import { ImageResponse } from "next/og";

/**
 * Social share card, generated at build time so no binary asset has to be
 * checked in or kept in sync with the copy on the page.
 */
export const alt =
  "SchemaVaults — type-safe data for AI agents, workflows and apps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage(): ImageResponse {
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
          background: "linear-gradient(135deg, #0b1020 0%, #1b1438 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: "-0.01em",
            marginBottom: 32,
          }}
        >
          <span style={{ color: "#ffffff" }}>Schema</span>
          <span style={{ color: "#8b7cf6" }}>Vaults</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: 940,
          }}
        >
          Type-safe data for AI agents, workflows, and apps
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            lineHeight: 1.4,
            marginTop: 32,
            color: "#b9bdd1",
            maxWidth: 900,
          }}
        >
          Define your data types once as schemas. Validate, store and re-use
          them everywhere.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            marginTop: 48,
            color: "#8b7cf6",
          }}
        >
          schemavaults.com
        </div>
      </div>
    ),
    size,
  );
}
