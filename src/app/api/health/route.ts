export async function GET() {
  return Response.json({
    status: "ok",
    service: "tipsntricks-web",
    timestamp: new Date().toISOString(),
  });
}
