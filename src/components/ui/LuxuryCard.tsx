import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type LuxuryCardProps = {
  href: string;
  title: string;
  description: string;
  image: string;
};

export function LuxuryCard({ href, title, description, image }: LuxuryCardProps) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden border border-taupe/80 bg-ivory shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl text-maroon">{title}</h3>
          <ArrowUpRight className="mt-1 h-5 w-5 text-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-brown">{description}</p>
      </div>
    </Link>
  );
}
