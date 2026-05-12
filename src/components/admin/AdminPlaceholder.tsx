import Link from "next/link";
import { AlertTriangle, LockKeyhole } from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/suppliers", label: "Suppliers" },
];

type AdminPlaceholderProps = {
  title: string;
  description: string;
  panels: {
    title: string;
    description: string;
  }[];
};

export function AdminPlaceholder({ title, description, panels }: AdminPlaceholderProps) {
  return (
    <section className="luxury-container py-16">
      <div className="mb-8 border border-gold/60 bg-[#fff8e6] p-5 text-charcoal">
        <div className="flex gap-3">
          <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-burgundy" />
          <div>
            <p className="font-semibold text-maroon">Authentication coming soon</p>
            <p className="mt-1 text-sm leading-6 text-muted-brown">
              These admin pages are placeholders for future protected operations.
              Do not connect live supplier credentials or booking actions until authentication and authorization are implemented.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit border border-taupe bg-white p-5">
          <div className="mb-5 flex items-center gap-3 text-maroon">
            <LockKeyhole className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em]">Admin</span>
          </div>
          <nav className="grid gap-2">
            {adminLinks.map((item) => (
              <Link key={item.href} href={item.href} className="border border-taupe/70 px-4 py-3 text-sm font-medium text-muted-brown transition hover:border-gold hover:text-maroon">
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-burgundy">Operations preview</p>
          <h1 className="mt-3 font-serif text-5xl leading-tight text-maroon">{title}</h1>
          <p className="mt-5 max-w-3xl leading-7 text-muted-brown">{description}</p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {panels.map((panel) => (
              <div key={panel.title} className="border border-taupe bg-white p-6 shadow-sm">
                <h2 className="font-serif text-3xl text-maroon">{panel.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-brown">{panel.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
