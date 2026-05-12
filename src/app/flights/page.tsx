import { Plane } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Flights" };

const fields = [
  ["From", "Dubai, Abu Dhabi, Sharjah"],
  ["To", "Destination"],
  ["Departure date", ""],
  ["Return date", ""],
  ["Passengers", "2"],
  ["Cabin class", "Business / Economy / First"],
  ["Airline preference", "Optional"],
];

export default function FlightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Flight enquiry"
        title="Premium routing, fares and cabin support."
        description="Submit a flight enquiry for one-way, return or multi-city travel. Our team can coordinate preferred airlines, cabin classes and package add-ons."
        image="/images/flights.svg"
      />
      <section className="luxury-container grid gap-10 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="border border-taupe bg-white p-7">
          <Plane className="h-8 w-8 text-burgundy" />
          <h2 className="mt-5 font-serif text-4xl text-maroon">Flight concierge</h2>
          <p className="mt-4 leading-7 text-muted-brown">
            We compare timing, cabin comfort, luggage needs and routing quality before sending suitable options.
          </p>
        </div>
        <form className="grid gap-4 border border-taupe bg-white p-6 shadow-xl shadow-maroon/10 sm:grid-cols-2">
          {fields.map(([label, placeholder]) => (
            <label key={label} className={label === "Airline preference" ? "sm:col-span-2" : ""}>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">{label}</span>
              <input
                type={label.includes("date") ? "date" : "text"}
                placeholder={placeholder}
                className="mt-2 h-13 w-full border border-taupe bg-ivory px-4 text-sm outline-none"
              />
            </label>
          ))}
          <div className="sm:col-span-2">
            <Button type="submit" className="w-full sm:w-auto">Submit enquiry</Button>
          </div>
        </form>
      </section>
    </>
  );
}
