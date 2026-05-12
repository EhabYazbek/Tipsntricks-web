import { z } from "zod";

import { fail, ok } from "@/app/api/_shared";

const enquirySchema = z.object({
  name: z.string().trim().min(2),
  email: z.email(),
  phone: z.string().trim().min(6).optional(),
  message: z.string().trim().min(10),
  category: z.enum(["package", "hotel", "flight", "visa", "cruise", "excursion", "transportation"]).optional(),
});

export async function POST(request: Request) {
  const parsed = enquirySchema.safeParse(await request.json().catch(() => ({})));

  if (!parsed.success) {
    return fail(parsed.error.issues[0]?.message ?? "Invalid enquiry request");
  }

  return ok({
    enquiryId: `ENQ-${Date.now()}`,
    status: "received",
    message: "Demo enquiry captured locally. CRM delivery is not connected yet.",
  });
}
