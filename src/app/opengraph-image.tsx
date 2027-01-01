import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#121215", color: "#c4f56a", fontSize: 88 }}>Wajid Rao<div style={{ color: "#a78bfa", fontSize: 40 }}>Software Engineer, Full-Stack and AI</div></div>, size);
}
