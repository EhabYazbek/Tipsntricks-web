import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";

export const metadata = { title: "Admin Bookings" };

export default function AdminBookingsPage() {
  return (
    <AdminPlaceholder
      title="Bookings"
      description="This area is reserved for booking operations once payment, supplier confirmation and cancellation workflows are implemented."
      panels={[
        { title: "Booking references", description: "Track internal booking IDs, supplier references, status and customer travel dates." },
        { title: "Cancellation readiness", description: "Future cancellation requests can be reviewed against supplier rules and audit logs." },
      ]}
    />
  );
}
