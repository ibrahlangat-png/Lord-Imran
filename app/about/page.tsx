import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Timeline from '@/components/Timeline';

export const metadata: Metadata = {
  title: 'About',
  description: 'Writer, storyteller and communications strategist working across Kenya and Africa.'
};

// Placeholder milestones. Replace with a verified, factual timeline —
// see README for where this content lives.
const timeline = [
  {
    year: '—',
    title: 'Early interest in narrative and power',
    description: 'A formative curiosity about how stories are told, by whom, and to what end — the throughline across everything since.'
  },
  {
    year: '—',
    title: 'Journalism and media work',
    description: 'Years spent close to newsrooms and the editorial process, watching how a story is shaped before it reaches an audience.'
  },
  {
    year: '—',
    title: 'Communications strategy',
    description: 'Moving from observing narratives to helping build them — for leaders, institutions and causes with something real to say.'
  },
  {
    year: 'Ongoing',
    title: 'The Journal, The Rift and Decoded',
    description: 'A continuing body of writing and documentary work examining Kenya, Africa, power and the stories told about both.'
  }
];

export default function AboutPage() {
  return (
    <div>
      <section className="max-w-editorial mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold mb-6">About</p>
            <p className="font-display italic text-3xl sm:text-4xl md:text-5xl leading-[1.15] text-ink">
              &ldquo;I am interested in the space between what happens and how the world is told
              what happened.&rdquo;
            </p>
            <div className="mt-10 space-y-5 max-w-xl">
              <p className="font-body text-stone text-lg leading-relaxed">
                Lord Imran works at the intersection of journalism, political communications and
                culture — writing, documenting and advising on how stories are built, told and
                understood across Kenya and the wider continent.
              </p>
              <p className="font-body text-stone text-lg leading-relaxed">
                That work takes several forms: reporting and commentary in The Journal, long-form
                documentary storytelling through The Rift, structural analysis in Decoded, and
                strategic counsel through Imran Studio.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/5] bg-charcoal">
            <Image
              src="/images/about/portrait.jpg"
              alt="Portrait placeholder for Lord Imran"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24 border-t border-hairline">
        <p className="eyebrow text-gold mb-10">Selected Milestones</p>
        <Timeline entries={timeline} />
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
          <h2 className="font-display text-4xl sm:text-5xl mb-8">Let&rsquo;s build the story.</h2>
          <Link
            href="/contact"
            className="eyebrow inline-block border border-ivory px-8 py-4 hover:bg-ivory hover:text-ink transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
