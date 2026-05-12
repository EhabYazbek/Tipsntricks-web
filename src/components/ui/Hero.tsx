import { ArrowRight, Sparkles } from "lucide-react";

import { AnimatedReveal } from "@/components/ui/AnimatedReveal";
import { Button } from "@/components/ui/Button";
import { SearchForm } from "@/components/ui/SearchForm";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-88px)] overflow-hidden bg-charcoal text-white">
      <div
        className="absolute inset-0 slow-reveal bg-cover bg-center"
        style={{ backgroundImage: "url('/images/luxury-resort-hero.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/72 to-charcoal/12" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/74 via-transparent to-charcoal/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />

      <div className="luxury-container relative z-10 grid min-h-[calc(100svh-88px)] items-center gap-12 py-20 lg:grid-cols-[0.95fr_0.78fr]">
        <AnimatedReveal className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 border border-gold/50 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold backdrop-blur">
            <Sparkles className="h-4 w-4" />
            Tips & Tricks Travel Agency
          </p>
          <h1 className="font-serif text-5xl leading-[0.95] text-white drop-shadow-2xl sm:text-7xl lg:text-8xl">
            Curated luxury journeys from the UAE.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82">
            Boutique holiday planning, flights, visas, cruises, excursions and
            private transportation shaped with concierge-level detail.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="/packages">Explore Packages</Button>
            <Button href="/contact" variant="outline">
              Speak to Concierge <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.12} className="self-end lg:pb-10">
          <div className="border border-white/18 bg-white/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Smart travel search
            </p>
            <SearchForm className="mt-5 border-white/15 bg-white/95 shadow-none" />
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
