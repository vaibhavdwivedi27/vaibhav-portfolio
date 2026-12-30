import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

// Card: optional label + title on the left, photo on the right.
export function ogImage(title: string, label?: string) {
  const photo = `data:image/jpeg;base64,${fs.readFileSync(path.join(process.cwd(), "public/images/avatar.jpg")).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: "#ffffff", color: "#1a1a1a" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          {label ? <div style={{ fontSize: 28, color: "#2f5fd0", marginBottom: 20 }}>{label}</div> : null}
          <div style={{ fontSize: title.length > 40 ? 56 : 76, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#6b6b6b", marginTop: 28 }}>{label ? site.name : `${site.title} · Backend & GenAI`}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} width={240} height={240} alt="" style={{ borderRadius: 24, objectFit: "cover" }} />
      </div>
    ),
    ogSize,
  );
}
