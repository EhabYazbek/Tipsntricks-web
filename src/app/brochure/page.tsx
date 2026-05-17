import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Globe2,
  Hotel,
  Mail,
  MapPin,
  Phone,
  Plane,
  Plus,
  Ship,
  Sparkles,
  Stamp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company Brochure",
  description:
    "Tips & Tricks Travel — a digital brochure of signature destinations, services and the way we plan luxury journeys for UAE travellers.",
};

const brand = {
  cream: "#f0ead9",
  paper: "#f7f2e4",
  teal: "#1c4a47",
  tealDeep: "#143734",
  sage: "#9bb5b0",
  gold: "#c9a86a",
  ink: "#1c2322",
  muted: "#6b7773",
};

type Spread = {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  highlights: string[];
  hero: string;
  insets: { src: string; caption: string }[];
  imageSide: "left" | "right";
  hashtag: string;
};

const spreads: Spread[] = [
  {
    number: "01",
    eyebrow: "Island sanctuaries",
    title: "Maldives — barefoot luxury, overwater calm",
    body:
      "Private overwater villas, sunrise dhoni rides and seaplane transfers arranged with quiet precision. Honeymoon, anniversary or simply a long pause between cities — the Maldives is our most-requested escape, and we shape every detail around it.",
    highlights: [
      "Overwater villas with private decks",
      "Seaplane and speedboat transfers",
      "Couple-led dining and spa rituals",
    ],
    hero: "/images/luxury-resort-hero.png",
    insets: [
      { src: "/images/maldives.svg", caption: "Lagoon villa" },
      { src: "/images/cruise.svg", caption: "Sunset cruise" },
    ],
    imageSide: "left",
    hashtag: "#MaldivesByTipsAndTricks",
  },
  {
    number: "02",
    eyebrow: "Grand city escapes",
    title: "London — theatre, tailoring and townhouse hotels",
    body:
      "Mayfair townhouse hotels, private shopping in Knightsbridge and West End theatre evenings arranged around your dates. We coordinate the small things — airport handling, chauffeurs, restaurant tables — so the city feels effortlessly yours.",
    highlights: [
      "Mayfair and Knightsbridge hotels",
      "Private shopping and theatre",
      "Chauffeur movement city-wide",
    ],
    hero: "/images/london.svg",
    insets: [
      { src: "/images/excursions.svg", caption: "Private touring" },
      { src: "/images/transport.svg", caption: "Chauffeur cars" },
    ],
    imageSide: "right",
    hashtag: "#LondonByTipsAndTricks",
  },
  {
    number: "03",
    eyebrow: "Bosphorus heritage",
    title: "Istanbul — palaces, hammams and waterfront stays",
    body:
      "Bosphorus-facing suites, palace tours led by licensed guides and quiet hammam afternoons. Istanbul rewards travellers who want depth without rush — we route the city so old and new sit side by side at your pace.",
    highlights: [
      "Bosphorus-view suites",
      "Licensed guides for palaces",
      "Private yacht hours on the strait",
    ],
    hero: "/images/istanbul.svg",
    insets: [
      { src: "/images/visa.svg", caption: "Visa support" },
      { src: "/images/flights.svg", caption: "Direct routing" },
    ],
    imageSide: "left",
    hashtag: "#IstanbulByTipsAndTricks",
  },
  {
    number: "04",
    eyebrow: "Seasonal city",
    title: "Moscow — elegant winters, polished summers",
    body:
      "From Bolshoi evenings to private river dinners, Moscow is curated by season. Our consultants pair grand hotels with Russian guides, quiet museum hours and the right car to move between them — clearly and on time.",
    highlights: [
      "Five-star city hotels",
      "Bolshoi and museum access",
      "Private Russian-speaking guides",
    ],
    hero: "/images/moscow.svg",
    insets: [
      { src: "/images/excursions.svg", caption: "Cultural tours" },
      { src: "/images/transport.svg", caption: "Executive transfers" },
    ],
    imageSide: "right",
    hashtag: "#MoscowByTipsAndTricks",
  },
  {
    number: "05",
    eyebrow: "Premium short break",
    title: "Baku — Caspian skylines and weekend luxury",
    body:
      "Three-hour flights from the UAE, full luxury on arrival. Old city wandering, Flame Tower views and a calm pace make Baku one of our favourite recommendations for a long weekend that still feels like a holiday.",
    highlights: [
      "Direct flights from Dubai",
      "Old city and Flame Tower",
      "Luxury hotels by the boulevard",
    ],
    hero: "/images/baku.svg",
    insets: [
      { src: "/images/flights.svg", caption: "Weekend routing" },
      { src: "/images/visa.svg", caption: "Easy e-visa" },
    ],
    imageSide: "left",
    hashtag: "#BakuByTipsAndTricks",
  },
  {
    number: "06",
    eyebrow: "Mountain and wine",
    title: "Georgia — peaks, cellars and quiet luxury",
    body:
      "Tbilisi cobblestones, Kakheti wine estates and Kazbegi panoramas — Georgia rewards slow travel. We pair boutique stays with private drivers, hand-picked tastings and weather-aware mountain itineraries.",
    highlights: [
      "Boutique stays in Tbilisi",
      "Kakheti winery visits",
      "Mountain transfers to Kazbegi",
    ],
    hero: "/images/georgia.svg",
    insets: [
      { src: "/images/excursions.svg", caption: "Private touring" },
      { src: "/images/transport.svg", caption: "Mountain transfers" },
    ],
    imageSide: "right",
    hashtag: "#GeorgiaByTipsAndTricks",
  },
];

