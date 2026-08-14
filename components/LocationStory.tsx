import Image from 'next/image';
import Link from 'next/link';
import type { LocationStory as LocationStoryType } from '@/data/locations';

export default function LocationStory({
  location,
  variant = 'strip'
}: {
  location: LocationStoryType;
  variant?: 'strip' | 'grid';
}) {
  const width = variant === 'strip' ? 'w-[78vw] sm:w-[46vw] lg:w-[32vw] shrink-0' : 'w-full';
  const height = variant === 'strip' ? 'h-[62vh] min-h-[420px]' : 'h-[70vh] min-h-[440px]';

  return (
    <Link
      href={`/the-rift#${location.slug}`}
      className={`img-zoom relative ${width} ${height} bg-ink block group`}
    >
      <Image
        src={location.image}
        alt={`${location.name}, ${location.county}`}
        fill
        className="object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-500"
        sizes="(min-width: 1024px) 32vw, 78vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <p className="eyebrow text-gold-soft mb-2">{location.county}</p>
        <h3 className="font-display text-ivory text-4xl md:text-5xl leading-none">{location.name}</h3>
        <p className="font-body text-ivory/70 text-sm mt-4 max-w-xs">{location.dek}</p>
      </div>
    </Link>
  );
}
