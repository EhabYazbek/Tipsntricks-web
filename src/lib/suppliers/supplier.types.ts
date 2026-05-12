export type TravelCategory = "package" | "hotel" | "flight" | "visa" | "cruise" | "excursion" | "transportation";

export type SearchRequest = {
  destination?: string;
  date?: string;
  travelers: number;
  category: TravelCategory;
};

export type SearchResult = {
  id: string;
  supplierId: string;
  title: string;
  category: TravelCategory;
  destination: string;
  image: string;
  duration: string;
  price: string;
  currency: "AED" | "USD" | "EUR";
  refundable: boolean;
  highlights: string[];
};

export type AvailabilityRequest = {
  resultId: string;
  date: string;
  travelers: number;
};

export type AvailabilityResult = {
  resultId: string;
  available: boolean;
  inventory: number;
  price: string;
  expiresAt: string;
};

export type BookingRequest = {
  resultId: string;
  customerName: string;
  customerEmail: string;
  travelers: number;
  date: string;
};

export type BookingResult = {
  bookingId: string;
  status: "pending" | "confirmed" | "failed";
  supplierReference: string;
  message: string;
};

export type CancelBookingRequest = {
  bookingId: string;
  reason?: string;
};

export type SupplierStatus = {
  supplierId: string;
  name: string;
  type: "mock" | "xml";
  enabled: boolean;
  connected: boolean;
  categories: TravelCategory[];
  lastCheckedAt: string;
  message: string;
};
