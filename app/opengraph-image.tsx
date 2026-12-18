import { ImageResponse } from "next/og";

export const dynamic = "force-static";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.roleLong}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const [a, b, c] = site.hero.lines.map((l) => l.text);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 78% 30%, #0b3b31 0%, #101010 46%, #0b0b0b 100%)",
          color: "#F4F4F5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 700 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 999,
              background: "#00FCC4",
              color: "#0F0F0F",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            H
          </div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 700, lineHeight: 1 }}>
          <span>{a}</span>
          <span style={{ color: "#00FCC4" }}>{b}</span>
          <span>{c}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#A1A1AA" }}>
          <span>{site.roleLong}</span>
          <span>{site.location}</span>
        </div>
      </div>
    ),
    size,
  );
}
