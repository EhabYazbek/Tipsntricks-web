import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ServiceCard({ href, title, description, icon: Icon }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group block border border-taupe bg-ivory p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
    >
      <div className="flex items-start justify-between gap-5">
        <Icon className="h-8 w-8 text-burgundy" strokeWidth={1.6} />
        <ArrowUpRight className="h-5 w-5 text-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" />
      </div>
      <h3 className="mt-7 font-serif text-3xl leading-tight text-maroon">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-brown">{description}</p>
    </Link>
  );
}