const services = [
  { icon: Briefcase, label: "Holiday packages" },
  { icon: Plane, label: "Air ticketing" },
  { icon: Hotel, label: "Hotel bookings" },
  { icon: Stamp, label: "Visa assistance" },
  { icon: Globe2, label: "Corporate travel" },
];

const hashtagStrip = [
  "#DreamTrip",
  "#TravelPlanning",
  "#TipsAndTricksTravel",
  "#LuxuryJourneys",
  "#VacationMood",
];

function Wordmark({ size = "lg" }: { size?: "lg" | "md" | "sm" }) {
  const titleSize =
    size === "lg" ? "text-5xl md:text-6xl" : size === "md" ? "text-3xl" : "text-2xl";
  const subSize = size === "lg" ? "text-xs" : "text-[10px]";
  return (
    <div className="flex flex-col items-center">
      <div
        className="grid h-16 w-16 place-items-center border-2 md:h-20 md:w-20"
        style={{ borderColor: brand.sage }}
      >
        <span
          className="font-serif text-4xl font-semibold md:text-5xl"
          style={{ color: brand.sage }}
        >
          T
        </span>
      </div>
      <div className="mt-3 text-center">
        <h2
          className={`font-serif font-semibold tracking-[0.22em] ${titleSize}`}
          style={{ color: brand.teal }}
        >
          TIPS <span style={{ color: brand.sage }}>&amp;</span> TRICKS
        </h2>
        <div className="mt-2 flex items-center justify-center gap-3">
          <span
            className="h-px w-10"
            style={{ background: brand.gold }}
          />
          <Plus className="h-3 w-3" style={{ color: brand.gold }} strokeWidth={2.5} />
          <span
            className="h-px w-10"
            style={{ background: brand.gold }}
          />
        </div>
        <p
          className={`mt-2 font-semibold uppercase tracking-[0.42em] ${subSize}`}
          style={{ color: brand.teal }}
        >
          Travel
        </p>
      </div>
    </div>
  );
}

function PassportStamp({ label = "Adventure Awaits" }: { label?: string }) {
  return (
    <div
      className="relative grid h-24 w-24 place-items-center rounded-full border-2 text-center"
      style={{ borderColor: brand.sage, color: brand.teal }}
    >
      <div className="flex flex-col items-center px-2">
        <Plane className="h-5 w-5" style={{ color: brand.teal }} strokeWidth={1.6} />
        <span
          className="mt-1 text-[8px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: brand.teal }}
        >
          {label}
        </span>
      </div>
      <span
        className="pointer-events-none absolute inset-0 rounded-full border border-dashed"
        style={{ borderColor: brand.sage }}
      />
    </div>
  );
}

function SpreadFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="relative">
      <div className="mb-3 flex items-center justify-between px-1">
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: brand.muted }}
        >
          {label}
        </span>
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: brand.muted }}
        >
          Tips &amp; Tricks Travel · UAE
        </span>
      </div>
      <div
        className="relative grid overflow-hidden shadow-[0_30px_70px_-30px_rgba(20,55,52,0.35)] md:grid-cols-2"
        style={{ background: brand.paper }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 md:block"
          style={{ background: "rgba(28,74,71,0.12)" }}
        />
        {children}
      </div>
    </div>
  );
}

function DestinationSpread({ spread, index }: { spread: Spread; index: number }) {
  const photo = (
    <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[640px]">
      <Image
        src={spread.hero}
        alt={spread.title}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover"
        priority={index < 2}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(20,55,52,0.05) 0%, rgba(20,55,52,0.35) 100%)",
        }}
      />
      <div className="absolute left-6 top-6 flex items-center gap-2">
        <span
          className="grid h-9 w-9 place-items-center border text-[11px] font-semibold tracking-widest"
          style={{
            borderColor: "rgba(255,255,255,0.6)",
            color: "white",
            background: "rgba(28,74,71,0.35)",
          }}
        >
          {spread.number}
        </span>
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/90"
        >
          {spread.eyebrow}
        </span>
      </div>
    </div>
  );

  const text = (
    <div className="relative flex flex-col justify-between gap-8 p-8 md:p-12">
      <div>
        <div className="flex items-center gap-3">
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.4em]"
            style={{ color: brand.sage }}
          >
            Destination · {spread.number}
          </span>
          <span className="h-px flex-1" style={{ background: brand.gold }} />
        </div>
        <h3
          className="mt-5 font-serif text-3xl leading-tight md:text-4xl"
          style={{ color: brand.teal }}
        >
          {spread.title}
        </h3>
        <p
          className="mt-5 text-sm leading-7 md:text-[15px]"
          style={{ color: brand.ink }}
        >
          {spread.body}
        </p>
        <ul className="mt-6 space-y-2">
          {spread.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-3 text-sm"
              style={{ color: brand.ink }}
            >
              <Sparkles
                className="mt-1 h-3.5 w-3.5 shrink-0"
                style={{ color: brand.gold }}
                strokeWidth={2}
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {spread.insets.map((inset) => (
          <div key={inset.caption} className="group">
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-t-[160px] border"
              style={{ borderColor: brand.sage }}
            >
              <Image
                src={inset.src}
                alt={inset.caption}
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
            <p
              className="mt-2 text-[10px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: brand.muted }}
            >
              {inset.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: "rgba(28,74,71,0.15)" }}>
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.3em]"
          style={{ color: brand.teal }}
        >
          {spread.hashtag}
        </span>
        <Plane className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.5} />
      </div>
    </div>
  );

  return (
    <SpreadFrame label={`Page ${(index + 1) * 2} — ${(index + 1) * 2 + 1}`}>
      {spread.imageSide === "left" ? (
        <>
          {photo}
          {text}
        </>
      ) : (
        <>
          {text}
          {photo}
        </>
      )}
    </SpreadFrame>
  );
}

