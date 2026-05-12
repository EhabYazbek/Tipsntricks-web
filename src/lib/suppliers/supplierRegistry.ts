import { mockSupplierAdapter } from "@/lib/suppliers/mockSupplier.adapter";
import type { TravelSupplierAdapter } from "@/lib/suppliers/supplier.interface";
import { xmlSupplierAdapter } from "@/lib/suppliers/xmlSupplier.adapter";

const adapters: TravelSupplierAdapter[] = [mockSupplierAdapter, xmlSupplierAdapter];

export function getActiveSupplier() {
  return mockSupplierAdapter;
}

export function getSupplierRegistry() {
  return adapters;
}
