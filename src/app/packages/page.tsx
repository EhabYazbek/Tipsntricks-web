import { PackageCard } from "@/components/ui/PackageCard";
import { PageHero } from "@/components/sections/PageHero";
import { packages } from "@/data/packages";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Luxury Packages",
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Outside UAE packages"
        title="Luxury holidays beyond the Emirates."
        description="Curated outbound escapes for UAE travellers, combining premium hotels, private transfers, visa guidance and concierge itinerary design."
        image="/images/london.svg"
      />
      <section className="luxury-container py-14">
        <div className="grid gap-3 border border-taupe bg-white p-4 shadow-sm md:grid-cols-4">
          {["Destination", "Budget", "Travel type", "Duration"].map((label) => (
            <label key={label} className="block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-burgundy">{label}</span>
              <select className="mt-2 h-12 w-full border border-taupe bg-ivory px-3 text-sm text-charcoal outline-none">
                <option>All {label.toLowerCase()}</option>
                {label === "Destination" ? packages.map((item) => <option key={item.slug}>{item.destination}</option>) : null}
                {label === "Budget" ? ["AED 3,000 - 5,000", "AED 5,000 - 8,000", "AED 8,000 - 10,000", "AED 10,000+"].map((item) => <option key={item}>{item}</option>) : null}
                {label === "Travel type" ? ["Eid Holiday", "Luxury City", "Short Break", "Island Retreat", "Culture", "Mountain Break"].map((item) => <option key={item}>{item}</option>) : null}
                {label === "Duration" ? ["4 days / 3 nights", "5 days / 4 nights", "6 days / 5 nights"].map((item) => <option key={item}>{item}</option>) : null}
              </select>
            </label>
          ))}
        </div>
      </section>
      <section className="luxury-container grid gap-7 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((item) => <PackageCard key={item.slug} item={item} />)}
      </section>
      <section className="bg-maroon py-18 text-white">
        <div className="luxury-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">Tailor your holiday</p>
            <h2 className="mt-3 font-serif text-4xl">Need a different destination?</h2>
          </div>
          <Button href="/contact" variant="secondary">Request a custom package</Button>
        </div>
      </section>
    </>
  );
}
