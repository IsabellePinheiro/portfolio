import { ImageResponse } from "next/og";
import { cases, getCase } from "@/content/cases";
import { site } from "@/content/site";

export const alt = "Case study by Isabelle Pinheiro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

/** A share card per case study, so each page previews with its own title. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCase(slug);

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
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#810b38" }}>
          {`Case study · ${item?.year ?? ""}`}
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 1040 }}>
          {item?.title ?? site.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30, color: "#6e4b45" }}>
          <span>{site.name}</span>
          <div style={{ display: "flex", height: 10, width: 160, background: "#810b38" }} />
        </div>
      </div>
    ),
    size,
  );
}
