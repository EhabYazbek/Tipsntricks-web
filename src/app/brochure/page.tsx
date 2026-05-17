import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CreditCard,
  Globe2,
  Hotel,
  Languages,
  Luggage,
  Mail,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Smartphone,
  Stamp,
  Sun,
  Wifi,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company Brochure",
  description:
    "Tips & Tricks Travel — bilingual digital brochure with signature destinations and travel hacks for UAE travellers.",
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
  eyebrow: { en: string; ar: string };
  title: { en: string; ar: string };
  body: { en: string; ar: string };
  image: string;
  hashtag: string;
};

const spreads: Spread[] = [
  {
    number: "01",
    eyebrow: { en: "Skyline & desert", ar: "أفق وصحراء" },
    title: { en: "Dubai", ar: "دبي" },
    body: {
      en: "Home to our concierge desk. Burj Khalifa suites, desert sundowners and quiet weekend stays on Palm Jumeirah.",
      ar: "مقرّ مكتبنا للخدمات الراقية. أجنحة برج خليفة، أمسيات صحراوية، وإقامات هادئة في نخلة جميرا.",
    },
    image: "/images/brochure/photos/dubai.jpg",
    hashtag: "#DubaiByTipsAndTricks",
  },
  {
    number: "02",
    eyebrow: { en: "Island sanctuaries", ar: "ملاذات الجزر" },
    title: { en: "Maldives", ar: "جزر المالديف" },
    body: {
      en: "Overwater villas, seaplane transfers and sunrise dhonis — honeymoons planned around the calm.",
      ar: "فلل فوق الماء، تنقلات بالطائرة المائية، ولحظات هادئة عند الشروق — شهر عسل مُخطَّط حول الهدوء.",
    },
    image: "/images/brochure/photos/maldives.jpg",
    hashtag: "#MaldivesByTipsAndTricks",
  },
  {
    number: "03",
    eyebrow: { en: "City of light", ar: "مدينة النور" },
    title: { en: "Paris", ar: "باريس" },
    body: {
      en: "Right-bank townhouse hotels, Michelin tables and private museum hours — Paris arranged at your pace.",
      ar: "فنادق بوتيك على الضفة اليمنى، مطاعم ميشلان، وساعات متاحف خاصة — باريس على إيقاعك.",
    },
    image: "/images/brochure/photos/paris.jpg",
    hashtag: "#ParisByTipsAndTricks",
  },
  {
    number: "04",
    eyebrow: { en: "Bosphorus heritage", ar: "تراث البوسفور" },
    title: { en: "Istanbul", ar: "إسطنبول" },
    body: {
      en: "Bosphorus-view suites, palace tours led by licensed guides and quiet hammam afternoons.",
      ar: "أجنحة بإطلالة على البوسفور، جولات في القصور مع مرشدين معتمدين، وأمسيات هادئة في الحمام التركي.",
    },
    image: "/images/brochure/photos/istanbul.jpg",
    hashtag: "#IstanbulByTipsAndTricks",
  },
  {
    number: "05",
    eyebrow: { en: "Coast & Renaissance", ar: "ساحل وعصر النهضة" },
    title: { en: "Italy", ar: "إيطاليا" },
    body: {
      en: "Amalfi villas, Tuscan estates and Rome on a slow plan — paired with private drivers and the right tables.",
      ar: "فلل أمالفي، عقارات توسكانا، وروما بإيقاع هادئ — مع سائقين خاصين وأرقى المطاعم.",
    },
    image: "/images/brochure/photos/italy.jpg",
    hashtag: "#ItalyByTipsAndTricks",
  },
  {
    number: "06",
    eyebrow: { en: "Tropical retreat", ar: "ملاذ استوائي" },
    title: { en: "Bali", ar: "بالي" },
    body: {
      en: "Ubud rice-terrace stays, beachfront villas in Seminyak and quiet temple mornings — Bali for two or for the family.",
      ar: "إقامات وسط مدرّجات الأرز في أوبود، فلل على شاطئ سيمنياك، وصباحات هادئة في المعابد — بالي للزوجين أو للعائلة.",
    },
    image: "/images/brochure/photos/bali.jpg",
    hashtag: "#BaliByTipsAndTricks",
  },
];

type Hack = {
  icon: typeof Plane;
  title: { en: string; ar: string };
  body: { en: string; ar: string };
};

