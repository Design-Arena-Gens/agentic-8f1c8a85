'use client';

import { useRef } from 'react';

const categories = [
  { name: 'Velvet Pastels', color: 'from-rose-200 to-rose-100' },
  { name: 'Chrome Luxe', color: 'from-blue-200 to-sky-100' },
  { name: 'Botanical Press', color: 'from-emerald-200 to-emerald-100' },
  { name: 'French Portrait', color: 'from-purple-200 to-purple-100' },
  { name: 'Gel Sculpt', color: 'from-pink-200 to-fuchsia-100' },
  { name: 'Spa Rituals', color: 'from-amber-200 to-amber-100' },
  { name: 'Bridal Atelier', color: 'from-slate-200 to-slate-100' },
];

export function CategoriesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (offset: number) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="mx-auto mt-12 w-full max-w-6xl px-6">
      <div className="relative rounded-3xl bg-white/70 p-6 shadow-lg ring-1 ring-white/60">
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-lg font-semibold text-slate-800">
            Curated Rituals
          </h2>
          <div className="hidden gap-2 md:flex">
            <button
              className="rounded-full border border-white/70 bg-white px-3 py-1 text-sm text-slate-500 transition hover:text-rose-500"
              onClick={() => scrollBy(-240)}
              type="button"
            >
              ‹
            </button>
            <button
              className="rounded-full border border-white/70 bg-white px-3 py-1 text-sm text-slate-500 transition hover:text-rose-500"
              onClick={() => scrollBy(240)}
              type="button"
            >
              ›
            </button>
          </div>
        </div>

        <div
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
          ref={trackRef}
        >
          {categories.map((category) => (
            <div
              key={category.name}
              className="min-w-[180px] flex-1 rounded-2xl bg-white/80 p-1 text-sm font-medium text-slate-700 shadow-sm"
            >
              <div
                className={`h-full rounded-2xl bg-gradient-to-br ${category.color} p-4`}
              >
                <p className="text-sm uppercase tracking-wide text-slate-500/80">
                  Collection
                </p>
                <h3 className="mt-2 text-base font-semibold text-slate-700">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
