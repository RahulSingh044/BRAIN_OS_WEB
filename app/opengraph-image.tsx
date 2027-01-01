import { ImageResponse } from "next/og";

export const alt = "Brain OS — your personal knowledge, connected";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 82px",
          color: "#f5f5f0",
          background: "linear-gradient(135deg, #10110d 0%, #191c12 58%, #252b17 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#e6ff6a", fontSize: 23, fontWeight: 700, letterSpacing: 2 }}>
          <div style={{ display: "flex", width: 42, height: 42, borderRadius: 12, background: "#e6ff6a", color: "#11120d", alignItems: "center", justifyContent: "center", fontSize: 28 }}>B</div>
          BRAIN OS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 70, fontWeight: 700, letterSpacing: -3, lineHeight: 1.08 }}>Your personal knowledge,<br />connected.</div>
          <div style={{ color: "#b9bbae", fontSize: 27 }}>A private, searchable memory for your digital work.</div>
        </div>
        <div style={{ color: "#a2b84e", fontSize: 18, letterSpacing: 3 }}>FILES · BROWSER · TERMINAL · IDEAS</div>
      </div>
    ),
    size,
  );
}
