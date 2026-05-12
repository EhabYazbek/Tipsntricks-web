import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";

export const metadata = { title: "Admin Enquiries" };

export default function AdminEnquiriesPage() {
  return (
    <AdminPlaceholder
      title="Enquiries"
      description="This future protected page will list package, visa, flight, cruise, excursion and transportation enquiries captured from the website."
      panels={[
        { title: "New leads", description: "Incoming form submissions will appear here with traveller details and requested service type." },
        { title: "Consultant workflow", description: "Future actions can include assignment, status changes, notes and quote preparation." },
      ]}
    />
  );
}
