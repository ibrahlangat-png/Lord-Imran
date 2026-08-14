export type TimelineEntry = { year: string; title: string; description: string };

export default function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="border-t border-hairline">
      {entries.map((entry) => (
        <div key={entry.year} className="grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-3 sm:gap-10 py-9 border-b border-hairline">
          <span className="font-display text-2xl text-gold">{entry.year}</span>
          <div>
            <h3 className="font-display text-2xl sm:text-3xl text-ink mb-2">{entry.title}</h3>
            <p className="font-body text-stone max-w-lg">{entry.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
