import { Check } from "lucide-react";

import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";

type ServicePageProps = {
  page: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    points: string[];
  };
};

export function ServicePage({ page }: ServicePageProps) {
  return (
    <>
      <PageHero {...page} />
      <section className="luxury-container grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="Service detail" title="Designed for premium travel coordination" description={page.description} />
        <div className="grid gap-4 sm:grid-cols-2">
          {page.points.map((point) => (
            <div key={point} className="group flex gap-4 border border-taupe bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Check className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
              <p className="font-medium text-charcoal">{point}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white/60 py-20">
        <div className="luxury-container grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-burgundy">Concierge finish</p>
            <h2 className="mt-3 font-serif text-4xl text-maroon">Every request is shaped around timing, comfort and privacy.</h2>
          </div>
          <div className="border border-taupe bg-ivory p-7">
            <p className="leading-7 text-muted-brown">
              Share your preferred dates, traveller profile and service expectations.
              Our team will respond with curated options and next-step requirements.
            </p>
            <Button href="/contact" className="mt-6">Speak to concierge</Button>
          </div>
        </div>
      </section>
      <section className="luxury-container pb-24">
        <EnquiryForm />
      </section>
    </>
  );
}
