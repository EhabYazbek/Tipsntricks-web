import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/ui/EnquiryForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Speak with the Tips & Tricks concierge."
        description="Reach our UAE travel desk for packages, visas, flights, cruises, excursions and transportation requests."
        image="/images/concierge.svg"
      />
      <section className="luxury-container grid gap-10 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <div className="border border-taupe bg-white p-7">
            <h2 className="font-serif text-4xl text-maroon">Contact details</h2>
            <div className="mt-6 space-y-4 text-muted-brown">
              <p className="flex gap-3"><Phone className="h-5 w-5 text-burgundy" /> +971 00 000 0000</p>
              <p className="flex gap-3"><Mail className="h-5 w-5 text-burgundy" /> concierge@tipsandtricks.ae</p>
              <p className="flex gap-3"><MapPin className="h-5 w-5 text-burgundy" /> UAE office location placeholder</p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="mailto:concierge@tipsandtricks.ae" variant="secondary">Email CTA</Button>
              <Button href="https://wa.me/971000000000" variant="ghost" className="border border-taupe">WhatsApp CTA</Button>
            </div>
          </div>
          <div className="border border-taupe bg-maroon p-7 text-white">
            <MessageCircle className="h-7 w-7 text-gold" />
            <h3 className="mt-4 font-serif text-3xl">Business hours</h3>
            <p className="mt-3 text-white/76">Monday to Saturday, 10:00 AM - 7:00 PM UAE time.</p>
          </div>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
