import { ImageResponse } from "next/og";

/**
 * The card that renders when the landing page is pasted into Slack, X,
 * LinkedIn or iMessage. Drawn here rather than shipped as a PNG so the copy
 * stays in sync with the hero.
 */
export const runtime = "nodejs";
export const alt = "SchemaVaults — Define the shape. The vault follows.";
export const size = { width: 1200, height: 630 } as const;
export const contentType = "image/png";

export default function OpenGraphImage(): Promise<ImageResponse> {
  return Promise.resolve(
    new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            backgroundColor: "#020817",
            backgroundImage:
              "radial-gradient(circle at 25% 15%, #1e3a8a 0%, transparent 45%)",
            padding: "80px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#60a5fa",
            }}
          >
            SchemaVaults
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "28px",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#f8fafc",
            }}
          >
            <span>Define the shape.</span>
            <span style={{ color: "#60a5fa" }}>The vault follows.</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "32px",
              maxWidth: "900px",
              fontSize: 30,
              lineHeight: 1.4,
              color: "#94a3b8",
            }}
          >
            Every vault is a graph database built from a schema — so every
            record your apps, workflows and AI agents write lands in exactly
            that shape.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "44px",
              fontSize: 24,
              color: "#cbd5e1",
            }}
          >
            schemavaults.com
          </div>
        </div>
      ),
      size,
    ),
  );
}
