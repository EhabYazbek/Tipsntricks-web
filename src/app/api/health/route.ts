import { ok } from "@/app/api/_shared";

export async function GET() {
  return ok({
    status: "ok",
    service: "tipsntricks-web",
    timestamp: new Date().toISOString(),
  });
}
