interface SectionTitleProps {
  en: string;
  ja: string;
  light?: boolean;
}

export default function SectionTitle({ en, ja, light }: SectionTitleProps) {
  return (
    <div className="mb-12">
      <p
        className={`font-display text-xs uppercase tracking-[0.3em] mb-3 ${
          light ? "text-accent" : "text-accent"
        }`}
      >
        {en}
      </p>
      <h2
        className={`font-serif text-3xl md:text-4xl leading-snug ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {ja}
      </h2>
    </div>
  );
}
