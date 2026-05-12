import type { TravelSupplierAdapter } from "@/lib/suppliers/supplier.interface";
import type {
  AvailabilityRequest,
  BookingRequest,
  CancelBookingRequest,
  SearchRequest,
  SupplierStatus,
} from "@/lib/suppliers/supplier.types";

export const xmlSupplierAdapter: TravelSupplierAdapter = {
  id: "xml-placeholder",
  name: "Future XML Supplier",
  async search(request: SearchRequest) {
    void request;
    // Future implementation:
    // 1. Map SearchRequest into the supplier-specific XML request envelope.
    // 2. Sign/authenticate the request with supplier credentials.
    // 3. POST XML to the supplier endpoint.
    // 4. Parse XML response and normalize into SearchResult[].
    return [];
  },
  async availability(request: AvailabilityRequest) {
    // Future implementation maps supplier availability XML into this normalized shape.
    return {
      resultId: request.resultId,
      available: false,
      inventory: 0,
      price: "0",
      expiresAt: new Date().toISOString(),
    };
  },
  async book(request: BookingRequest) {
    // Future implementation maps BookingRequest into supplier booking XML.
    return {
      bookingId: `XML-PENDING-${Date.now()}`,
      status: "failed",
      supplierReference: request.resultId,
      message: "XML supplier booking is prepared but not connected.",
    };
  },
  async cancel(request: CancelBookingRequest) {
    // Future implementation maps cancellation requests into supplier XML.
    return {
      bookingId: request.bookingId,
      status: "failed",
      supplierReference: request.bookingId,
      message: "XML supplier cancellation is prepared but not connected.",
    };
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
