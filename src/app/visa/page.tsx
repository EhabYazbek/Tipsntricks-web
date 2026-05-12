import { Check, FileCheck2 } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicePages } from "@/data/site";

export const metadata = { title: "Visa Services" };

const countries = ["Schengen", "United Kingdom", "United States", "Japan", "South Korea", "Azerbaijan"];
const checklist = ["Passport copy and UAE residence visa", "Emirates ID", "Recent photo", "Bank statement", "NOC or trade license", "Travel itinerary and hotel booking"];

export default function VisaPage() {
  return (
    <>
      <PageHero {...servicePages.visa} />
      <section className="luxury-container grid gap-10 py-20 lg:grid-cols-[0.75fr_1.25fr]">
        <SectionHeading
          eyebrow="UAE residents"
          title="Travel visa support with a clear document path."
          description="We help UAE residents understand destination requirements, prepare documents and submit a processing enquiry before travel plans are finalized."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {checklist.map((item) => (
            <div key={item} className="flex gap-4 border border-taupe bg-white p-5">
              <FileCheck2 className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
              <p className="font-medium text-charcoal">{item}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white/60 py-20">
        <div className="luxury-container">
          <SectionHeading eyebrow="Popular countries" title="Visa country cards" description="Common destinations requested by UAE residents. Final requirements vary by nationality, residence status and appointment availability." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {countries.map((country) => (
              <div key={country} className="border border-taupe bg-ivory p-6 shadow-sm">
                <Check className="h-6 w-6 text-burgundy" />
                <h3 className="mt-4 font-serif text-3xl text-maroon">{country}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-brown">Checklist review, appointment guidance and processing enquiry support.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="luxury-container py-24">
        <SectionHeading eyebrow="Processing enquiry" title="Send your visa support request" description="This form captures the enquiry locally until live workflow integrations are connected." />
        <div className="mt-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
