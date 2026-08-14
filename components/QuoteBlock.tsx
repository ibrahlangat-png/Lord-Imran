export default function QuoteBlock({ quote }: { quote: string }) {
  return (
    <blockquote className="my-12 md:my-16 border-t border-b border-hairline py-10">
      <p className="font-display italic text-3xl sm:text-4xl leading-[1.2] text-ink max-w-3xl">
        &ldquo;{quote}&rdquo;
      </p>
    </blockquote>
  );
}