const hacks: Hack[] = [
  {
    icon: Luggage,
    title: { en: "Pack a capsule wardrobe", ar: "احزم خزانة كبسولة" },
    body: {
      en: "Five tops, three bottoms, one jacket — built around two shoes. Lighter cases, faster transfers.",
      ar: "خمس قمصان، ثلاثة بناطيل، وجاكيت — حول حذاءين. حقائب أخف وتنقلات أسرع.",
    },
  },
  {
    icon: Plane,
    title: { en: "Book morning flights", ar: "احجز رحلات الصباح" },
    body: {
      en: "Morning departures from DXB and AUH are more on-time. You also land in daylight — better for check-in.",
      ar: "رحلات الصباح من دبي وأبوظبي أكثر التزامًا بالمواعيد، وتصل في النهار.",
    },
  },
  {
    icon: ShieldCheck,
    title: { en: "Apply for visas 30+ days ahead", ar: "تقدّم للتأشيرة قبل 30 يومًا" },
    body: {
      en: "Schengen, UK and USA slots fill quickly in peak months. We submit with a complete checklist.",
      ar: "مواعيد شنغن والمملكة المتحدة والولايات المتحدة تمتلئ بسرعة. نقدّم الطلب مع قائمة مكتملة.",
    },
  },
  {
    icon: CreditCard,
    title: { en: "Two cards, two currencies", ar: "بطاقتان وعملتان" },
    body: {
      en: "One credit, one debit on different networks. Plus a small cash reserve for taxis and tips.",
      ar: "بطاقة ائتمان وأخرى مدى من شبكتين مختلفتين، مع احتياطي نقدي بسيط.",
    },
  },
  {
    icon: Wifi,
    title: { en: "eSIM before take-off", ar: "بطاقة eSIM قبل الإقلاع" },
    body: {
      en: "Roaming-free data the moment you land. No SIM swap, no queue — maps ready instantly.",
      ar: "بيانات بدون تجوال لحظة الوصول. لا تبديل شريحة ولا انتظار.",
    },
  },
  {
    icon: Sun,
    title: { en: "Reset jet lag with sunlight", ar: "اضبط ساعتك بضوء الشمس" },
    body: {
      en: "Twenty minutes of morning daylight shifts your body clock faster than any pill.",
      ar: "عشرون دقيقة من ضوء الصباح تعيد ضبط ساعتك البيولوجية أسرع من أي دواء.",
    },
  },
  {
    icon: Smartphone,
    title: { en: "Save offline maps", ar: "احفظ الخرائط دون اتصال" },
    body: {
      en: "Download Google Maps for each city, plus PDF copies of passport, visa and vouchers.",
      ar: "نزّل خرائط جوجل لكل مدينة، مع نسخ PDF للجواز والتأشيرة.",
    },
  },
  {
    icon: Stamp,
    title: { en: "Photograph receipts", ar: "صوّر الفواتير" },
    body: {
      en: "A photo of every receipt simplifies expense claims and returns later.",
      ar: "صورة لكل فاتورة تُسهّل المطالبات والإرجاعات لاحقًا.",
    },
  },
];

const services = [
  { icon: Briefcase, en: "Holiday packages", ar: "باقات العطلات" },
  { icon: Plane, en: "Air ticketing", ar: "حجز الطيران" },
  { icon: Hotel, en: "Hotel bookings", ar: "حجز الفنادق" },
  { icon: Stamp, en: "Visa assistance", ar: "خدمات التأشيرات" },
  { icon: Globe2, en: "Corporate travel", ar: "سفر الشركات" },
];

function Monogram({ size = 64 }: { size?: number }) {
  return (
    <Image
      src="/images/brochure/monogram.svg"
      alt="Tips & Tricks Travel"
      width={size}
      height={Math.round(size * 1.1)}
      priority
    />
  );
}

function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <Monogram size={small ? 44 : 72} />
      <h2
        className={`mt-3 font-serif font-semibold tracking-[0.22em] ${
          small ? "text-xl" : "text-3xl md:text-4xl"
        }`}
        style={{ color: brand.teal }}
      >
        TIPS <span style={{ color: brand.sage }}>&amp;</span> TRICKS
      </h2>
      <div className="mt-1 flex items-center justify-center gap-2">
        <span className="h-px w-8" style={{ background: brand.gold }} />
        <svg width="6" height="6" viewBox="0 0 6 6">
          <polygon points="3,0 4,2 6,3 4,4 3,6 2,4 0,3 2,2" fill={brand.gold} />
        </svg>
        <span className="h-px w-8" style={{ background: brand.gold }} />
      </div>
      <p
        className={`mt-1 font-semibold uppercase tracking-[0.5em] ${
          small ? "text-[9px]" : "text-[11px]"
        }`}
        style={{ color: brand.teal }}
      >
        Travel
      </p>
    </div>
  );
}

