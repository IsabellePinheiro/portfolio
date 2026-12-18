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
          background: "#f6f3ee",
          color: "#1d1a17",
          padding: "72px 80px",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#8f3b17" }}>
          {site.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ marginTop: 24, fontSize: 36, color: "#5c554d", maxWidth: 950 }}>
            Web products that load fast, rank well and never lose a lead.
          </div>
        </div>
        <div style={{ display: "flex", height: 10, width: 160, background: "#b4532a" }} />
      </div>
    ),
    size,
  );
}
