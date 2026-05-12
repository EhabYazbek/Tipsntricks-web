import { BadgeCheck, Clock3, Gem, Headphones, Plane, Sailboat, Ship, Stamp, TrainFront, Umbrella } from "lucide-react";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/packages", label: "Packages" },
  { href: "/excursions", label: "Excursions" },
  { href: "/visa", label: "Visa" },
  { href: "/cruise", label: "Cruise" },
  { href: "/transportation", label: "Transport" },
  { href: "/flights", label: "Flights" },
  { href: "/contact", label: "Contact" },
];

export const travelCategories = [
  { title: "Luxury Packages", href: "/packages", description: "Private itineraries and premium hotel-led escapes.", image: "/images/maldives.svg", icon: Umbrella },
  { title: "Excursions", href: "/excursions", description: "Curated tours, guides and destination experiences.", image: "/images/excursions.svg", icon: Gem },
  { title: "Visa Services", href: "/visa", description: "Document guidance and application handling support.", image: "/images/visa.svg", icon: Stamp },
  { title: "Cruise", href: "/cruise", description: "Cabins, voyages and add-on concierge planning.", image: "/images/cruise.svg", icon: Ship },
  { title: "Transportation", href: "/transportation", description: "Airport transfers, chauffeurs and private movement.", image: "/images/transport.svg", icon: TrainFront },
  { title: "Flights", href: "/flights", description: "Premium routing, fare options and travel coordination.", image: "/images/flights.svg", icon: Plane },
];

export const whyChooseUs = [
  { title: "UAE-based concierge", description: "Local relationship management for travellers who expect responsive planning.", icon: Headphones },
  { title: "Curated suppliers", description: "Preferred hotels, guides, transport partners and cruise specialists.", icon: BadgeCheck },
  { title: "Time-conscious service", description: "Enquiries are structured so consultants can respond with clarity.", icon: Clock3 },
  { title: "Luxury detail", description: "Elegant itineraries shaped around privacy, comfort and occasion.", icon: Sailboat },
];

export const servicePages = {
  excursions: {
    title: "Luxury Excursions",
    eyebrow: "Private experiences",
    description: "Premium experiences arranged with private timing, elevated transport and concierge coordination for UAE visitors and outbound travellers.",
    image: "/images/excursions.svg",
    points: ["Desert experiences with premium camp options", "Private city tours with licensed guides", "Theme parks and family VIP access", "Yacht experiences and sunset charters", "Helicopter tours and aerial sightseeing", "Private experiences for couples, families and executives"],
  },
  visa: {
    title: "Visa Services for UAE Residents",
    eyebrow: "Documentation support",
    description: "Travel visa support for UAE residents with document checklists, appointment guidance and processing enquiry capture.",
    image: "/images/visa.svg",
    points: ["Schengen visa checklist", "UK visa guidance", "USA visa appointment support", "Japan and Korea travel visa support", "Azerbaijan and CIS visa guidance", "Document review before submission"],
  },
  cruise: {
    title: "Luxury Cruise Packages",
    eyebrow: "Voyages and cabins",
    description: "Cruise holidays shaped around premium cabins, shore excursions, flights, transfers and pre/post-stay concierge planning.",
    image: "/images/cruise.svg",
    points: ["Mediterranean summer cruises", "GCC cruises from regional ports", "Europe river and ocean cruises", "Family cruise packages", "Honeymoon balcony cabins", "Shore excursions and transfers"],
  },
  transportation: {
    title: "Transportation",
    eyebrow: "Seamless movement",
    description: "Premium ground handling for airport arrivals, chauffeur bookings, luxury cars, corporate groups and family travel.",
    image: "/images/transport.svg",
    points: ["Airport transfers with meet and assist", "Hourly chauffeur service", "Luxury cars and executive vans", "Group transport for events", "Corporate transfers and roadshows", "Family-friendly vehicles on request"],
  },
  flights: {
    title: "Flights",
    eyebrow: "Premium routing",
    description: "Flight search and booking support for business, first and carefully routed economy travel.",
    image: "/images/flights.svg",
    points: ["Fare comparison", "Premium cabins", "Multi-city routing", "Schedule coordination"],
  },
};