function PassportStamp({ label = "Adventure Awaits" }: { label?: string }) {
  return (
    <div
      className="relative grid h-16 w-16 place-items-center rounded-full border-2"
      style={{ borderColor: brand.sage }}
    >
      <div className="flex flex-col items-center">
        <Plane className="h-3.5 w-3.5" style={{ color: brand.teal }} strokeWidth={1.6} />
        <span
          className="mt-0.5 text-[6px] font-semibold uppercase leading-tight tracking-[0.18em]"
          style={{ color: brand.teal }}
        >
          {label}
        </span>
      </div>
      <span
        className="pointer-events-none absolute inset-1 rounded-full border border-dashed"
        style={{ borderColor: brand.sage }}
      />
    </div>
  );
}

function SpreadCard({ spread, index }: { spread: Spread; index: number }) {
  return (
    <article className="relative">
      <div
        className="relative grid grid-cols-2 overflow-hidden shadow-[0_30px_70px_-30px_rgba(20,55,52,0.4)]"
        style={{ background: brand.paper, minHeight: 520 }}
      >
        {/* spine */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-3 left-1/2 z-10 w-px -translate-x-1/2"
          style={{ background: "rgba(28,74,71,0.18)" }}
        />

        {/* Left page: photo */}
        <div className="relative">
          <Image
            src={spread.image}
            alt={spread.title.en}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover"
            priority={index < 2}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,55,52,0.05) 0%, rgba(20,55,52,0.35) 100%)",
            }}
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span
              className="grid h-7 w-7 place-items-center border text-[10px] font-semibold text-white"
              style={{
                borderColor: "rgba(255,255,255,0.7)",
                background: "rgba(20,55,52,0.5)",
              }}
            >
              {spread.number}
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/90">
              {spread.eyebrow.en}
            </span>
          </div>
          <div className="absolute bottom-4 left-4">
            <Monogram size={28} />
          </div>
        </div>

        {/* Right page: copy */}
        <div className="flex flex-col justify-between gap-5 p-6 md:p-8">
          <div>
            <span
              dir="rtl"
              className="font-arabic block text-[10px] font-semibold tracking-[0.2em]"
              style={{ color: brand.sage }}
            >
              {spread.eyebrow.ar}
            </span>
            <h3
              className="mt-3 font-serif text-4xl leading-none md:text-5xl"
              style={{ color: brand.teal }}
            >
              {spread.title.en}
            </h3>
            <p
              dir="rtl"
              className="font-arabic mt-1 text-2xl leading-none"
              style={{ color: brand.sage }}
            >
              {spread.title.ar}
            </p>

            <div className="mt-5 h-px w-12" style={{ background: brand.gold }} />

            <p
              className="mt-4 text-[12px] leading-6"
              style={{ color: brand.ink }}
            >
              {spread.body.en}
            </p>
            <p
              dir="rtl"
              className="font-arabic mt-2 text-[12px] leading-6"
              style={{ color: brand.muted }}
            >
              {spread.body.ar}
            </p>
          </div>

          {/* Two pill-shaped tall insets, like the reference */}
          <div className="grid grid-cols-2 gap-3">
            <div
              className="relative overflow-hidden rounded-t-[80px] rounded-b-md border"
              style={{ borderColor: brand.sage, aspectRatio: "1 / 1.4" }}
            >
              <Image
                src={spread.image}
                alt=""
                fill
                sizes="20vw"
                className="object-cover"
                style={{ objectPosition: "30% 50%" }}
              />
            </div>
            <div
              className="relative overflow-hidden rounded-t-[80px] rounded-b-md border"
              style={{ borderColor: brand.sage, aspectRatio: "1 / 1.4" }}
            >
              <Image
                src={spread.image}
                alt=""
                fill
                sizes="20vw"
                className="object-cover"
                style={{ objectPosition: "70% 60%" }}
              />
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-3"
            style={{ borderColor: "rgba(28,74,71,0.18)" }}
          >
            <span
              className="text-[9px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: brand.teal }}
            >
              {spread.hashtag}
            </span>
            <span
              className="text-[9px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: brand.muted }}
            >
              {Number(spread.number) * 2}–{Number(spread.number) * 2 + 1}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function HacksCard() {
  return (
    <article className="relative">
      <div
        className="relative grid grid-cols-2 overflow-hidden shadow-[0_30px_70px_-30px_rgba(20,55,52,0.4)]"
        style={{ background: brand.paper, minHeight: 520 }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-3 left-1/2 z-10 w-px -translate-x-1/2"
          style={{ background: "rgba(28,74,71,0.18)" }}
        />

        {/* Left page: stylised title side */}
        <div
          className="relative flex flex-col items-center justify-center gap-6 p-8"
          style={{ background: brand.teal, color: "white" }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em]" style={{ color: brand.sage }}>
            The Tricks
          </span>
          <Monogram size={56} />
          <h3 className="text-center font-serif text-3xl leading-tight md:text-4xl">
            Travel hacks from the desk.
          </h3>
          <p
            dir="rtl"
            className="font-arabic text-center text-base leading-snug"
            style={{ color: brand.sage }}
          >
            نصائح وحيل السفر من مكتبنا.
          </p>
          <div className="flex items-center gap-3">
            <span className="h-px w-10" style={{ background: brand.gold }} />
            <Plane className="h-3.5 w-3.5" style={{ color: brand.gold }} strokeWidth={1.4} />
            <span className="h-px w-10" style={{ background: brand.gold }} />
          </div>
          <PassportStamp label="Smart Traveller" />
        </div>

        {/* Right page: hack list */}
        <div className="grid grid-cols-2 gap-3 p-6 md:p-7">
          {hacks.map((h, i) => (
            <div
              key={i}
              className="border bg-white p-3"
              style={{ borderColor: brand.sage }}
            >
              <div className="flex items-center gap-2">
                <h.icon
                  className="h-4 w-4"
                  style={{ color: brand.teal }}
                  strokeWidth={1.5}
                />
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                  style={{ color: brand.teal }}
                >
                  {h.title.en}
                </p>
              </div>
              <p
                dir="rtl"
                className="font-arabic mt-1 text-[10px] font-semibold"
                style={{ color: brand.sage }}
              >
                {h.title.ar}
              </p>
              <p
                className="mt-1.5 text-[9.5px] leading-snug"
                style={{ color: brand.ink }}
              >
                {h.body.en}
              </p>
              <p
                dir="rtl"
                className="font-arabic mt-1 text-[9.5px] leading-snug"
                style={{ color: brand.muted }}
              >
                {h.body.ar}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function CoverBook() {
  return (
    <div className="relative mx-auto" style={{ maxWidth: 380 }}>
      <div
        aria-hidden
        className="absolute -inset-3 -z-10 rounded-sm blur-2xl"
        style={{ background: "rgba(20,55,52,0.3)" }}
      />
      <div
        className="relative overflow-hidden border shadow-[0_50px_90px_-30px_rgba(20,55,52,0.55)]"
        style={{ background: brand.paper, borderColor: brand.sage }}
      >
        <div className="relative aspect-[3/4]">
          <Image
            src="/images/brochure/photos/dubai.jpg"
            alt="Tips & Tricks Travel cover"
            fill
            priority
            sizes="(min-width: 768px) 380px, 80vw"
            className="object-cover"
            style={{ objectPosition: "50% 60%" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(247,242,228,0.92) 0%, rgba(247,242,228,0.25) 38%, rgba(20,55,52,0.45) 100%)",
            }}
          />
          <div className="absolute left-5 right-5 top-5 flex items-start justify-between">
            <span
              className="text-[8px] font-semibold uppercase tracking-[0.32em]"
              style={{ color: brand.teal }}
            >
              Explore · Experience · Enrich
            </span>
            <Stamp className="h-4 w-4" style={{ color: brand.teal }} />
          </div>

          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center">
            <Wordmark />
            <h1
              className="mt-6 font-serif text-2xl leading-tight md:text-3xl"
              style={{ color: brand.teal }}
            >
              Dream It.
              <span style={{ color: brand.sage }}> We Plan It. </span>
              You Live It.
            </h1>
            <p
              dir="rtl"
              className="font-arabic mt-2 text-lg leading-snug"
              style={{ color: brand.teal }}
            >
              احلم بها. نخطّط لها. عشها.
            </p>
          </div>

          <div className="absolute inset-x-0 bottom-5 px-6 text-center">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-white/95">
              Edition 01 · 2026 · UAE
            </p>
            <p
              dir="rtl"
              className="font-arabic mt-1 text-[10px] text-white/85"
            >
              الإصدار الأول · ٢٠٢٦ · الإمارات
            </p>
          </div>
        </div>
      </div>
    </div>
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
            Company brochure · 2026 edition · بالعربية والإنجليزية
          </span>
          <h1
            className="mt-4 font-serif text-4xl leading-tight md:text-5xl"
            style={{ color: brand.teal }}
          >
            A quiet look at how we plan luxury journeys.
          </h1>
          <p
            dir="rtl"
            className="font-arabic mt-3 text-2xl leading-snug md:text-3xl"
            style={{ color: brand.sage }}
          >
            نظرة هادئة على كيفية تخطيطنا للرحلات الفاخرة.
          </p>
        </div>

        {/* Cover */}
        <div className="mt-14">
          <CoverBook />
        </div>

        {/* Inside section header */}
        <div className="mt-16 mb-8 flex items-end justify-between gap-6">
          <div>
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.4em]"
              style={{ color: brand.sage }}
            >
              Inside this edition · داخل هذا الإصدار
            </p>
            <h2
              className="mt-2 font-serif text-3xl leading-tight"
              style={{ color: brand.teal }}
            >
              Six destinations &amp; eight travel hacks.
            </h2>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="h-px w-12" style={{ background: brand.gold }} />
            <Languages className="h-4 w-4" style={{ color: brand.teal }} />
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.3em]"
              style={{ color: brand.teal }}
            >
              EN · AR
            </span>
          </div>
        </div>

        {/* 2-up book-spread grid */}
        <div className="grid gap-10 md:grid-cols-2">
          {spreads.map((spread, i) => (
            <SpreadCard key={spread.number} spread={spread} index={i} />
          ))}
          <div className="md:col-span-2">
            <HacksCard />
          </div>
        </div>

        {/* Services strip */}
        <div className="mt-16">
          <div
            className="border p-7 md:p-8"
            style={{ borderColor: brand.sage, background: brand.paper }}
          >
            <div className="text-center">
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                style={{ color: brand.sage }}
              >
                One refined travel desk · مكتب سفر واحد متكامل
              </p>
              <h3
                className="mt-2 font-serif text-2xl"
                style={{ color: brand.teal }}
              >
                What we coordinate end-to-end.
              </h3>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {services.map((s) => (
                <div
                  key={s.en}
                  className="border bg-white p-4 text-center"
                  style={{ borderColor: brand.sage }}
                >
                  <s.icon
                    className="mx-auto h-5 w-5"
                    style={{ color: brand.teal }}
                    strokeWidth={1.5}
                  />
                  <p
                    className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: brand.teal }}
                  >
                    {s.en}
                  </p>
                  <p
                    dir="rtl"
                    className="font-arabic mt-0.5 text-[11px]"
                    style={{ color: brand.muted }}
                  >
                    {s.ar}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Closing CTA */}
        <div
          className="mt-12 grid gap-0 overflow-hidden md:grid-cols-[1.1fr_0.9fr]"
          style={{ background: brand.tealDeep, color: "white" }}
        >
          <div className="p-8 md:p-12">
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.4em]"
              style={{ color: brand.sage }}
            >
              Start a conversation · ابدأ المحادثة
            </p>
            <h3 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
              Let your next journey begin with confidence.
            </h3>
            <p
              dir="rtl"
              className="font-arabic mt-2 text-xl leading-snug"
              style={{ color: brand.sage }}
            >
              لتبدأ رحلتك القادمة بثقة.
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
              Share dates, travellers and a sense of the trip — our consultants
              come back with a tailored proposal, options and clear pricing.
            </p>

            <div className="mt-6 space-y-2 text-sm text-white/85">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.6} />
                United Arab Emirates · الإمارات
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.6} />
                +971 00 000 0000
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.6} />
                concierge@tipsandtricks.ae
              </p>
              <p className="flex items-center gap-3">
                <Globe2 className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.6} />
                @tipsandtricks.travel
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center justify-center gap-2 border px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] transition hover:bg-white/10"
              style={{ borderColor: brand.sage, color: "white" }}
            >
              Start planning
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            className="flex flex-col items-center justify-center gap-6 p-8 md:p-12"
            style={{ background: brand.teal }}
          >
            <PassportStamp label="The World Is Yours" />
            <p className="max-w-xs text-center font-serif text-xl leading-snug text-white">
              &ldquo;Journeys designed. Memories crafted.&rdquo;
            </p>
            <p
              dir="rtl"
              className="font-arabic max-w-xs text-center text-base leading-snug"
              style={{ color: brand.sage }}
            >
              «رحلات مُصمَّمة. ذكريات تُصنع.»
            </p>
            <Wordmark small />
          </div>
        </div>

        <p
          className="mt-10 text-center text-[11px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: brand.muted }}
        >
          Tips &amp; Tricks Travel · Luxury journeys, planned from the UAE
        </p>
      </div>
    </div>
  );
}
