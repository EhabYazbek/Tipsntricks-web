import Image from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="bg-maroon text-white">
      <div className="luxury-container grid gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">{eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl leading-8 text-white/76">{description}</p>
        </div>
        <div className="relative min-h-[330px] overflow-hidden border border-white/15">
          <Image src={image} alt="" fill className="object-cover" priority sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
