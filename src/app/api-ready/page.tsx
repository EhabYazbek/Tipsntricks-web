import { Database, GitBranch, Plug, Route, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";

export const metadata = { title: "API Ready" };

export default function ApiReadyPage() {
  const roadmap = [
    { title: "XML connection ready", description: "A prepared XML adapter marks where supplier request envelopes, authentication and response parsing will be mapped.", icon: Plug },
    { title: "Supplier adapters", description: "Search, availability, booking, cancellation and status all run through a clean adapter interface.", icon: GitBranch },
    { title: "Future integrations", description: "Hotel, flight, visa, cruise, excursion and transportation categories are typed for future supplier onboarding.", icon: Database },
    { title: "Booking workflow readiness", description: "API routes already separate search, availability, booking and cancellation validation.", icon: Route },
    { title: "Consistent API responses", description: "Every endpoint returns a predictable success envelope for frontend and admin workflows.", icon: ShieldCheck },
  ];

  return (
    <>
      <PageHero
        eyebrow="API readiness"
        title="Built for XML supplier integration later."
        description="The current website uses mock supplier data behind an adapter layer, so future hotel, flight, visa, cruise, excursion and transportation feeds can connect without redesigning the frontend."
        image="/images/flights.svg"
      />
      <section className="luxury-container grid gap-5 py-24 md:grid-cols-2 lg:grid-cols-3">
        {roadmap.map((item) => (
          <div key={item.title} className="border border-taupe bg-white p-7">
            <item.icon className="h-8 w-8 text-burgundy" />
            <h2 className="mt-5 font-serif text-3xl text-maroon">{item.title}</h2>
            <p className="mt-4 leading-7 text-muted-brown">{item.description}</p>
          </div>
        ))}
      </section>
    </>
  );
}
