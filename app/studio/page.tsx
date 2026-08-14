import type { Metadata } from 'next';
import Link from 'next/link';
import StudioService from '@/components/StudioService';
import CaseStudy from '@/components/CaseStudy';
import { services, caseStudies } from '@/data/studio';

export const metadata: Metadata = {
  title: 'Imran Studio',
  description: 'Narrative. Strategy. Influence. A communications practice for leaders, institutions and brands.'
};

export default function StudioPage() {
  return (
    <div>
      <header className="max-w-editorial mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-14 md:pb-20 border-b border-hairline">
        <p className="eyebrow text-gold mb-5">Imran Studio</p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.98] text-ink max-w-3xl mb-8">
          Narrative. Strategy. Influence.
        </h1>
        <p className="font-body text-stone text-lg max-w-xl">
          A communications practice for leaders, institutions and brands who need their story
          built on substance, and delivered with discipline.
        </p>
      </header>

      <section className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
        <h2 className="eyebrow text-gold mb-2">Services</h2>
        <div>
          {services.map((service, i) => (
            <StudioService key={service.title} service={service} index={i} />
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
          <p className="eyebrow text-gold-soft mb-2">Selected Work</p>
          <h2 className="font-display text-4xl sm:text-5xl mb-8 max-w-xl">Case studies</h2>
          <div className="[&_.border-hairline]:border-ivory/15 [&_.text-ink]:text-ivory [&_.text-stone]:text-ivory/60">
            {caseStudies.map((study) => (
              <CaseStudy key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-ink mb-8">Have a story that needs building?</h2>
        <Link href="/contact" className="eyebrow inline-block border border-ink px-8 py-4 text-ink hover:bg-ink hover:text-ivory transition-colors duration-300">
          Start a Conversation
        </Link>
      </section>
    </div>
  );
}
