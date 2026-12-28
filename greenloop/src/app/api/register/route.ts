import { NextResponse } from "next/server";
import { createAccount, registerSchema } from "@/server/auth/register";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON body." }, { status: 400 });
  }
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Name, email, password (8 or more characters), and role citizen or partner are required." }, { status: 400 });
  }
  try {
    const created = await createAccount(parsed.data);
    if (!created.ok) return NextResponse.json({ error: created.error }, { status: 409 });
    return NextResponse.json(created.user, { status: 201 });
  } catch {
    return NextResponse.json({ error: "The account could not be created." }, { status: 500 });
  }
}
