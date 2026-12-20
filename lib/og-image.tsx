import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const OG_SIZE = { width: 1200, height: 630 };

interface OgCardOptions {
  badgeText: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  footerLeft: string;
  footerRight: string;
}

async function getWhiteSignatureDataUri(): Promise<string | null> {
  try {
    const file = await readFile(
      path.join(process.cwd(), "public", "signature-white.png")
    );
    return `data:image/png;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderOgCard({
  badgeText,
  title,
  subtitle,
  description,
  tags,
  footerLeft,
  footerRight,
}: OgCardOptions): Promise<ImageResponse> {
  const signatureSrc = await getWhiteSignatureDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "56px 64px",
          borderBottom: "8px solid #e4e4e7",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top bar: status badge + signature */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid #27272a",
              backgroundColor: "#18181b",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: "20px",
              color: "#e4e4e7",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span>{badgeText}</span>
          </div>

          {signatureSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={signatureSrc}
              alt={siteConfig.authorName}
              width={160}
              height={40}
              style={{ objectFit: "contain", opacity: 0.9 }}
            />
          ) : (
            <span style={{ fontSize: "22px", color: "#a1a1aa" }}>
              {siteConfig.websiteLabel}
            </span>
          )}
        </div>

        {/* Center content: title, subtitle, description, tags */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <div
              style={{
                fontSize: "64px",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                color: "#fafafa",
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  fontSize: "24px",
                  color: "#a1a1aa",
                  letterSpacing: "0.01em",
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>

          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#d4d4d8",
              maxWidth: "980px",
            }}
          >
            {description}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginTop: "6px",
            }}
          >
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  border: "1px solid #27272a",
                  backgroundColor: "#111114",
                  borderRadius: "6px",
                  padding: "6px 14px",
                  fontSize: "18px",
                  color: "#d4d4d8",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Footer metadata */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: "#fafafa", fontWeight: 600 }}>
            {footerRight}
          </span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
