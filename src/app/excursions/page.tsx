import { ServicePage } from "@/components/sections/ServicePage";
import { servicePages } from "@/data/site";

export const metadata = { title: "Excursions" };

export default function ExcursionsPage() {
  return <ServicePage page={servicePages.excursions} />;
}
