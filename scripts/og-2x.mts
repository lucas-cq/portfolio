/**
 * Renders the same Open Graph layout at 2x (2400x1260) and writes
 * public/og-linkedin.png, for uploading to LinkedIn's Featured section.
 *
 * Run: node <path-to>/tsx/dist/cli.mjs scripts/og-2x.mts
 */
import { writeFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { ogElement, ogFonts, ogShot } from "../src/app/opengraph-image";

const [fonts, shot] = await Promise.all([ogFonts(), ogShot()]);
const res = new ImageResponse(ogElement(2, shot), { width: 2400, height: 1260, fonts });
const buf = Buffer.from(await res.arrayBuffer());
await writeFile("public/og-linkedin.png", buf);
console.log("[og2x] wrote public/og-linkedin.png", Math.round(buf.length / 1024), "KB");
