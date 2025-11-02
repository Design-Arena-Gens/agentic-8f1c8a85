import Image from 'next/image';

const posts = [
  {
    title: 'Aura Mapping: Choosing Your Ritual Shade',
    excerpt:
      'Discover how our artists interpret aura tones to curate your signature pastel palette.',
    date: 'May 26, 2024',
    image:
      'https://images.unsplash.com/photo-1530982011887-3cc11cc85693?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Inside The Lumière Atelier',
    excerpt:
      'A glimpse at the techniques, tools, and sensory details that define our manicure experience.',
    date: 'May 18, 2024',
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Pastel Trends For Wedding Season',
    excerpt:
      'From pressed blooms to iridescent chromes, explore the looks brides are loving now.',
    date: 'May 2, 2024',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop',
  },
];

export function BlogSection() {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-rose-400">
            The Journal
          </p>
          <h2 className="mt-2 text-3xl tracking-tight text-slate-800 md:text-4xl">
            Curations from our creative studio.
          </h2>
        </div>
        <a
          className="text-sm font-semibold text-rose-500 transition hover:text-rose-600"
          href="#"
        >
          Explore all stories →
        </a>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.title}
            className="group overflow-hidden rounded-3xl bg-white/70 shadow-lg transition hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3]">
              <Image
                alt={post.title}
                className="object-cover transition duration-700 group-hover:scale-105"
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                src={post.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-transparent" />
            </div>
            <div className="space-y-3 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {post.date}
              </p>
              <h3 className="text-lg font-semibold text-slate-800 group-hover:text-rose-500">
                {post.title}
              </h3>
              <p className="text-sm text-slate-500">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
