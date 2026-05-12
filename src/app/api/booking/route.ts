import { z } from "zod";

import { fail, ok } from "@/app/api/_shared";
import { getActiveSupplier } from "@/lib/suppliers/supplierRegistry";

const bookingSchema = z.object({
  resultId: z.string().min(1),
  customerName: z.string().trim().min(2),
  customerEmail: z.email(),
  travelers: z.coerce.number().int().min(1).max(20),
  date: z.string().min(1),
});

export async function POST(request: Request) {
  const parsed = bookingSchema.safeParse(await request.json().catch(() => ({})));

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid booking request");
  }

  const data = await getActiveSupplier().book(parsed.data);
  return ok(data);
}
