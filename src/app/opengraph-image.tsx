import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "Salman Nizam — Co-Founder & Director at CoderLala Technologies | Full-Stack Developer & Software Architect";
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
          backgroundColor: "#0B0D11",
          color: "#F3F1EC",
          padding: "64px 72px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            border: "1px solid rgba(200, 135, 70, 0.25)",
            borderRadius: 12,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 8,
                border: "1px solid rgba(200, 135, 70, 0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 700,
                color: "#C88746",
              }}
            >
              SN
            </div>
            <span
              style={{
                fontSize: 18,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#9AA3B2",
              }}
            >
              salmannizam.in
            </span>
          </div>
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#4E9A9C",
            }}
          >
            Gurugram, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#F3F1EC",
            }}
          >
            Salman Nizam
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#C88746",
            }}
          >
            Co-Founder &amp; Director at CoderLala Technologies | Full-Stack Developer &amp; Software Architect
          </div>
          <div
            style={{
              fontSize: 21,
              lineHeight: 1.5,
              color: "#9AA3B2",
            }}
          >
            Building Digital Products · Scalable Backend Systems · Cloud &amp; DevOps Engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #202735",
            paddingTop: 22,
            fontSize: 16,
            color: "#9AA3B2",
          }}
        >
          <span>Next.js · NestJS · TypeScript · MongoDB · AWS · Docker · Kubernetes</span>
          <span style={{ color: "#F3F1EC" }}>CoderLala Technologies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
