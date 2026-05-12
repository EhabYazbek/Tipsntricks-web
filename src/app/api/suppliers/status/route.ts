import { ok } from "@/app/api/_shared";
import { getSupplierRegistry } from "@/lib/suppliers/supplierRegistry";

export async function GET() {
  const statuses = await Promise.all(getSupplierRegistry().map((supplier) => supplier.status()));
  return ok(statuses);
}
