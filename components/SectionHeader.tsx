export default function SectionHeader({
  eyebrow,
  title,
  dek,
  align = 'left'
}: {
  eyebrow?: string;
  title: string;
  dek?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <p className="eyebrow text-gold mb-4">{eyebrow}</p>
      )}
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-ink">
        {title}
      </h2>
      {dek && (
        <p className={`font-body text-stone text-base sm:text-lg mt-5 max-w-xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {dek}
        </p>
      )}
    </div>
  );
}
