import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, type CaseStudy } from '@/data/studio';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return {};
  return { title: study.title, description: study.challenge };
}

const SECTIONS: { key: keyof CaseStudy; label: string }[] = [
  { key: 'challenge', label: 'Challenge' },
  { key: 'strategy', label: 'Strategy' },
  { key: 'execution', label: 'Execution' },
  { key: 'outcome', label: 'Outcome' }
];

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) notFound();

  return (
    <article>
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
        <Image src={study.image} alt={study.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-ink/30" />
      </div>

      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-14 pb-10">
        <p className="eyebrow text-gold mb-4">{study.category} &middot; {study.client}</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-ink">{study.title}</h1>
      </header>

      <div className="max-w-3xl mx-auto px-6 md:px-10 pb-20 md:pb-28 space-y-12">
        {SECTIONS.map((section) => (
          <div key={section.key} className="border-t border-hairline pt-8">
            <p className="eyebrow text-stone mb-3">{section.label}</p>
            <p className="font-body text-ink/90 text-lg leading-relaxed">{study[section.key] as string}</p>
          </div>
        ))}
      </div>

      <div className="max-w-editorial mx-auto px-6 md:px-10 pb-16">
        <Link href="/studio" className="eyebrow link-reveal text-ink">&larr; Back to Studio</Link>
      </div>
    </article>
  );
}
