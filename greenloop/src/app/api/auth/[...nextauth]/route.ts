import { handlers } from "@/server/auth";

export const runtime = "nodejs";

export function GET(request: Request) {
  return handlers(request);
}

export function POST(request: Request) {
  return handlers(request);
}
