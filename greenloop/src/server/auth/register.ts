import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/server/db";

export const registerSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(200),
  role: z.enum(["citizen", "partner"]),
});

export async function createAccount(input: z.infer<typeof registerSchema>) {
  const email = input.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { ok: false as const, error: "An account with that email already exists." };
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await prisma.user.create({
    data: {
      email,
      name: input.name,
      passwordHash,
      role: input.role,
      profile: { create: { displayName: input.name } },
    },
  });
  return { ok: true as const, user: { id: user.id, email: user.email, role: user.role } };
}
