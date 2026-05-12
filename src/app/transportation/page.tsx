import { ServicePage } from "@/components/sections/ServicePage";
import { servicePages } from "@/data/site";

export const metadata = { title: "Transportation" };

export default function TransportationPage() {
  return <ServicePage page={servicePages.transportation} />;
}
