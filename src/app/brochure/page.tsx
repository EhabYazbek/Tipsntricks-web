import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Camera,
  CreditCard,
  Globe2,
  Hotel,
  Languages,
  Luggage,
  Mail,
  MapPin,
  Phone,
  Plane,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stamp,
  Sun,
  Wifi,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Company Brochure",
  description:
    "Tips & Tricks Travel — bilingual digital brochure of signature destinations and travel hacks for UAE travellers.",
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
  highlights: { en: string; ar: string }[];
  image: string;
  hashtag: string;
};

const spreads: Spread[] = [
  {
    number: "01",
    eyebrow: { en: "Island sanctuaries", ar: "ملاذات الجزر" },
    title: { en: "Maldives", ar: "جزر المالديف" },
    body: {
      en: "Overwater villas, seaplane transfers and quiet sunrise rides. Honeymoons and anniversaries planned around the calm — every detail of the lagoon arranged with care.",
      ar: "فلل فوق الماء، تنقلات بالطائرة المائية، ولحظات هادئة عند الشروق. نخطط لشهر العسل والذكرى السنوية حول هدوء البحيرة — كل تفصيلة تُرتب بعناية.",
    },
    highlights: [
      { en: "Overwater villas with private decks", ar: "فلل فوق الماء مع تراسات خاصة" },
      { en: "Seaplane & speedboat transfers", ar: "تنقلات بالطائرة المائية والقوارب السريعة" },
      { en: "Private dining & spa rituals", ar: "تجارب طعام خاصة وطقوس سبا" },
    ],
    image: "/images/brochure/maldives.svg",
    hashtag: "#MaldivesByTipsAndTricks",
  },
  {
    number: "02",
    eyebrow: { en: "Skyline & desert", ar: "أفق وصحراء" },
    title: { en: "Dubai", ar: "دبي" },
    body: {
      en: "Home base for our concierge desk. Burj Khalifa suites, desert sundowners, and quiet weekend stays on Palm Jumeirah — planned with local insight.",
      ar: "موطن مكتبنا للخدمات الراقية. أجنحة برج خليفة، أمسيات صحراوية، وإقامات هادئة في نخلة جميرا — مُخططة بمعرفة محلية.",
    },
    highlights: [
      { en: "Burj Khalifa & Downtown suites", ar: "أجنحة برج خليفة ووسط المدينة" },
      { en: "Desert experiences with premium camps", ar: "تجارب صحراوية في مخيمات راقية" },
      { en: "Palm Jumeirah weekend stays", ar: "إقامات نهاية الأسبوع في نخلة جميرا" },
    ],
    image: "/images/brochure/dubai.svg",
    hashtag: "#DubaiByTipsAndTricks",
  },
  {
    number: "03",
    eyebrow: { en: "Grand city escape", ar: "هروب إلى المدينة الكبرى" },
    title: { en: "London", ar: "لندن" },
    body: {
      en: "Mayfair townhouse hotels, West End theatre and private shopping in Knightsbridge — paired with chauffeurs and tables at the right address.",
      ar: "فنادق مايفير الراقية، عروض ويست إند المسرحية، وتسوق خاص في نايتسبريدج — مع سائقين خاصين وحجوزات في أرقى العناوين.",
    },
    highlights: [
      { en: "Mayfair & Knightsbridge hotels", ar: "فنادق مايفير ونايتسبريدج" },
      { en: "Private shopping & theatre", ar: "تسوق خاص وعروض مسرحية" },
      { en: "Chauffeur movement city-wide", ar: "خدمة سائقين خاصين في كل المدينة" },
    ],
    image: "/images/brochure/london.svg",
    hashtag: "#LondonByTipsAndTricks",
  },
  {
    number: "04",
    eyebrow: { en: "Bosphorus heritage", ar: "تراث البوسفور" },
    title: { en: "Istanbul", ar: "إسطنبول" },
    body: {
      en: "Bosphorus-view suites, palace tours led by licensed guides and quiet hammam afternoons. Old and new arranged side by side, at your pace.",
      ar: "أجنحة بإطلالة على البوسفور، جولات في القصور مع مرشدين معتمدين، وأمسيات هادئة في الحمام التركي. القديم والحديث جنبًا إلى جنب وبإيقاعك.",
    },
    highlights: [
      { en: "Bosphorus-view suites", ar: "أجنحة بإطلالة على البوسفور" },
      { en: "Licensed guides for palaces", ar: "مرشدون معتمدون لزيارات القصور" },
      { en: "Private yacht hours on the strait", ar: "ساعات خاصة على يخت في المضيق" },
    ],
    image: "/images/brochure/istanbul.svg",
    hashtag: "#IstanbulByTipsAndTricks",
  },
  {
    number: "05",
    eyebrow: { en: "Seasonal city", ar: "مدينة بكل المواسم" },
    title: { en: "Moscow", ar: "موسكو" },
    body: {
      en: "From Bolshoi evenings to private river dinners, Moscow is curated by season — grand hotels paired with Russian guides and the right car to move between them.",
      ar: "من أمسيات البولشوي إلى عشاءات النهر الخاصة، نُنسّق موسكو حسب الفصول — فنادق فخمة، مرشدون يتحدثون الروسية، وسيارات راقية للتنقل بينها.",
    },
    highlights: [
      { en: "Five-star city hotels", ar: "فنادق خمس نجوم في وسط المدينة" },
      { en: "Bolshoi & museum access", ar: "حضور البولشوي ودخول المتاحف" },
      { en: "Russian-speaking private guides", ar: "مرشدون خاصون يتحدثون الروسية" },
    ],
    image: "/images/brochure/moscow.svg",
    hashtag: "#MoscowByTipsAndTricks",
  },
  {
    number: "06",
    eyebrow: { en: "Premium short break", ar: "عطلة قصيرة فاخرة" },
    title: { en: "Baku", ar: "باكو" },
    body: {
      en: "Three-hour flights from the UAE, full luxury on arrival. Old city wandering, Flame Tower views and a calm pace that suits a long weekend.",
      ar: "ثلاث ساعات طيران من الإمارات، وفخامة كاملة عند الوصول. تجول في المدينة القديمة، إطلالات على أبراج اللهب، وإيقاع هادئ يناسب عطلة نهاية الأسبوع.",
    },
    highlights: [
      { en: "Direct flights from Dubai", ar: "رحلات مباشرة من دبي" },
      { en: "Old city & Flame Tower views", ar: "المدينة القديمة وإطلالات أبراج اللهب" },
      { en: "Luxury hotels by the boulevard", ar: "فنادق راقية على الكورنيش" },
    ],
    image: "/images/brochure/baku.svg",
    hashtag: "#BakuByTipsAndTricks",
  },
  {
    number: "07",
    eyebrow: { en: "Mountain & wine", ar: "جبال وكروم" },
    title: { en: "Georgia", ar: "جورجيا" },
    body: {
      en: "Tbilisi cobblestones, Kakheti wine estates and Kazbegi panoramas. Slow travel through boutique stays, private drivers and weather-aware mountain plans.",
      ar: "أزقة تبليسي، كروم كاخيتي للنبيذ، ومناظر كازبيغي البانورامية. سفر هادئ عبر فنادق بوتيك، سائقين خاصين، وخطط جبلية تراعي الطقس.",
    },
    highlights: [
      { en: "Boutique stays in Tbilisi", ar: "فنادق بوتيك في تبليسي" },
      { en: "Kakheti winery visits", ar: "زيارات لكروم كاخيتي" },
      { en: "Mountain transfers to Kazbegi", ar: "تنقلات جبلية إلى كازبيغي" },
    ],
    image: "/images/brochure/georgia.svg",
    hashtag: "#GeorgiaByTipsAndTricks",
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
      en: "Five tops, three bottoms, one jacket — built around two shoes. Lighter cases, faster transfers, fewer decisions on the road.",
      ar: "خمس قمصان، ثلاثة بناطيل، وجاكيت واحد — حول حذاءين فقط. حقائب أخف، تنقلات أسرع، وقرارات أقل أثناء السفر.",
    },
  },
  {
    icon: Plane,
    title: { en: "Book mornings, fly less tired", ar: "احجز رحلات الصباح" },
    body: {
      en: "Morning departures from DXB and AUH are statistically more on-time. You also land in daylight — better for first impressions and hotel check-in.",
      ar: "رحلات الصباح من دبي وأبوظبي أكثر التزامًا بالمواعيد. كما تصل في وضح النهار — أفضل للانطباع الأول وتسجيل الدخول للفندق.",
    },
  },
  {
    icon: ShieldCheck,
    title: { en: "Apply for visas 30+ days ahead", ar: "تقدّم للتأشيرة قبل 30 يومًا" },
    body: {
      en: "Schengen, UK and USA visa slots fill quickly in peak months. We submit your documents with a checklist so nothing is missed.",
      ar: "مواعيد تأشيرات شنغن والمملكة المتحدة والولايات المتحدة تمتلئ بسرعة. نقدم مستنداتك مع قائمة تحقق كاملة.",
    },
  },
  {
    icon: CreditCard,
    title: { en: "Carry two cards, two currencies", ar: "احمل بطاقتين وعملتين" },
    body: {
      en: "One credit, one debit — on different networks. Pair with a small cash reserve in local currency for taxis, tips and small markets.",
      ar: "بطاقة ائتمان وأخرى مدى — من شبكتين مختلفتين. مع احتياطي نقدي بالعملة المحلية لسيارات الأجرة والإكراميات.",
    },
  },
  {
    icon: Wifi,
    title: { en: "Buy an eSIM before take-off", ar: "اشترِ بطاقة eSIM قبل الإقلاع" },
    body: {
      en: "Activate roaming-free data the moment you land. No SIM swap, no queue at the airport, maps and rideshare ready to go.",
      ar: "فعّل بيانات بدون رسوم تجوال لحظة وصولك. لا تبديل لشريحة، ولا انتظار في المطار — الخرائط والتطبيقات جاهزة فورًا.",
    },
  },
  {
    icon: Sun,
    title: { en: "Reset jet lag with sunlight", ar: "تخلّص من إرهاق السفر بضوء الشمس" },
    body: {
      en: "Twenty minutes of morning daylight on arrival shifts your body clock faster than any pill. Eat at local meal times from day one.",
      ar: "عشرون دقيقة من ضوء الصباح عند الوصول تُعيد ضبط ساعتك البيولوجية أسرع من أي دواء. تناول الطعام بمواعيد محلية من اليوم الأول.",
    },
  },
  {
    icon: Smartphone,
    title: { en: "Save offline maps & docs", ar: "احفظ الخرائط والوثائق دون اتصال" },
    body: {
      en: "Download Google Maps offline for each city, plus PDF copies of passport, visa and hotel vouchers in a single folder.",
      ar: "نزّل خرائط جوجل لكل مدينة، مع نسخ PDF للجواز والتأشيرة وقسائم الفنادق في مجلد واحد.",
    },
  },
  {
    icon: Camera,
    title: { en: "Photograph receipts", ar: "صوّر الفواتير" },
    body: {
      en: "Snap a photo of every receipt and boarding pass. Simpler expense claims, easier returns, and a quiet record of the trip.",
      ar: "التقط صورة لكل فاتورة وبطاقة صعود. مطالبات مصاريف أسهل، إرجاعات أبسط، وسجل هادئ للرحلة.",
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

const hashtagStrip = [
  "#DreamTrip",
  "#TravelPlanning",
  "#TipsAndTricksTravel",
  "#LuxuryJourneys",
  "#VacationMood",
];

function Wordmark({ size = "lg" }: { size?: "lg" | "md" | "sm" }) {
  const titleSize =
    size === "lg" ? "text-4xl md:text-5xl" : size === "md" ? "text-2xl" : "text-xl";
  const subSize = size === "lg" ? "text-[10px]" : "text-[9px]";
  return (
    <div className="flex flex-col items-center">
      <div
        className="grid h-14 w-14 place-items-center border-2 md:h-16 md:w-16"
        style={{ borderColor: brand.sage }}
      >
        <span
          className="font-serif text-3xl font-semibold md:text-4xl"
          style={{ color: brand.sage }}
        >
          T
        </span>
      </div>
      <div className="mt-2 text-center">
        <h2
          className={`font-serif font-semibold tracking-[0.18em] ${titleSize}`}
          style={{ color: brand.teal }}
        >
          TIPS <span style={{ color: brand.sage }}>&amp;</span> TRICKS
        </h2>
        <div className="mt-1.5 flex items-center justify-center gap-2">
          <span className="h-px w-8" style={{ background: brand.gold }} />
          <Plus className="h-2.5 w-2.5" style={{ color: brand.gold }} strokeWidth={2.5} />
          <span className="h-px w-8" style={{ background: brand.gold }} />
        </div>
        <p
          className={`mt-1 font-semibold uppercase tracking-[0.42em] ${subSize}`}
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
      className="relative grid h-20 w-20 place-items-center rounded-full border-2 text-center"
      style={{ borderColor: brand.sage, color: brand.teal }}
    >
      <div className="flex flex-col items-center px-1">
        <Plane className="h-4 w-4" style={{ color: brand.teal }} strokeWidth={1.6} />
        <span
          className="mt-1 text-[7px] font-semibold uppercase tracking-[0.18em]"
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

function BookSpread({
  number,
  spread,
}: {
  number: number;
  spread: Spread;
}) {
  return (
    <div className="relative">
      <div
        className="relative grid grid-cols-2 overflow-hidden shadow-[0_30px_60px_-30px_rgba(20,55,52,0.4)]"
        style={{ background: brand.paper, minHeight: 420 }}
      >
        {/* spine */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-2 left-1/2 z-10 w-px -translate-x-1/2"
          style={{ background: "rgba(28,74,71,0.18)" }}
        />
        {/* Left page — illustration */}
        <div className="relative">
          <Image
            src={spread.image}
            alt={spread.title.en}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 35vw, 50vw"
            className="object-cover"
          />
          <div className="absolute left-3 top-3 flex items-center gap-1.5">
            <span
              className="grid h-6 w-6 place-items-center border text-[9px] font-semibold"
              style={{
                borderColor: "rgba(255,255,255,0.7)",
                color: "white",
                background: "rgba(28,74,71,0.5)",
              }}
            >
              {spread.number}
            </span>
          </div>
        </div>

        {/* Right page — text */}
        <div className="flex flex-col justify-between gap-3 p-4 md:p-5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-[8px] font-semibold uppercase tracking-[0.32em]"
                style={{ color: brand.sage }}
              >
                {spread.eyebrow.en}
              </span>
              <span className="h-px flex-1" style={{ background: brand.gold }} />
            </div>
            <h3
              className="mt-2 font-serif text-xl leading-tight md:text-2xl"
              style={{ color: brand.teal }}
            >
              {spread.title.en}
            </h3>
            <p
              dir="rtl"
              className="font-arabic mt-0.5 text-sm leading-snug"
              style={{ color: brand.sage }}
            >
              {spread.title.ar}
            </p>
            <p
              className="mt-2 text-[10px] leading-snug md:text-[11px]"
              style={{ color: brand.ink }}
            >
              {spread.body.en}
            </p>
            <p
              dir="rtl"
              className="font-arabic mt-1.5 text-[10px] leading-snug md:text-[11px]"
              style={{ color: brand.muted }}
            >
              {spread.body.ar}
            </p>
          </div>

          {/* Inset chips with destination */}
          <div className="grid grid-cols-3 gap-1.5">
            {spread.highlights.map((h, i) => (
              <div
                key={i}
                className="border p-1.5"
                style={{ borderColor: brand.sage, background: "white" }}
              >
                <Sparkles
                  className="h-3 w-3"
                  style={{ color: brand.gold }}
                  strokeWidth={2}
                />
                <p
                  className="mt-1 text-[8px] leading-tight"
                  style={{ color: brand.ink }}
                >
                  {h.en}
                </p>
                <p
                  dir="rtl"
                  className="font-arabic mt-0.5 text-[8px] leading-tight"
                  style={{ color: brand.muted }}
                >
                  {h.ar}
                </p>
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-between border-t pt-1.5"
            style={{ borderColor: "rgba(28,74,71,0.18)" }}
          >
            <span
              className="text-[8px] font-semibold uppercase tracking-[0.24em]"
              style={{ color: brand.teal }}
            >
              {spread.hashtag}
            </span>
            <Plane className="h-3 w-3" style={{ color: brand.gold }} strokeWidth={1.6} />
          </div>
        </div>
      </div>
      <p
        className="mt-2 text-center text-[9px] font-semibold uppercase tracking-[0.32em]"
        style={{ color: brand.muted }}
      >
        Pages {number * 2}–{number * 2 + 1}
      </p>
    </div>
  );
}

function HacksSpread() {
  return (
    <div className="relative">
      <div
        className="relative grid grid-cols-2 overflow-hidden shadow-[0_30px_60px_-30px_rgba(20,55,52,0.4)]"
        style={{ background: brand.paper, minHeight: 420 }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-2 left-1/2 z-10 w-px -translate-x-1/2"
          style={{ background: "rgba(28,74,71,0.18)" }}
        />
        {/* Left page — illustration */}
        <div className="relative">
          <Image
            src="/images/brochure/hacks.svg"
            alt="Travel hacks"
            fill
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="object-cover"
          />
          <div className="absolute left-3 top-3 flex items-center gap-1.5">
            <span
              className="grid h-6 w-6 place-items-center border text-[9px] font-semibold"
              style={{
                borderColor: "rgba(255,255,255,0.7)",
                color: "white",
                background: "rgba(28,74,71,0.5)",
              }}
            >
              08
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/90"
            >
              The Tricks
            </p>
            <p
              className="font-serif text-2xl leading-tight text-white"
            >
              Travel hacks from the desk.
            </p>
            <p
              dir="rtl"
              className="font-arabic mt-1 text-sm leading-snug text-white/85"
            >
              نصائح وحيل من مكتب السفر.
            </p>
          </div>
        </div>

        {/* Right page — hacks list */}
        <div className="flex flex-col justify-between gap-2 p-4 md:p-5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-[8px] font-semibold uppercase tracking-[0.32em]"
                style={{ color: brand.sage }}
              >
                Tips &amp; Tricks · حيل السفر
              </span>
              <span className="h-px flex-1" style={{ background: brand.gold }} />
            </div>
            <h3
              className="mt-2 font-serif text-xl leading-tight"
              style={{ color: brand.teal }}
            >
              The smart traveller&apos;s checklist.
            </h3>
            <p
              dir="rtl"
              className="font-arabic mt-0.5 text-sm leading-snug"
              style={{ color: brand.sage }}
            >
              قائمة المسافر الذكي.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {hacks.map((h, i) => (
              <div
                key={i}
                className="border p-2"
                style={{ borderColor: brand.sage, background: "white" }}
              >
                <div className="flex items-center gap-1.5">
                  <h.icon
                    className="h-3.5 w-3.5"
                    style={{ color: brand.teal }}
                    strokeWidth={1.6}
                  />
                  <p
                    className="text-[9px] font-semibold uppercase tracking-[0.16em]"
                    style={{ color: brand.teal }}
                  >
                    {h.title.en}
                  </p>
                </div>
                <p
                  dir="rtl"
                  className="font-arabic mt-0.5 text-[9px] font-semibold"
                  style={{ color: brand.sage }}
                >
                  {h.title.ar}
                </p>
                <p
                  className="mt-1 text-[8px] leading-snug"
                  style={{ color: brand.ink }}
                >
                  {h.body.en}
                </p>
                <p
                  dir="rtl"
                  className="font-arabic mt-1 text-[8px] leading-snug"
                  style={{ color: brand.muted }}
                >
                  {h.body.ar}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p
        className="mt-2 text-center text-[9px] font-semibold uppercase tracking-[0.32em]"
        style={{ color: brand.muted }}
      >
        Pages 16–17 · Travel Hacks
      </p>
    </div>
  );
}

function CoverBook() {
  return (
    <div className="relative mx-auto" style={{ maxWidth: 360 }}>
      {/* book shadow */}
      <div
        aria-hidden
        className="absolute -inset-3 -z-10 rounded-sm blur-2xl"
        style={{ background: "rgba(20,55,52,0.25)" }}
      />
      <div
        className="relative overflow-hidden border shadow-[0_40px_80px_-30px_rgba(20,55,52,0.55)]"
        style={{ background: brand.paper, borderColor: brand.sage }}
      >
        <div className="relative aspect-[3/4]">
          <Image
            src="/images/brochure/cover.svg"
            alt="Tips & Tricks Travel cover"
            fill
            priority
            sizes="(min-width: 768px) 360px, 70vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(247,242,228,0.85) 0%, rgba(247,242,228,0.15) 35%, rgba(20,55,52,0.55) 100%)",
            }}
          />
          {/* top stamps */}
          <div className="absolute left-4 right-4 top-4 flex items-start justify-between">
            <span
              className="text-[8px] font-semibold uppercase tracking-[0.32em]"
              style={{ color: brand.teal }}
            >
              Explore · Experience · Enrich
            </span>
            <Stamp className="h-4 w-4" style={{ color: brand.teal }} />
          </div>

          {/* center wordmark + title */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center">
            <Wordmark size="md" />
            <h1
              className="mt-6 font-serif text-2xl leading-tight"
              style={{ color: brand.teal }}
            >
              Dream It.
              <span style={{ color: brand.sage }}> We Plan It. </span>
              You Live It.
            </h1>
            <p
              dir="rtl"
              className="font-arabic mt-2 text-base leading-snug"
              style={{ color: brand.teal }}
            >
              احلم بها. نخطّط لها. عشها.
            </p>
          </div>

          {/* bottom edition */}
          <div className="absolute inset-x-0 bottom-4 px-6 text-center">
            <p
              className="text-[9px] font-semibold uppercase tracking-[0.32em] text-white/90"
            >
              Edition 01 · 2026 · UAE
            </p>
            <p
              dir="rtl"
              className="font-arabic mt-1 text-[10px] text-white/80"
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
          <p
            className="mt-4 text-sm leading-7"
            style={{ color: brand.muted }}
          >
            Browse the brochure spread-by-spread — destinations, travel hacks
            and the easiest way to start a conversation about your next journey.
          </p>
        </div>

        {/* Cover — single book centered, like reference */}
        <div className="mt-14">
          <CoverBook />
        </div>

        {/* Spread grid — 2-up like the reference mockup */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.4em]"
                style={{ color: brand.sage }}
              >
                Inside this edition · داخل هذا الإصدار
              </p>
              <h2
                className="mt-1 font-serif text-3xl leading-tight"
                style={{ color: brand.teal }}
              >
                Seven destinations &amp; eight travel hacks.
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

          <div className="grid gap-8 md:grid-cols-2">
            {spreads.map((spread, i) => (
              <BookSpread key={spread.number} number={i + 1} spread={spread} />
            ))}
            <div className="md:col-span-2">
              <HacksSpread />
            </div>
          </div>
        </div>

        {/* Services strip */}
        <div className="mt-16">
          <div
            className="border p-6 md:p-8"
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
            <div className="flex items-center gap-3">
              <span className="h-px w-10" style={{ background: brand.gold }} />
              <Plane className="h-4 w-4" style={{ color: brand.gold }} strokeWidth={1.4} />
              <span className="h-px w-10" style={{ background: brand.gold }} />
            </div>
            <Wordmark size="sm" />
          </div>
        </div>

        {/* hashtag strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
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

        <p
          className="mt-6 text-center text-[11px] font-semibold uppercase tracking-[0.32em]"
          style={{ color: brand.muted }}
        >
          Tips &amp; Tricks Travel · Luxury journeys, planned from the UAE
        </p>
      </div>
    </div>
  );
}
