import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#fcfcfc", // Clean off-white background
          padding: "80px 96px",
          fontFamily: "Inter, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background glow blob */}
        <div
          style={{
            position: "absolute",
            top: "-200px",
            right: "-100px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)", // Primary blue, subtle opacity
          }}
        />

        {/* Bottom-left accent blob */}
        <div
          style={{
            position: "absolute",
            bottom: "-150px",
            left: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)",
          }}
        />

        {/* Top label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#2563eb",
            }}
          />
          <span
            style={{
              fontSize: "16px",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#2563eb",
            }}
          >
            Portfolio
          </span>
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: "88px",
            fontWeight: 800,
            color: "#171717", // Dark near-black foreground
            letterSpacing: "-3px",
            lineHeight: 1.0,
            marginBottom: "20px",
          }}
        >
          Ayan Pathak
          <span style={{ color: "#2563eb" }}>.</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "32px",
            fontWeight: 600,
            color: "#2563eb",
            letterSpacing: "0.02em",
            marginBottom: "24px",
          }}
        >
          AI / ML Engineer
        </div>

        {/* Divider */}
        <div
          style={{
            width: "64px",
            height: "3px",
            backgroundColor: "#2563eb",
            borderRadius: "9999px",
            marginBottom: "28px",
          }}
        />

        {/* Tagline */}
        <div
          style={{
            fontSize: "20px",
            color: "#525252", // Muted foreground
            fontWeight: 400,
            letterSpacing: "0.05em",
          }}
        >
          Deep Learning · NLP · Full-Stack
        </div>

        {/* Bottom-right URL watermark */}
        <div
          style={{
            position: "absolute",
            bottom: "48px",
            right: "96px",
            fontSize: "15px",
            color: "#9ca3af", // Subtle gray for watermark
            fontWeight: 500,
          }}
        >
          {(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}