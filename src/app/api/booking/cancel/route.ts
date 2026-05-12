import { z } from "zod";

import { fail, ok } from "@/app/api/_shared";
import { getActiveSupplier } from "@/lib/suppliers/supplierRegistry";

const cancelSchema = z.object({
  bookingId: z.string().min(1),
  reason: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const parsed = cancelSchema.safeParse(await request.json().catch(() => ({})));

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid cancellation request");
  }

  const data = await getActiveSupplier().cancel(parsed.data);
  return ok(data);
}