export default function BrochurePage() {
  return (
    <div className="py-16" style={{ background: brand.cream }}>
      <div className="luxury-container">
        {/* Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.4em]"
            style={{ color: brand.teal }}
          >
            Company brochure · 2026 edition
          </span>
          <h1
            className="mt-4 font-serif text-4xl leading-tight md:text-5xl"
            style={{ color: brand.teal }}
          >
            A quiet look at how we plan luxury journeys.
          </h1>
          <p
            className="mt-4 text-sm leading-7 md:text-base"
            style={{ color: brand.muted }}
          >
            Browse the brochure as a digital spread, or download the printable
            edition for your next planning conversation.
          </p>
        </div>

        {/* Cover spread */}
        <div className="mt-12">
          <SpreadFrame label="Cover">
            {/* Cover left — cream side */}
            <div
              className="relative flex flex-col justify-between gap-10 p-10 md:p-14"
              style={{ background: brand.paper }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                  style={{ color: brand.teal }}
                >
                  Explore · Experience · Enrich
                </span>
                <PassportStamp />
              </div>

              <div>
                <Wordmark size="lg" />
                <div className="mt-10 text-center">
                  <h2
                    className="font-serif text-3xl leading-tight md:text-5xl"
                    style={{ color: brand.teal }}
                  >
                    Dream It.
                    <span style={{ color: brand.sage }}> We Plan It. </span>
                    You Live It.
                  </h2>
                  <p
                    className="mx-auto mt-5 max-w-md text-sm leading-7"
                    style={{ color: brand.ink }}
                  >
                    Your dream destination deserves more than a booking — it
                    deserves a perfectly crafted experience.
                  </p>
                </div>
              </div>

              <div
                className="rounded-sm border px-4 py-3"
                style={{ borderColor: brand.sage }}
              >
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                  {services.map((s) => (
                    <div key={s.label} className="flex items-center gap-2">
                      <s.icon
                        className="h-4 w-4"
                        style={{ color: brand.teal }}
                        strokeWidth={1.6}
                      />
                      <span
                        className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                        style={{ color: brand.teal }}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Cover right — hero photo */}
            <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[640px]">
              <Image
                src="/images/luxury-resort-hero.png"
                alt="Tips & Tricks Travel — signature destinations"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,55,52,0.05) 0%, rgba(20,55,52,0.45) 100%)",
                }}
              />
              <div className="absolute right-6 top-6 flex items-center gap-2 text-white/90">
                <Stamp className="h-4 w-4" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.32em]">
                  Journeys Designed · Memories Crafted
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/80">
                    Edition 01 · 2026
                  </p>
                  <p className="mt-2 font-serif text-2xl leading-tight">
                    Signature destinations for the UAE traveller.
                  </p>
                </div>
                <Plane className="h-5 w-5" strokeWidth={1.4} />
              </div>
            </div>
          </SpreadFrame>
        </div>

        {/* Letter / table of contents spread */}
        <div className="mt-10">
          <SpreadFrame label="Inside this edition">
            <div
              className="flex flex-col justify-between p-10 md:p-14"
              style={{ background: brand.paper }}
            >
              <div>
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                  style={{ color: brand.sage }}
                >
                  A note from the desk
                </span>
                <h3
                  className="mt-4 font-serif text-3xl leading-tight md:text-4xl"
                  style={{ color: brand.teal }}
                >
                  Not all who wander are lost — some are simply booked with Tips &amp; Tricks.
                </h3>
                <p
                  className="mt-5 text-sm leading-7"
                  style={{ color: brand.ink }}
                >
                  This edition is a quiet introduction to how we plan. Inside
                  you&apos;ll find six destinations our concierge desk plans most
                  often for UAE travellers, the services we coordinate end to
                  end, and the easiest way to start a conversation about your
                  next journey.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3">
                {spreads.map((s) => (
                  <div
                    key={s.number}
                    className="flex items-baseline justify-between gap-3 border-b pb-2"
                    style={{ borderColor: "rgba(28,74,71,0.18)" }}
                  >
                    <span
                      className="font-serif text-base"
                      style={{ color: brand.teal }}
                    >
                      {s.title.split("—")[0].trim()}
                    </span>
                    <span
                      className="text-[10px] font-semibold tracking-[0.32em]"
                      style={{ color: brand.muted }}
                    >
                      {s.number}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="relative flex flex-col items-center justify-center gap-8 p-10 md:p-14"
              style={{ background: brand.teal, color: "white" }}
            >
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                style={{ color: brand.sage }}
              >
                Adventure awaits
              </span>
              <PassportStamp label="The World Is Yours" />
              <p className="max-w-sm text-center font-serif text-2xl leading-snug">
                &ldquo;Journeys designed. Memories crafted.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <span className="h-px w-10" style={{ background: brand.gold }} />
                <Plane className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.4} />
                <span className="h-px w-10" style={{ background: brand.gold }} />
              </div>
              <p className="text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-white/80">
                Explore · Experience · Enrich
              </p>
            </div>
          </SpreadFrame>
        </div>

        {/* Destination spreads */}
        <div className="mt-12 space-y-12">
          {spreads.map((spread, i) => (
            <DestinationSpread key={spread.number} spread={spread} index={i} />
          ))}
        </div>

        {/* Closing spread — services + contact */}
        <div className="mt-12">
          <SpreadFrame label="Closing · Services &amp; concierge">
            <div
              className="flex flex-col justify-between p-10 md:p-14"
              style={{ background: brand.paper }}
            >
              <div>
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                  style={{ color: brand.sage }}
                >
                  What we coordinate
                </span>
                <h3
                  className="mt-4 font-serif text-3xl leading-tight md:text-4xl"
                  style={{ color: brand.teal }}
                >
                  One refined travel desk, every detail of the journey.
                </h3>
                <p
                  className="mt-5 text-sm leading-7"
                  style={{ color: brand.ink }}
                >
                  From the first enquiry to the last transfer home, our team
                  handles flights, hotels, visas, cruises, excursions and
                  premium ground movement — quietly, and on time.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { icon: Briefcase, label: "Holiday packages" },
                  { icon: Plane, label: "Air ticketing" },
                  { icon: Hotel, label: "Hotel bookings" },
                  { icon: Stamp, label: "Visa assistance" },
                  { icon: Ship, label: "Cruise planning" },
                  { icon: Globe2, label: "Corporate travel" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="border p-4"
                    style={{ borderColor: brand.sage, background: "white" }}
                  >
                    <s.icon
                      className="h-5 w-5"
                      style={{ color: brand.teal }}
                      strokeWidth={1.5}
                    />
                    <p
                      className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em]"
                      style={{ color: brand.teal }}
                    >
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: "rgba(28,74,71,0.18)" }}
              >
                {hashtagStrip.map((h) => (
                  <span
                    key={h}
                    className="text-[10px] font-semibold uppercase tracking-[0.28em]"
                    style={{ color: brand.muted }}
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="relative flex flex-col justify-between gap-10 p-10 md:p-14"
              style={{ background: brand.tealDeep, color: "white" }}
            >
              <div>
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                  style={{ color: brand.sage }}
                >
                  Start a conversation
                </span>
                <h3 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
                  Let your next journey begin with confidence.
                </h3>
                <p className="mt-5 text-sm leading-7 text-white/75">
                  Share dates, travellers and a sense of the trip — our
                  consultants come back with a tailored proposal, options and
                  clear pricing.
                </p>
              </div>

              <div className="space-y-3 text-sm text-white/85">
                <p className="flex items-center gap-3">
                  <MapPin
                    className="h-4 w-4"
                    style={{ color: brand.gold }}
                    strokeWidth={1.6}
                  />
                  United Arab Emirates
                </p>
                <p className="flex items-center gap-3">
                  <Phone
                    className="h-4 w-4"
                    style={{ color: brand.gold }}
                    strokeWidth={1.6}
                  />
                  +971 00 000 0000
                </p>
                <p className="flex items-center gap-3">
                  <Mail
                    className="h-4 w-4"
                    style={{ color: brand.gold }}
                    strokeWidth={1.6}
                  />
                  concierge@tipsandtricks.ae
                </p>
                <p className="flex items-center gap-3">
                  <Globe2
                    className="h-4 w-4"
                    style={{ color: brand.gold }}
                    strokeWidth={1.6}
                  />
                  @tipsandtricks.travel
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] transition hover:bg-white/10"
                style={{ borderColor: brand.sage, color: "white" }}
              >
                Start planning
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center justify-between pt-2">
                <Wordmark size="sm" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/60">
                  Edition 01 · 2026
                </p>
              </div>
            </div>
          </SpreadFrame>
        </div>

        {/* Footer note */}
        <p
          className="mt-12 text-center text-[11px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: brand.muted }}
        >
          Tips &amp; Tricks Travel · Luxury journeys, planned from the UAE
        </p>
      </div>
    </div>
  );
}
