import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export async function putObject(key: string, bytes: Buffer): Promise<void> {
  if ((process.env.STORAGE_DRIVER ?? "local") === "s3") {
    requireS3();
    throw new Error("STORAGE_DRIVER=s3 is not used by this slice. Set STORAGE_DRIVER=local.");
  }
  const file = resolveLocal(key);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, bytes);
}

export async function getObject(key: string): Promise<Buffer> {
  return readFile(resolveLocal(key));
}

function resolveLocal(key: string): string {
  const root = path.resolve(process.env.LOCAL_STORAGE_DIR || ".data/uploads");
  const file = path.resolve(root, key);
  if (!file.startsWith(root)) throw new Error("Storage key escaped the upload directory.");
  return file;
}

function requireS3(): void {
  const missing = ["S3_ENDPOINT", "S3_REGION", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"].filter(
    (name) => !process.env[name],
  );
  if (missing.length) throw new Error(`${missing.join(", ")} is required when STORAGE_DRIVER=s3`);
}
