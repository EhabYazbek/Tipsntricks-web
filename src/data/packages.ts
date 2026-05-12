export type PackageItem = {
  slug: string;
  title: string;
  destination: string;
  duration: string;
  price: string;
  budget: string;
  travelType: string;
  category: string;
  image: string;
  featured?: boolean;
  summary: string;
  included: string[];
  highlights: string[];
  itinerary: string[];
  terms: string[];
};

export const packages: PackageItem[] = [
  {
    slug: "moscow-eid-escape",
    title: "Moscow Eid Escape",
    destination: "Moscow, Russia",
    duration: "5 days / 4 nights",
    price: "From AED 6,850",
    budget: "AED 5,000 - 8,000",
    travelType: "Eid Holiday",
    category: "City Luxury",
    image: "/images/moscow.svg",
    featured: true,
    summary:
      "A polished Eid break with grand hotels, private transfers, Red Square discovery and elegant dining reservations.",
    included: ["4-star or 5-star hotel stay", "Daily breakfast", "Airport transfers", "Private city tour", "Visa guidance"],
    highlights: ["Red Square and Kremlin views", "Luxury hotel options", "Private guide", "Eid-friendly pacing"],
    itinerary: ["Arrival and private transfer", "Red Square, Kremlin exterior and GUM", "Moscow metro art tour and river views", "Leisure day with optional shopping", "Departure assistance"],
    terms: ["Rates are subject to availability at confirmation.", "Visa approval is subject to embassy decision.", "Peak Eid supplements may apply.", "Final itinerary can be tailored before booking."],
  },
  {
    slug: "london-luxury-getaway",
    title: "London Luxury Getaway",
    destination: "London, United Kingdom",
    duration: "6 days / 5 nights",
    price: "From AED 11,900",
    budget: "AED 10,000+",
    travelType: "Luxury City",
    category: "Urban Escape",
    image: "/images/london.svg",
    featured: true,
    summary:
      "A refined London stay with Mayfair-style hotel options, chauffeur airport transfers and private shopping support.",
    included: ["Premium hotel stay", "Daily breakfast", "Return airport transfers", "Private panoramic tour", "Concierge reservations"],
    highlights: ["West End and Mayfair access", "Private shopping support", "Luxury transfers", "Family upgrades available"],
    itinerary: ["Arrival in London", "Royal London and Westminster tour", "Shopping and afternoon tea", "Museum or football experience", "Free day for concierge bookings", "Departure"],
    terms: ["UK visa support is advisory and not a guarantee.", "Hotel city taxes and extras may be payable locally.", "Theatre, dining and event tickets are quoted separately.", "Package pricing changes by season."],
  },
  {
    slug: "baku-premium-holiday",
    title: "Baku Premium Holiday",
    destination: "Baku, Azerbaijan",
    duration: "4 days / 3 nights",
    price: "From AED 3,950",
    budget: "AED 3,000 - 5,000",
    travelType: "Short Break",
    category: "Premium Weekend",
    image: "/images/baku.svg",
    featured: true,
    summary:
      "A stylish short escape to Baku with premium hotels, Old City charm, mountain landscapes and private transfers.",
    included: ["Hotel accommodation", "Breakfast", "Airport transfers", "Baku city tour", "Gabala or Absheron option"],
    highlights: ["Old City walk", "Flame Towers skyline", "Private transfers", "Great for long weekends"],
    itinerary: ["Arrival and hotel check-in", "Old City, Boulevard and Flame Towers", "Absheron or Gabala private excursion", "Departure transfer"],
    terms: ["Excursion routing depends on weather and season.", "Flight tickets can be added on request.", "Hotel early check-in is subject to availability.", "Rates are based on double occupancy."],
  },
  {
    slug: "maldives-island-retreat",
    title: "Maldives Island Retreat",
    destination: "Maldives",
    duration: "5 days / 4 nights",
    price: "From AED 9,900",
    budget: "AED 8,000 - 10,000",
    travelType: "Island Retreat",
    category: "Beach Luxury",
    image: "/images/maldives.svg",
    featured: true,
    summary:
      "A serene island retreat with villa options, speedboat or seaplane transfers and honeymoon-ready upgrades.",
    included: ["Resort villa stay", "Meal plan options", "Airport meet and assist", "Speedboat or seaplane transfer", "Honeymoon setup on request"],
    highlights: ["Beach and overwater villas", "Crystal lagoon setting", "Couple and family options", "Wellness upgrades"],
    itinerary: ["Arrival in Male and resort transfer", "Island leisure and ocean dining", "Water activities or spa day", "Private beach time", "Departure transfer"],
    terms: ["Transfer type depends on resort location.", "Green tax and resort extras may apply.", "Seaplane flights operate during daylight hours.", "Meal plan upgrades are quoted separately."],
  },
  {
    slug: "istanbul-city-escape",
    title: "Istanbul City Escape",
    destination: "Istanbul, Turkiye",
    duration: "5 days / 4 nights",
    price: "From AED 4,650",
    budget: "AED 3,000 - 5,000",
    travelType: "Culture",
    category: "City Culture",
    image: "/images/istanbul.svg",
    summary:
      "A characterful Istanbul itinerary with Bosphorus views, heritage sites, private guiding and boutique hotel options.",
    included: ["Hotel stay with breakfast", "Airport transfers", "Old City tour", "Bosphorus cruise", "Travel consultation"],
    highlights: ["Bosphorus cruise", "Hagia Sophia area", "Grand Bazaar", "Boutique hotel options"],
    itinerary: ["Arrival and transfer", "Sultanahmet heritage tour", "Bosphorus and Asian side", "Shopping and leisure", "Departure"],
    terms: ["Museum entry tickets may be separate.", "Private yacht upgrades are available on request.", "Traffic may affect transfer timing.", "Final sequence can change by operating days."],
  },
  {
    slug: "georgia-mountain-break",
    title: "Georgia Mountain Break",
    destination: "Tbilisi & Kazbegi, Georgia",
    duration: "6 days / 5 nights",
    price: "From AED 4,250",
    budget: "AED 3,000 - 5,000",
    travelType: "Mountain Break",
    category: "Nature Escape",
    image: "/images/georgia.svg",
    summary:
      "A scenic Georgia break pairing Tbilisi charm with Kazbegi mountain views, private touring and cozy stays.",
    included: ["Hotel accommodation", "Breakfast", "Private airport transfers", "Tbilisi city tour", "Kazbegi mountain excursion"],
    highlights: ["Caucasus mountain views", "Tbilisi old town", "Private driver-guide", "Family-friendly pace"],
    itinerary: ["Arrival in Tbilisi", "Old town and Narikala views", "Mtskheta and local dining", "Kazbegi mountain route", "Leisure and shopping", "Departure"],
    terms: ["Mountain routes depend on road and weather conditions.", "Room upgrades are subject to availability.", "Meals outside inclusions are payable separately.", "Travel insurance is recommended."],
  },
];
