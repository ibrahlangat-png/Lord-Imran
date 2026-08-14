import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Lord Imran and Imran Studio.'
};

export default function ContactPage() {
  return (
    <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow text-gold mb-6">Contact</p>
          <h1 className="font-display text-5xl sm:text-6xl leading-[0.98] text-ink mb-8">
            Let&rsquo;s build the story.
          </h1>
          <p className="font-body text-stone text-lg max-w-sm mb-10">
            For editorial inquiries, speaking, partnerships or Imran Studio engagements,
            send a note below.
          </p>

          <dl className="space-y-6 border-t border-hairline pt-8">
            <div>
              <dt className="eyebrow text-stone mb-1">Email</dt>
              <dd className="font-body text-ink">hello@lordimran.example.com</dd>
            </div>
            <div>
              <dt className="eyebrow text-stone mb-1">Based In</dt>
              <dd className="font-body text-ink">Nairobi, Kenya</dd>
            </div>
            <div>
              <dt className="eyebrow text-stone mb-1">Studio Inquiries</dt>
              <dd className="font-body text-ink">studio@lordimran.example.com</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
