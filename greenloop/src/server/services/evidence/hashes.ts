import { createHash } from "node:crypto";
import sharp from "sharp";

export function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

export function hammingHex(left: string, right: string): number {
  const a = left.padStart(16, "0").slice(0, 16);
  const b = right.padStart(16, "0").slice(0, 16);
  let distance = 0;
  for (let i = 0; i < 16; i += 1) {
    let bits = parseInt(a[i] ?? "0", 16) ^ parseInt(b[i] ?? "0", 16);
    while (bits) {
      distance += bits & 1;
      bits >>= 1;
    }
  }
  return distance;
}

export async function dHash(bytes: Buffer): Promise<string> {
  const { data, info } = await sharp(bytes)
    .greyscale()
    .resize(9, 8, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let row = 0; row < info.height; row += 1) {
    for (let column = 0; column < info.width - 1; column += 1) {
      const left = data[row * info.width + column];
      const right = data[row * info.width + column + 1];
      bits += left > right ? "1" : "0";
    }
  }
  let hex = "";
  for (let i = 0; i < bits.length; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
  return hex;
}

export async function blockhash(bytes: Buffer): Promise<string> {
  const { data } = await sharp(bytes).greyscale().resize(8, 8, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
  const pixels = Array.from(data);
  const average = pixels.reduce((sum, value) => sum + value, 0) / pixels.length;
  let bits = "";
  for (const pixel of pixels) bits += pixel >= average ? "1" : "0";
  let hex = "";
  for (let i = 0; i < 64; i += 4) hex += parseInt(bits.slice(i, i + 4), 2).toString(16);
  return hex;
}
