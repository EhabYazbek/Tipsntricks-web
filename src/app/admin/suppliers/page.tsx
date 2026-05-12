import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";

export const metadata = { title: "Admin Suppliers" };

export default function AdminSuppliersPage() {
  return (
    <AdminPlaceholder
      title="Suppliers"
      description="This future protected page will manage supplier records, XML adapter settings, credential environment key names and API health logs."
      panels={[
        { title: "Credential safety", description: "Only placeholder environment variable key names should be stored in the database, never raw secrets." },
        { title: "XML status", description: "Future XML suppliers can expose connection checks, endpoint health and normalized mapping status." },
      ]}
    />
  );
}
