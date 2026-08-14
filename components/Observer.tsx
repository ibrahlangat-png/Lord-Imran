import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';

// "The Observer" is the section that puts a person behind the publication.
// Keep copy factual and unembellished — no invented credentials, awards or
// clients. Edit the bio paragraph and portrait in public/images/about/.
export default function Observer() {
  return (
    <section className="bg-charcoal text-ivory">
      <div className="max-w-editorial mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative aspect-[4/5] bg-ink img-zoom">
              <Image
                src="/images/about/portrait.jpg"
                alt="Editorial portrait placeholder for Lord Imran"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 order-1 lg:order-2" delay={80}>
            <p className="eyebrow text-gold-soft mb-6">The Observer</p>
            <p className="font-display italic text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.15] text-ivory mb-10 max-w-2xl">
              &ldquo;I am interested in the space between what happens and how
              the world is told what happened.&rdquo;
            </p>
            <p className="font-body text-ivory/70 text-lg leading-relaxed max-w-xl mb-8">
              Lord Imran works at the intersection of journalism, political
              communications and culture — writing, documenting and advising
              on how stories are built, told and understood across Kenya and
              the wider continent.
            </p>
            <p className="eyebrow text-ivory/50 mb-10">
              Storyteller &middot; Writer &middot; Communications Strategist
              &middot; Creative &middot; Observer &middot; Kenyan / African
              Storyteller
            </p>
            <Link href="/about" className="eyebrow link-reveal text-ivory">
              More About Lord Imran &rarr;
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
