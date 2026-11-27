import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt = `${siteConfig.fullName} – Sit back. Walk out new.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F7F2EC",
          padding: 72,
          fontFamily: "Georgia, serif",
          color: "#1E1A1D",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 999, border: "2px solid #C9A66B", opacity: 0.6, display: "flex" }} />
        <div style={{ position: "absolute", right: 40, top: 40, width: 280, height: 280, borderRadius: 999, background: "#EBCFC4", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <path d="M7 5C9.5 15 14 26 20 35C17.2 25.5 12.8 14.5 10.6 4.4Z" fill="#1E1A1D" />
            <path d="M33 5C30.5 15 26 26 20 35C22.8 25.5 27.2 14.5 29.4 4.4Z" fill="#1E1A1D" />
            <path d="M20 12.5C23.2 16.5 23.2 21.5 20 26C16.8 21.5 16.8 16.5 20 12.5Z" fill="none" stroke="#C98B7A" strokeWidth="1.5" />
            <circle cx="20" cy="31" r="1.4" fill="#C9A66B" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 44, letterSpacing: 8, fontWeight: 600 }}>{siteConfig.name}</span>
            <span style={{ fontSize: 16, letterSpacing: 6, fontFamily: "Arial", color: "#5E5458" }}>HAIR &amp; BEAUTY</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 22, letterSpacing: 5, fontFamily: "Arial", color: "#95503F", fontWeight: 700 }}>COLOMBO · NUGEGODA · KANDY</span>
          <span style={{ fontSize: 112, lineHeight: 1, marginTop: 18 }}>Sit back.</span>
          <span style={{ fontSize: 112, lineHeight: 1, fontStyle: "italic", color: "#95503F" }}>Walk out new.</span>
        </div>
      </div>
    ),
    size,
  );
}
