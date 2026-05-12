import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";

import type { PackageItem } from "@/data/packages";

export function PackageCard({ item }: { item: PackageItem }) {
  return (
    <article className="group overflow-hidden border border-taupe/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/packages/${item.slug}`} className="block">
        <div className="relative aspect-[1.15/1] overflow-hidden">
          <Image src={item.image} alt={item.title} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
          <div className="absolute left-4 top-4 bg-maroon px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            {item.category}
          </div>
        </div>
      </Link>
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-muted-brown">
          <MapPin className="h-4 w-4 text-gold" />
          {item.destination}
        </div>
        <div className="mt-2 flex items-center gap-2 text-sm text-muted-brown">
          <Clock className="h-4 w-4 text-gold" />
          {item.duration} · {item.travelType}
        </div>
        <h3 className="mt-3 font-serif text-3xl leading-tight text-maroon">
          <Link href={`/packages/${item.slug}`}>{item.title}</Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted-brown">{item.summary}</p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-taupe/70 pt-5">
          <span className="font-semibold text-charcoal">{item.price}</span>
          <Link href={`/packages/${item.slug}`} className="text-sm font-semibold uppercase tracking-[0.18em] text-burgundy">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
