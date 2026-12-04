import { ImageResponse } from "next/og";

export const alt = "Wahyu Suseno — Junior DevOps Engineer & SRE Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 72px",
          backgroundColor: "#090d16",
          color: "#f1f5f9",
          border: "1px solid #243044",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "20px",
            color: "#38bdf8",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#34d399",
            }}
          />
          <span>DEVOPS // SRE // CLOUD INFRASTRUCTURE // IT SUPPORT</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.1 }}>
            Wahyu Suseno
          </div>
          <div style={{ fontSize: "28px", color: "#94a3b8", lineHeight: 1.4 }}>
            Junior DevOps Engineer, Site Reliability Engineer (SRE), and IT
            Operations specialist based in Jakarta, Indonesia.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #243044",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#94a3b8",
          }}
        >
          <span>AWS · Terraform · Packer · Docker · Jenkins · Linux</span>
          <span style={{ color: "#34d399" }}>ID: WS-2026</span>
        </div>
      </div>
    ),
    size
  );
}
