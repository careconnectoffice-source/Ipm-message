// Build-time only (imported from the server component app/page.tsx).
import fs from "node:fs";
import path from "node:path";

export interface HeroImage { src: string; width: number; height: number }

/** Read pixel size from a PNG or WebP header, so <img> gets exact width/height (no layout shift). */
function readSize(buf: Buffer): { width: number; height: number } | null {
  // PNG: 8-byte signature, then IHDR with width/height as big-endian uint32.
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // WebP: "RIFF" .... "WEBP" then a VP8 / VP8L / VP8X chunk.
  if (buf.length > 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
  }
  return null;
}

/**
 * The hero building: prefers public/hero-building.webp, falls back to .png.
 * Returns null when neither exists, and the hero simply renders without it.
 */
export function getHeroImage(): HeroImage | null {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  for (const file of ["hero-building.webp", "hero-building.png"]) {
    const abs = path.join(process.cwd(), "public", file);
    if (!fs.existsSync(abs)) continue;
    const size = readSize(fs.readFileSync(abs)) ?? { width: 1600, height: 1000 };
    return { src: `${basePath}/${file}`, ...size };
  }
  return null;
}
