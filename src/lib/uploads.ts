import "server-only";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_DIR } from "./db";

const MAX_BYTES = 8 * 1024 * 1024;

function sniff(buf: Buffer): string | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return ".jpg";
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return ".png";
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return ".webp";
  if (buf.subarray(0, 3).toString("ascii") === "GIF") return ".gif";
  if (buf.subarray(4, 12).toString("ascii").startsWith("ftypavi")) return ".avif";
  return null;
}

/** Saves an uploaded image and returns its public URL. Throws with a friendly message on bad input. */
export async function saveImage(file: File): Promise<string> {
  if (file.size > MAX_BYTES) throw new Error(`“${file.name}” is larger than 8 MB.`);
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) throw new Error(`“${file.name}” isn’t a JPG, PNG, WEBP, AVIF or GIF image.`);
  const name = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  return `/uploads/${name}`;
}

export async function deleteImageFile(url: string) {
  if (!url.startsWith("/uploads/")) return;
  const file = path.resolve(UPLOAD_DIR, url.slice("/uploads/".length));
  if (!file.startsWith(UPLOAD_DIR + path.sep)) return;
  await fs.rm(file, { force: true });
}
