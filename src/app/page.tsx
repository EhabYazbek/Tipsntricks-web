import Image from "next/image";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Gem, Globe2, Heart, Hotel, Plane, Ship, Sparkles, Users } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Hero } from "@/components/ui/Hero";
import { PackageCard } from "@/components/ui/PackageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";

export default function Home() {
  const featuredPackages = packages.filter((item) => item.featured).slice(0, 3);
  const whyTips = [
    { title: "Handpicked hotels", description: "Elegant stays selected for location, service, comfort and occasion.", icon: Hotel },
    { title: "Premium suppliers", description: "Trusted travel partners for flights, tours, transfers, cruises and visas.", icon: BadgeCheck },
    { title: "UAE-based support", description: "Responsive local assistance before departure and throughout planning.", icon: Globe2 },
    { title: "Tailored travel planning", description: "Itineraries shaped around your dates, pace, budget and preferences.", icon: Sparkles },
    { title: "Corporate and family trips", description: "Polished coordination for executives, groups, families and celebrations.", icon: BriefcaseBusiness },
  ];
  const signatureExperiences = [
    { title: "Honeymoon", description: "Romantic escapes with private moments, premium villas and seamless transfers.", icon: Heart },
    { title: "Family holidays", description: "Comfortable resorts, child-friendly timing and smooth multi-generation planning.", icon: Users },
    { title: "Luxury escapes", description: "High-touch stays, curated dining and concierge-led destination design.", icon: Gem },
    { title: "City breaks", description: "Short premium getaways to London, Moscow, Istanbul, Baku and beyond.", icon: Globe2 },
    { title: "Group travel", description: "Coordinated hotels, transport and activities for private or corporate groups.", icon: BriefcaseBusiness },
  ];
  const dreamboard = destinations.slice(0, 3).map((item) => ({
    title: item.title,
    image: item.title === "Maldives" ? "/images/luxury-resort-hero.png" : item.image,
    label: item.mood,
  }));

  return (
    <>
      <Hero />

      <section className="luxury-container py-24">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-burgundy">The Tips & Tricks dreamboard</p>
            <h2 className="mt-4 font-serif text-5xl leading-tight text-maroon">Hotels, islands and city scenes worth planning around.</h2>
            <p className="mt-5 leading-7 text-muted-brown">
              The homepage now leads with visual travel desire: resort water,
              grand hotels, seasonal destinations and moments that feel ready to book.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {dreamboard.map((item, index) => (
              <div key={item.title} className={`group relative overflow-hidden border border-taupe bg-white shadow-sm ${index === 1 ? "md:-mt-10" : ""}`}>
                <div className="relative aspect-[0.82/1]">
                  <Image src={item.image} alt={item.title} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 28vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/78 via-charcoal/12 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{item.label}</p>
                  <h3 className="mt-2 font-serif text-3xl">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-container pb-24">
        <SectionHeading
          eyebrow="Featured Eid & seasonal packages"
          title="Seasonal escapes made effortless"
          description="Handpicked outbound packages for UAE travellers, pairing premium hotels, private logistics and concierge-led itinerary design."
          action={<Button href="/packages" variant="ghost">View all packages</Button>}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredPackages.map((item) => (
            <PackageCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-white/55 py-24">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Explore by service"
            title="Everything your journey needs"
            description="Packages, flights, visa support, cruises, excursions and transportation handled through one refined travel desk."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((category, index) => (
              <AnimatedReveal key={category.title} delay={index * 0.04}>
                <ServiceCard
                  href={category.href}
                  title={category.title}
                  description={category.description}
                  icon={category.icon}
                />
              </AnimatedReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-container grid gap-12 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Why Tips & Tricks"
            title="Premium planning with UAE-based care"
            description="A refined client experience supported by supplier relationships, clear communication and itinerary details shaped around how you travel."
          />
          <Button href="/about" className="mt-8">Our Approach</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {whyTips.map((item) => (
            <div key={item.title} className="border border-taupe/80 bg-white/70 p-6 shadow-sm">
              <item.icon className="mb-5 h-7 w-7 text-burgundy" strokeWidth={1.6} />
              <h3 className="font-serif text-2xl text-maroon">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-brown">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/55 py-24">
        <div className="luxury-container">
          <SectionHeading
            eyebrow="Signature experiences"
            title="Travel styles designed around the occasion"
            description="Whether it is a honeymoon, a family holiday, a luxury escape, a city break or group travel, the planning feels polished from the first enquiry."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {signatureExperiences.map((item) => (
              <div key={item.title} className="border border-taupe bg-ivory p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <item.icon className="h-7 w-7 text-burgundy" strokeWidth={1.6} />
                <h3 className="mt-5 font-serif text-2xl leading-tight text-maroon">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-brown">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-container py-24">
        <SectionHeading
          eyebrow="Client impressions"
          title="Quietly polished travel planning"
          description="A premium agency experience should feel composed, detailed and personal from the first enquiry."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="border border-taupe bg-white p-7 shadow-sm">
              <p className="font-serif text-3xl leading-tight text-maroon">&quot;{item.quote}&quot;</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-burgundy">{item.name}</p>
              <p className="mt-1 text-sm text-muted-brown">{item.location}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon py-24 text-white">
        <div className="luxury-container relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">Luxury concierge</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">
              Private planning for travellers who value time.
            </h2>
            <p className="mt-6 max-w-2xl leading-8 text-white/78">
              Our concierge desk coordinates itinerary design, supplier options,
              special requests, airport handling, chauffeur movement and in-destination support.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              [Sparkles, "Tailor-made itineraries"],
              [Plane, "Flights and premium routing"],
              [Ship, "Cruise planning and cabins"],
              [Globe2, "Visas, excursions and transfers"],
            ].map(([Icon, label]) => (
              <div key={label as string} className="flex items-center gap-4 border border-white/15 bg-white/8 p-5 backdrop-blur">
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.6} />
                <span className="font-medium">{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-container grid gap-10 py-24 lg:grid-cols-2 lg:items-center">
        <div className="border border-taupe bg-white p-8 shadow-sm">
          <BadgeCheck className="h-8 w-8 text-burgundy" strokeWidth={1.6} />
          <h2 className="mt-5 font-serif text-4xl text-maroon">API/XML Ready Platform</h2>
          <p className="mt-4 leading-7 text-muted-brown">
            The website is structured around clean mock data and supplier adapters
            today, preparing packages, cruises, flights, visas, excursions and
            transportation for future XML supplier integrations.
          </p>
          <Button href="/api-ready" variant="secondary" className="mt-7">
            View API roadmap <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative min-h-[420px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/concierge.svg')" }}
          />
        </div>
      </section>

      <section className="bg-charcoal py-20 text-white">
        <div className="luxury-container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">Contact CTA</p>
            <h2 className="mt-4 font-serif text-4xl">Plan your next journey with us</h2>
          </div>
          <Button href="/contact">Start Planning</Button>
        </div>
      </section>
    </>
  );
}
