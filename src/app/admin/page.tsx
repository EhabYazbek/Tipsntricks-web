import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";

export const metadata = { title: "Admin" };

export default function AdminPage() {
  return (
    <AdminPlaceholder
      title="Operations console placeholder"
      description="Future admin users will manage leads, package content, booking workflow checks, supplier status and API logs from this area."
      panels={[
        { title: "Lead pipeline", description: "Track new enquiries, consultant assignment and customer follow-up status." },
        { title: "Package operations", description: "Prepare package records, categories, inclusions, pricing and availability flags." },
        { title: "Booking readiness", description: "Review booking references, supplier responses, payment state and cancellation requests." },
        { title: "Supplier monitoring", description: "Inspect mock/XML supplier status and future API log health." },
      ]}
    />
  );
}
