import Image from 'next/image';

const mediaItems = [
  {
    title: 'Atelier Bloom Set',
    caption: 'Pressed florals infused within a soft blush base.',
    image:
      'https://images.unsplash.com/photo-1616394584738-99a666a9b523?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Chromatic Luster',
    caption: 'Mirror glaze chrome with opalized accents.',
    image:
      'https://images.unsplash.com/photo-1503951458645-643d53bfd90f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'The Velvet Ritual',
    caption: 'Matte velvet finish with delicate pearls.',
    image:
      'https://images.unsplash.com/photo-1501436513142-30c80bd19a53?q=80&w=1200&auto=format&fit=crop',
  },
];

export function MediaShowcase() {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-6">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-rose-400">
            Signature Artistry
          </p>
          <h2 className="mt-2 text-3xl tracking-tight text-slate-800 md:text-4xl">
            Crafted for luminous moments.
          </h2>
        </div>
        <p className="max-w-lg text-sm text-slate-500">
          Discover sculpted silhouettes, gallery-level detailing, and spa-grade
          rituals curated by Lumière artists for the modern muse.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {mediaItems.map((item) => (
          <article
            key={item.title}
            className="group relative overflow-hidden rounded-3xl bg-white/60 shadow-lg"
          >
            <div className="relative aspect-[4/5]">
              <Image
                alt={item.title}
                className="object-cover transition duration-700 group-hover:scale-105"
                fill
                priority
                sizes="(min-width: 1024px) 33vw, 100vw"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-white/80">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
