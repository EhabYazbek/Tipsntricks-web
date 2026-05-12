import Link from "next/link";
import { Globe2, Mail, MapPin, Phone } from "lucide-react";

import { navigation } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-taupe bg-[#211818] text-white">
      <div className="luxury-container grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <h2 className="font-serif text-4xl text-gold">Tips & Tricks</h2>
          <p className="mt-4 max-w-md leading-7 text-white/70">
            A UAE luxury travel agency for bespoke holidays, premium logistics,
            private excursions and concierge-level planning.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Explore</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {navigation.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/72 transition hover:text-gold">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Concierge</h3>
          <div className="mt-5 space-y-4 text-sm text-white/72">
            <p className="flex gap-3"><MapPin className="h-5 w-5 text-gold" /> United Arab Emirates</p>
            <p className="flex gap-3"><Phone className="h-5 w-5 text-gold" /> +971 00 000 0000</p>
            <p className="flex gap-3"><Mail className="h-5 w-5 text-gold" /> concierge@tipsandtricks.ae</p>
            <p className="flex gap-3"><Globe2 className="h-5 w-5 text-gold" /> @tipsandtricks.travel</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="luxury-container text-sm text-white/52">© 2026 Tips & Tricks Luxury Travel. All rights reserved.</div>
      </div>
    </footer>
  );
}
