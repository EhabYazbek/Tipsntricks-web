import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseUs } from "@/data/site";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Tips & Tricks"
        title="A UAE travel house for refined journeys."
        description="We combine boutique planning, premium supplier relationships and structured travel operations for clients who expect a calm, capable concierge."
        image="/images/concierge.svg"
      />
      <section className="luxury-container grid gap-12 py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Our philosophy"
          title="Luxury is clarity, timing and taste."
          description="The best journeys feel effortless because the details have already been anticipated. Tips & Tricks is built around that standard, from first enquiry to final transfer."
        />
        <div className="space-y-5 text-lg leading-8 text-muted-brown">
          <p>
            We plan holidays, excursions, visas, cruises, transportation and flights
            through one polished travel desk. Every enquiry is captured with the
            details consultants need to shape a thoughtful response.
          </p>
          <p>
            The website architecture is intentionally modular so future supplier
            systems can connect without compromising the editorial luxury experience.
          </p>
        </div>
      </section>
      <section className="bg-white/60 py-24">
        <div className="luxury-container grid gap-5 md:grid-cols-4">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="border border-taupe bg-ivory p-6">
              <item.icon className="mb-5 h-7 w-7 text-burgundy" />
              <h3 className="font-serif text-2xl text-maroon">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-brown">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
