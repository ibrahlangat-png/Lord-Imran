import Link from 'next/link';
import { locations } from '@/data/locations';
import LocationStory from './LocationStory';

export default function RealRiftStrip() {
  return (
    <section className="bg-ink py-20 md:py-28">
      <div className="max-w-editorial mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <p className="eyebrow text-gold-soft mb-4">The Real Rift</p>
          <h2 className="font-display text-ivory text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-2xl">
            The people. The places. The politics. The culture. The stories.
          </h2>
        </div>
        <Link href="/the-rift" className="eyebrow link-reveal text-ivory shrink-0">
          Enter The Rift &rarr;
        </Link>
      </div>

      <div
        className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-none px-6 md:px-10 pb-4 snap-x snap-mandatory"
        role="region"
        aria-label="Scrollable list of Rift Valley locations"
      >
        {locations.map((location) => (
          <div key={location.slug} className="snap-start">
            <LocationStory location={location} variant="strip" />
          </div>
        ))}
      </div>
      <p className="eyebrow text-ivory/30 max-w-editorial mx-auto px-6 md:px-10 mt-6">
        Scroll to explore &middot; {locations.length} counties documented
      </p>
    </section>
  );
}
