import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07080b",
          color: "#eef2f7",
          padding: "64px",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#4ea2ff",
          }}
        >
          Software Engineer — Backend & Cloud
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600 }}>Ayush Kumar</div>
          <div style={{ marginTop: 16, fontSize: 28, color: "#8b93a7", maxWidth: 820 }}>
            Backend systems, cloud infrastructure, APIs and databases. Ex-intern at Prosperr.io. 600+ LeetCode.
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 20, color: "#8b93a7" }}>
          <span>Prosperr.io</span>
          <span>AWS</span>
          <span>Node.js</span>
          <span>MNNIT Allahabad</span>
        </div>
      </div>
    ),
    size,
  );
}
