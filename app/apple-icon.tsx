import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#C98B7A" }}>
        <svg width="120" height="120" viewBox="0 0 40 40">
          <path d="M7 5C9.5 15 14 26 20 35C17.2 25.5 12.8 14.5 10.6 4.4Z" fill="#1E1A1D" />
          <path d="M33 5C30.5 15 26 26 20 35C22.8 25.5 27.2 14.5 29.4 4.4Z" fill="#1E1A1D" />
          <path d="M20 12.5C23.2 16.5 23.2 21.5 20 26C16.8 21.5 16.8 16.5 20 12.5Z" fill="none" stroke="#F7F2EC" strokeWidth="1.6" />
          <circle cx="20" cy="31" r="1.4" fill="#F7F2EC" />
        </svg>
      </div>
    ),
    size,
  );
}
