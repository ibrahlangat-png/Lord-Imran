import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-ink">
      <Image
        src="/images/hero/rift-valley-at-dusk.jpg"
        alt="A wide Rift Valley landscape at dusk, hills folding into haze"
        fill
        priority
        className="object-cover opacity-70"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40" />

      <div className="relative z-10 h-full max-w-editorial mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <p className="eyebrow text-gold-soft mb-6">Storyteller &middot; Communications Strategist &middot; Kenya / Africa</p>

        <h1 className="font-display text-ivory leading-[0.95]">
          <span className="block text-[15vw] sm:text-[9vw] md:text-[6.4vw]">LORD IMRAN</span>
        </h1>

        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-ivory/20 pt-8">
          <p className="font-display italic text-ivory/90 text-2xl sm:text-3xl md:text-4xl max-w-xl leading-tight">
            I observe. I decode. I tell the story.
          </p>
          <a
            href="#featured-story"
            className="eyebrow link-reveal text-ivory shrink-0"
          >
            Begin reading &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
