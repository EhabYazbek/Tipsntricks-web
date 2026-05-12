import { z } from "zod";

import { fail, ok } from "@/app/api/_shared";
import { getActiveSupplier } from "@/lib/suppliers/supplierRegistry";

const availabilitySchema = z.object({
  resultId: z.string().min(1),
  date: z.string().min(1),
  travelers: z.coerce.number().int().min(1).max(20),
});

export async function POST(request: Request) {
  const parsed = availabilitySchema.safeParse(await request.json().catch(() => ({})));

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid availability request");
  }

  const data = await getActiveSupplier().availability(parsed.data);
  return ok(data);
}
