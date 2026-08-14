import type { Metadata } from 'next';
import Image from 'next/image';
import LocationStory from '@/components/LocationStory';
import { locations } from '@/data/locations';

export const metadata: Metadata = {
  title: 'The Rift',
  description: "The people, places and politics of Kenya's Rift Valley — a documentary storytelling project."
};

export default function TheRiftPage() {
  return (
    <div>
      <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden bg-ink">
        <Image
          src="/images/rift/escarpment-panorama.jpg"
          alt="Escarpment and farmland across the Rift Valley"
          fill
          priority
          className="object-cover opacity-70"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/50" />
        <div className="relative z-10 h-full max-w-editorial mx-auto px-6 md:px-10 flex flex-col justify-end pb-16">
          <p className="eyebrow text-gold-soft mb-5">A Documentary Storytelling Project</p>
          <h1 className="font-display text-ivory text-5xl sm:text-6xl md:text-7xl leading-[0.98] max-w-3xl">
            The Real Rift
          </h1>
          <p className="font-display italic text-ivory/85 text-2xl sm:text-3xl mt-6 max-w-xl">
            The people. The places. The politics. The culture. The stories.
          </p>
        </div>
      </section>

      <section className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-20">
        <p className="font-body text-stone text-lg max-w-2xl">
          The Rift Valley is often reduced to a single storyline — land, or politics, or drought.
          This project sits longer with each county than a news cycle allows, documenting the people
          and communities who live the story rather than narrate it. Select a county to begin.
        </p>
      </section>

      <section className="max-w-editorial mx-auto px-6 md:px-10 pb-24 md:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {locations.map((location) => (
            <div key={location.slug} id={location.slug}>
              <LocationStory location={location} variant="grid" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
