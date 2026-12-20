import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared on LinkedIn, Slack and others. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f1e2d1",
          color: "#541a1a",
          padding: "72px 80px",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#810b38" }}>
          {site.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ marginTop: 24, fontSize: 36, color: "#6e4b45", maxWidth: 950 }}>
            Thoughtful, fast web products with React, Next.js and Node.js.
          </div>
        </div>
        <div style={{ display: "flex", height: 10, width: 160, background: "#810b38" }} />
      </div>
    ),
    size,
  );
}
