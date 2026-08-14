import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-editorial mx-auto px-6 md:px-10 py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
      <p className="eyebrow text-gold mb-6">404</p>
      <h1 className="font-display text-5xl sm:text-6xl text-ink mb-6">This story isn&rsquo;t here.</h1>
      <p className="font-body text-stone text-lg mb-10 max-w-md">
        The page you&rsquo;re looking for has moved, or was never written.
      </p>
      <Link href="/" className="eyebrow link-reveal text-ink">&larr; Back to Home</Link>
    </div>
  );
}
