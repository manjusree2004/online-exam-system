import { randomBytes } from "node:crypto";
import { prisma } from "@/server/db";

const KEY = "auth_secret";

export async function ensureAuthSecret(): Promise<string> {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  const existing = await prisma.systemSetting.findUnique({ where: { key: KEY } });
  if (typeof existing?.value === "string" && existing.value.length >= 16) {
    process.env.AUTH_SECRET = existing.value;
    return existing.value;
  }
  const secret = randomBytes(32).toString("hex");
  await prisma.systemSetting.upsert({
    where: { key: KEY },
    update: { value: secret },
    create: { key: KEY, value: secret },
  });
  process.env.AUTH_SECRET = secret;
  return secret;
}
