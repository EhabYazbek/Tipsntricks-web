import type {
  AvailabilityRequest,
  AvailabilityResult,
  BookingRequest,
  BookingResult,
  CancelBookingRequest,
  SearchRequest,
  SearchResult,
  SupplierStatus,
} from "@/lib/suppliers/supplier.types";

export interface TravelSupplierAdapter {
  id: string;
  name: string;
  search(request: SearchRequest): Promise<SearchResult[]>;
  availability(request: AvailabilityRequest): Promise<AvailabilityResult>;
  book(request: BookingRequest): Promise<BookingResult>;
  cancel(request: CancelBookingRequest): Promise<BookingResult>;
  status(): Promise<SupplierStatus>;
}
