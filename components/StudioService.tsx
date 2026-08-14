import type { Service } from '@/data/studio';

export default function StudioService({ service, index }: { service: Service; index: number }) {
  return (
    <div className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[5rem_1fr] gap-4 sm:gap-8 py-8 border-t border-hairline items-start">
      <span className="font-display text-xl sm:text-2xl text-gold pt-1">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div>
        <h3 className="font-display text-2xl sm:text-3xl text-ink mb-2">{service.title}</h3>
        <p className="font-body text-stone max-w-lg">{service.description}</p>
      </div>
    </div>
  );
}
