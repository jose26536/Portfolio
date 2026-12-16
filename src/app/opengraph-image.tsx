import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name} — ${profile.title}`;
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
          padding: 80,
          background: "linear-gradient(135deg, #0d0f17 0%, #1a1c3a 100%)",
          color: "#f4f4f8",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#8f8ff0",
              color: "#0d0f17",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            JB
          </div>
          <div style={{ fontSize: 28, color: "#a6a8c0" }}>{profile.location}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 44, color: "#8f8ff0", marginTop: 8 }}>{profile.title}</div>
          <div style={{ fontSize: 28, color: "#a6a8c0", marginTop: 28 }}>
            10+ years · React · Next.js · Node.js · Python · AWS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
