import type { TravelSupplierAdapter } from "@/lib/suppliers/supplier.interface";
import type { SupplierStatus } from "@/lib/suppliers/supplier.types";

export const xmlSupplierAdapter: TravelSupplierAdapter = {
  id: "xml-placeholder",
  name: "Future XML Supplier",
  async search() {
    // Future implementation:
    // 1. Map SearchRequest into the supplier-specific XML request envelope.
    // 2. Sign/authenticate the request with supplier credentials.
    // 3. POST XML to the supplier endpoint.
    // 4. Parse XML response and normalize into SearchResult[].
    return [];
  },
  async availability() {
    // Future implementation maps availability XML responses into AvailabilityResult.
    throw new Error("XML supplier availability is not connected yet.");
  },
  async book() {
    // Future implementation maps BookingRequest into supplier booking XML.
    throw new Error("XML supplier booking is not connected yet.");
  },
  async cancel() {
    // Future implementation maps cancellation requests into supplier XML.
    throw new Error("XML supplier cancellation is not connected yet.");
  },
  async status(): Promise<SupplierStatus> {
    return {
      supplierId: "xml-placeholder",
      name: "Future XML Supplier",
      type: "xml",
      enabled: false,
      connected: false,
      categories: ["hotel", "flight", "visa", "cruise", "excursion", "transportation"],
      lastCheckedAt: new Date().toISOString(),
      message: "Prepared adapter only. Credentials, endpoints and XML mappings are pending.",
    };
  },
};
