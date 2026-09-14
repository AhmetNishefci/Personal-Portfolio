import { ImageResponse } from "next/og";
export const alt =
  "Ahmet Nishefci — Full-Stack & AI Engineer. Production software and AI-powered systems, end-to-end.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#111311",
        color: "#eeefe9",
        padding: "65px 75px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
        }}
      >
        <span>Ahmet Nishefci</span>
        <span style={{ color: "#bcce9c" }}>Full-Stack & AI Engineer</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 74,
          letterSpacing: "-3px",
          lineHeight: 1.1,
        }}
      >
        <span>Production software.</span>
        <span style={{ color: "#bcce9c" }}>AI-powered systems.</span>
        <span>End-to-end.</span>
      </div>
      <div
        style={{
          borderTop: "1px solid #3a3e36",
          paddingTop: 24,
          display: "flex",
          fontSize: 20,
          color: "#a7ada0",
        }}
      >
        ahmet-nishefci.vercel.app
      </div>
    </div>,
    size,
  );
}
