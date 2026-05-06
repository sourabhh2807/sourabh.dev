/* Dynamic Open Graph image — DESIGN_SPEC.md §1 + §2 colors and type.
   Generated at build time. Black background, massive name, tagline,
   purple accent line. Same image is used for the Twitter card.

   Note on Satori (the engine behind next/og): every node in the tree
   needs an explicit `display: flex` and child text must live in a node
   that itself has flex set. Don't use spans for plain text inside flex
   rows — wrap them in divs with display: flex. */

import { ImageResponse } from "next/og";

export const alt = "Sourabh Singh — DevOps & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#EDEDED",
        }}
      >
        {/* Top: brand mono mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            color: "#888888",
            letterSpacing: "0.02em",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 999,
              background: "#10B981",
            }}
          />
          <div style={{ display: "flex" }}>sourabh.dev</div>
        </div>

        {/* Middle: name + tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: "#EDEDED",
            }}
          >
            Sourabh Singh
          </div>

          {/* Purple accent line */}
          <div
            style={{
              display: "flex",
              width: 96,
              height: 4,
              background: "#A855F7",
              borderRadius: 2,
            }}
          />

          {/* Satori's `gap` doesn't always apply across flex-wrap rows the
              way browsers do, so we use explicit `marginRight` per segment
              instead. The trailing space inside each segment is the safety
              net for word boundaries. */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 38,
              fontWeight: 400,
              lineHeight: 1.3,
              color: "#EDEDED",
              maxWidth: 980,
            }}
          >
            <div style={{ display: "flex", marginRight: 14 }}>I run</div>
            <div
              style={{
                display: "flex",
                color: "#C084FC",
                fontWeight: 600,
                marginRight: 14,
              }}
            >
              production infrastructure
            </div>
            <div style={{ display: "flex", marginRight: 14 }}>and ship</div>
            <div
              style={{
                display: "flex",
                color: "#C084FC",
                fontWeight: 600,
                marginRight: 14,
              }}
            >
              AI agents
            </div>
            <div style={{ display: "flex" }}>on top of it.</div>
          </div>
        </div>

        {/* Bottom: role + location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#888888",
            letterSpacing: "0.06em",
          }}
        >
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ display: "flex" }}>DEVOPS</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>MLOPS</div>
            <div style={{ display: "flex" }}>·</div>
            <div style={{ display: "flex" }}>AI ENGINEER</div>
          </div>
          <div style={{ display: "flex" }}>
            Delhi NCR · Available June 2026
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
