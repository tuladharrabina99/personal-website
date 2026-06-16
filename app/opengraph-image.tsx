import { ImageResponse } from "next/og";
import { site } from "@/lib/site-data";

export const alt = site.seoTitle;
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
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #eff6ff 0%, #ffffff 42%, #dbeafe 100%)",
          color: "#0f172a",
          padding: 64,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            border: "1px solid rgba(37, 99, 235, 0.16)",
            borderRadius: 48,
            background: "rgba(255,255,255,0.78)",
            boxShadow: "0 30px 90px rgba(15, 23, 42, 0.12)",
            padding: 48,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#1d4ed8",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 20,
                    background: "#2563eb",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  RA
                </div>
                {site.brand}
              </div>
              <div
                style={{
                  fontSize: 18,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: "#64748b",
                }}
              >
                Meta Ads Expert
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 260,
                height: 56,
                borderRadius: 999,
                background: "#2563eb",
                color: "#fff",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              Book Free Strategy Call
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                fontSize: 62,
                lineHeight: 1.02,
                fontWeight: 800,
                maxWidth: 950,
                letterSpacing: -2,
              }}
            >
              Get More Customers Consistently Without Guessing What Marketing Actually Works
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.45, color: "#334155", maxWidth: 950 }}>
              Strategic Meta Ads and customer acquisition systems for businesses that want more
              leads, inquiries, and sales.
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
