import Image from 'next/image';
import type { VaultItem } from '@/data/vault';

export default function Gallery({ items }: { items: VaultItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
      {items.map((item) => (
        <div key={item.title}>
          <div className="img-zoom relative aspect-[4/5] bg-charcoal mb-4">
            <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
          </div>
          <p className="eyebrow text-gold-soft mb-2">{item.category} &middot; {item.year}</p>
          <h3 className="font-display text-xl text-ivory">{item.title}</h3>
        </div>
      ))}
    </div>
  );
}
