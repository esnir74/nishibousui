import Image from "next/image";

interface PageHeroProps {
  title: string;
  en: string;
  image: string;
  breadcrumb?: string;
}

export default function PageHero({ title, en, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-soot/60" />
      <div className="relative max-w-content mx-auto px-6 pb-10 w-full">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-2">
          {en}
        </p>
        <h1 className="font-serif text-3xl md:text-4xl text-white">{title}</h1>
        {breadcrumb && (
          <p className="text-white/50 text-xs mt-2 font-display">
            HOME &gt; {breadcrumb}
          </p>
        )}
      </div>
    </section>
  );
}
