import { z } from "zod";

import { fail, ok } from "@/app/api/_shared";
import { getActiveSupplier } from "@/lib/suppliers/supplierRegistry";

const searchSchema = z.object({
  destination: z.string().trim().optional().default(""),
  date: z.string().trim().optional().default(""),
  travelers: z.coerce.number().int().min(1).max(20).default(2),
  category: z.enum(["package", "hotel", "flight", "visa", "cruise", "excursion", "transportation"]).default("package"),
});

export async function POST(request: Request) {
  const parsed = searchSchema.safeParse(await request.json().catch(() => ({})));

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid search request");
  }

  const data = await getActiveSupplier().search(parsed.data);
  return ok(data);
}
