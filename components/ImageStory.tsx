import Image from 'next/image';

export default function ImageStory({
  image,
  alt,
  caption
}: {
  image: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-14 md:my-20 -mx-6 md:mx-0">
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-ink">
        <Image src={image} alt={alt} fill className="object-cover" sizes="100vw" />
      </div>
      {caption && (
        <figcaption className="eyebrow text-stone mt-4 px-6 md:px-0">{caption}</figcaption>
      )}
    </figure>
  );
}
