import Image from 'next/image';
import Link from 'next/link';
import type { CaseStudy as CaseStudyType } from '@/data/studio';

export default function CaseStudy({ study }: { study: CaseStudyType }) {
  return (
    <Link href={`/studio/${study.slug}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center py-14 border-t border-hairline">
      <div className="lg:col-span-5 img-zoom relative aspect-[4/3]">
        <Image src={study.image} alt={study.title} fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
      </div>
      <div className="lg:col-span-7">
        <p className="eyebrow text-gold mb-4">{study.category}</p>
        <h3 className="font-display text-3xl sm:text-4xl text-ink mb-4 group-hover:text-gold transition-colors duration-300">
          {study.title}
        </h3>
        <p className="font-body text-stone max-w-lg mb-6">{study.challenge}</p>
        <span className="eyebrow link-reveal text-ink">View Case Study &rarr;</span>
      </div>
    </Link>
  );
}
