import { ServicePage } from "@/components/sections/ServicePage";
import { servicePages } from "@/data/site";

export const metadata = { title: "Cruise" };

export default function CruisePage() {
  return <ServicePage page={servicePages.cruise} />;
}
