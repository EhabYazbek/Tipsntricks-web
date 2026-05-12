import type { TravelSupplierAdapter } from "@/lib/suppliers/supplier.interface";
import type {
  AvailabilityRequest,
  BookingRequest,
  CancelBookingRequest,
  SearchRequest,
  SearchResult,
  SupplierStatus,
} from "@/lib/suppliers/supplier.types";

const demoResults: SearchResult[] = [
  {
    id: "mock-maldives-villa",
    supplierId: "mock",
    title: "Maldives Overwater Villa Escape",
    category: "package",
    destination: "Maldives",
    image: "/images/maldives.svg",
    duration: "5 nights",
    price: "18,900",
    currency: "AED",
    refundable: true,
    highlights: ["Seaplane transfer", "Private villa host", "Sunset dining"],
  },
  {
    id: "mock-japan-cultural",
    supplierId: "mock",
    title: "Japan Private Culture Journey",
    category: "excursion",
    destination: "Japan",
    image: "/images/japan.svg",
    duration: "9 nights",
    price: "29,800",
    currency: "AED",
    refundable: false,
    highlights: ["Tea ceremony", "Private guide", "Ryokan stay"],
  },
  {
    id: "mock-mediterranean-cruise",
    supplierId: "mock",
    title: "Mediterranean Luxury Cruise",
    category: "cruise",
    destination: "Mediterranean",
    image: "/images/cruise.svg",
    duration: "7 nights",
    price: "14,700",
    currency: "AED",
    refundable: true,
    highlights: ["Balcony cabin", "Shore excursions", "Priority boarding"],
  },
  {
    id: "mock-chauffeur-dubai",
    supplierId: "mock",
    title: "Dubai Executive Chauffeur",
    category: "transportation",
    destination: "Dubai",
    image: "/images/transport.svg",
    duration: "Full day",
    price: "1,250",
    currency: "AED",
    refundable: true,
    highlights: ["Executive sedan", "Airport meet", "Hourly service"],
  },
];

export const mockSupplierAdapter: TravelSupplierAdapter = {
  id: "mock",
  name: "Mock Luxury Travel Supplier",
  async search(request: SearchRequest) {
    return demoResults.filter((result) => {
      const categoryMatch = request.category === result.category || request.category === "package";
      const destinationMatch = request.destination
        ? result.destination.toLowerCase().includes(request.destination.toLowerCase()) ||
          result.title.toLowerCase().includes(request.destination.toLowerCase())
        : true;

      return categoryMatch && destinationMatch;
    });
  },
  async availability(request: AvailabilityRequest) {
    return {
      resultId: request.resultId,
      available: true,
      inventory: Math.max(1, 8 - request.travelers),
      price: "18,900",
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };
  },
  async book(request: BookingRequest) {
    return {
      bookingId: `TNT-${Date.now()}`,
      status: "pending",
      supplierReference: `MOCK-${request.resultId.toUpperCase()}`,
      message: "Demo booking captured. Real supplier confirmation is not connected yet.",
    };
  },
  async cancel(request: CancelBookingRequest) {
    return {
      bookingId: request.bookingId,
      status: "confirmed",
      supplierReference: `CANCEL-${request.bookingId}`,
      message: "Demo cancellation acknowledged locally.",
    };
  },
  async status(): Promise<SupplierStatus> {
    return {
      supplierId: "mock",
      name: "Mock Luxury Travel Supplier",
      type: "mock",
      enabled: true,
      connected: true,
      categories: ["package", "flight", "visa", "cruise", "excursion", "transportation"],
      lastCheckedAt: new Date().toISOString(),
      message: "Mock supplier is available for frontend and workflow testing.",
    };
  },
};
