import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Lucas Cummings, software engineer in Calgary, building Strobe fire alarm inspection software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BACKGROUND = "#F7F5F0";
const FOREGROUND = "#0A0A0A";
const MUTED = "#5C5852";
const RULE = "rgba(10,10,10,0.12)";

async function asset(...parts: string[]) {
  return readFile(path.join(process.cwd(), ...parts));
}

/** Shared layout so the 1200x630 route and the 2x export stay identical. */
export function ogElement(scale: number, shotDataUri: string) {
  const px = (n: number) => Math.round(n * scale);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: px(40),
        padding: `${px(64)}px ${px(64)}px`,
        background: BACKGROUND,
        fontFamily: "IBM Plex Sans",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: px(592) }}>
        <div
          style={{
            fontSize: px(72),
            fontWeight: 600,
            color: FOREGROUND,
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
            whiteSpace: "nowrap",
          }}
        >
          Lucas Cummings
        </div>
        <div style={{ fontSize: px(32), color: MUTED, marginTop: px(22), lineHeight: 1.35 }}>
          Software engineer in Calgary
        </div>
        <div style={{ fontSize: px(28), color: MUTED, marginTop: px(14), lineHeight: 1.4 }}>
          Building Strobe, fire alarm inspection software
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, justifyContent: "flex-end" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shotDataUri}
          alt=""
          width={px(440)}
          height={px(233)}
          style={{
            border: `${Math.max(1, Math.round(scale))}px solid ${RULE}`,
            borderRadius: px(8),
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
}

export async function ogFonts() {
  const [regular, semibold] = await Promise.all([
    asset("src/assets/fonts/IBMPlexSans-Regular.ttf"),
    asset("src/assets/fonts/IBMPlexSans-SemiBold.ttf"),
  ]);
  return [
    { name: "IBM Plex Sans", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "IBM Plex Sans", data: semibold, weight: 600 as const, style: "normal" as const },
  ];
}

export async function ogShot() {
  const png = await asset("public/og/deadlines.png");
  return `data:image/png;base64,${png.toString("base64")}`;
}

export default async function Image() {
  const [fonts, shot] = await Promise.all([ogFonts(), ogShot()]);
  return new ImageResponse(ogElement(1, shot), { ...size, fonts });
}
