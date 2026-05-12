import { Gem, Plane, Ship, Stamp, TrainFront, Umbrella } from "lucide-react";

export const services = [
  {
    title: "Luxury Packages",
    href: "/packages",
    description: "Private itineraries and premium hotel-led escapes.",
    image: "/images/maldives.svg",
    icon: Umbrella,
  },
  {
    title: "Excursions",
    href: "/excursions",
    description: "Curated tours, guides and destination experiences.",
    image: "/images/excursions.svg",
    icon: Gem,
  },
  {
    title: "Visa Services",
    href: "/visa",
    description: "Document guidance and application handling support.",
    image: "/images/visa.svg",
    icon: Stamp,
  },
  {
    title: "Cruise",
    href: "/cruise",
    description: "Cabins, voyages and add-on concierge planning.",
    image: "/images/cruise.svg",
    icon: Ship,
  },
  {
    title: "Transportation",
    href: "/transportation",
    description: "Airport transfers, chauffeurs and private movement.",
    image: "/images/transport.svg",
    icon: TrainFront,
  },
  {
    title: "Flights",
    href: "/flights",
    description: "Premium routing, fare options and travel coordination.",
    image: "/images/flights.svg",
    icon: Plane,
  },
];
