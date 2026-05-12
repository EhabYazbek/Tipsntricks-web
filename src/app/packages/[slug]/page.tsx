import { notFound } from "next/navigation";
import Image from "next/image";
import { Check, Clock, FileText, MapPin } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { packages } from "@/data/packages";

export async function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata(props: PageProps<"/packages/[slug]">) {
  const { slug } = await props.params;
  const item = packages.find((pkg) => pkg.slug === slug);
  return { title: item ? item.title : "Package" };
}

export default async function PackageDetailPage(props: PageProps<"/packages/[slug]">) {
  const { slug } = await props.params;
  const item = packages.find((pkg) => pkg.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <section className="bg-maroon text-white">
        <div className="luxury-container grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">{item.category}</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-7xl">{item.title}</h1>
            <p className="mt-6 max-w-2xl leading-8 text-white/76">{item.summary}</p>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/78">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {item.destination}</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> {item.duration}</span>
            </div>
            <Button href="/contact" className="mt-8">Enquiry CTA</Button>
          </div>
          <div className="relative min-h-[380px] overflow-hidden border border-white/15">
            <Image src={item.image} alt={item.title} fill className="object-cover" priority sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>
      <section className="luxury-container grid gap-10 py-24 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="h-fit border border-taupe bg-white p-7">
          <p className="text-sm uppercase tracking-[0.22em] text-muted-brown">Starting from</p>
          <p className="mt-2 font-serif text-4xl text-maroon">{item.price}</p>
          <p className="mt-2 text-sm text-muted-brown">{item.budget} · {item.travelType}</p>
          <div className="mt-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy">Included services</p>
            {item.included.map((service) => (
              <p key={service} className="flex items-center gap-3 text-sm text-charcoal">
                <Check className="h-5 w-5 text-burgundy" /> {service}
              </p>
            ))}
          </div>
        </aside>
        <div>
          <h2 className="font-serif text-4xl text-maroon">Package highlights</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {item.highlights.map((highlight) => (
              <div key={highlight} className="border border-taupe bg-white p-5">
                <Check className="h-5 w-5 text-burgundy" />
                <p className="mt-3 font-medium text-charcoal">{highlight}</p>
              </div>
            ))}
          </div>
          <h2 className="mt-12 font-serif text-4xl text-maroon">Suggested itinerary</h2>
          <div className="mt-7 grid gap-4">
            {item.itinerary.map((day, index) => (
              <div key={day} className="border border-taupe bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy">Day {index + 1}</p>
                <p className="mt-2 text-lg text-charcoal">{day}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 border border-taupe bg-white p-7">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-burgundy" />
              <h2 className="font-serif text-4xl text-maroon">Terms</h2>
            </div>
            <div className="mt-6 grid gap-3">
              {item.terms.map((term) => (
                <p key={term} className="border-l-2 border-gold pl-4 text-sm leading-6 text-muted-brown">{term}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="luxury-container pb-24">
        <EnquiryForm />
      </section>
    </>
  );
}
