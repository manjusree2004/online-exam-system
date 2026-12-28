import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import type { Role } from "@prisma/client";
import { prisma } from "@/server/db";
import { ensureAuthSecret } from "@/server/auth-secret";

type Built = ReturnType<typeof NextAuth>;

let built: Built | null = null;

async function build(): Promise<Built> {
  if (built) return built;
  const secret = await ensureAuthSecret();
  built = NextAuth({
    trustHost: true,
    secret,
    session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
    pages: { signIn: "/login" },
    providers: [
      Credentials({
        credentials: {
          email: { label: "Email", type: "email" },
          password: { label: "Password", type: "password" },
        },
        authorize: async (credentials) => {
          const email = typeof credentials?.email === "string" ? credentials.email.toLowerCase().trim() : "";
          const password = typeof credentials?.password === "string" ? credentials.password : "";
          if (!email || !password) return null;
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user?.passwordHash) return null;
          const matches = await bcrypt.compare(password, user.passwordHash);
          if (!matches) return null;
          return { id: user.id, email: user.email, name: user.name, role: user.role };
        },
      }),
    ],
    callbacks: {
      jwt({ token, user }) {
        if (user) {
          token.id = user.id ?? "";
          token.role = user.role;
        }
        return token;
      },
      session({ session, token }) {
        if (session.user) {
          session.user.id = typeof token.id === "string" ? token.id : "";
          session.user.role = token.role as Role;
        }
        return session;
      },
    },
  });
  return built;
}

export async function auth() {
  const { auth: getSession } = await build();
  return getSession();
}

export async function signIn(...args: Parameters<Built["signIn"]>) {
  const kit = await build();
  return kit.signIn(...args);
}

export async function signOut(...args: Parameters<Built["signOut"]>) {
  const kit = await build();
  return kit.signOut(...args);
}

export async function handlers(request: Request) {
  const kit = await build();
  const nextRequest = request as unknown as Parameters<Built["handlers"]["GET"]>[0];
  if (request.method === "POST") return kit.handlers.POST(nextRequest);
  return kit.handlers.GET(nextRequest);
}
