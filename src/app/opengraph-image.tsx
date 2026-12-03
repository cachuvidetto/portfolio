import { ImageResponse } from "next/og";

export const alt = "Alaa Zayood — Full Stack Developer & Odoo ERP Specialist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["Odoo ERP", "Node.js", "React", "Next.js", "Flutter"];

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#060b0f",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, #0f3d38 0%, #060b0f 55%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#14b8a6",
              color: "#04211d",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            AZ
          </div>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 4,
              color: "#5eead4",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.1 }}>
            Alaa Zayood
          </div>
          <div style={{ fontSize: 36, color: "#e2e8f0", lineHeight: 1.3 }}>
            Full Stack Developer · Odoo ERP Specialist
          </div>
          <div style={{ fontSize: 26, color: "#94a3b8" }}>
            ERP architecture, APIs and production-grade web &amp; mobile apps
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid #1e4d47",
                background: "#0b1a1c",
                color: "#a7f3d0",
                fontSize: 22,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
