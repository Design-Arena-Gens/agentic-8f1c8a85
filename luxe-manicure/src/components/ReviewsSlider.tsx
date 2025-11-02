'use client';

import { useEffect, useState } from 'react';

const reviews = [
  {
    name: 'Élodie Moreau',
    title: 'Creative Director, Maison Lune',
    quote:
      'Lumière transformed our bridal campaign with couture-level artistry. The finishes hold up flawlessly on set.',
  },
  {
    name: 'Gia Taylor',
    title: 'Founder, N°5 Social',
    quote:
      'Every appointment feels like a spa ritual. The team encapsulates polish perfection with calming energy.',
  },
  {
    name: 'Amelia Finch',
    title: 'Curator, Atelier Finch',
    quote:
      'Their pastel palettes are unmatched—soft, luminous, and incredibly durable. Clients ask for them by name.',
  },
];

export function ReviewsSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto mt-20 max-w-6xl px-6">
      <div className="overflow-hidden rounded-3xl bg-slate-900 text-white shadow-2xl">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {reviews.map((review) => (
            <article
              key={review.name}
              className="flex w-full flex-col gap-6 p-10 md:p-16 lg:p-20"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-rose-200">
                Revered by tastemakers
              </p>
              <blockquote className="text-balance text-2xl leading-relaxed md:text-3xl">
                “{review.quote}”
              </blockquote>
              <div className="space-y-1 text-sm">
                <p className="font-semibold">{review.name}</p>
                <p className="text-white/60">{review.title}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="flex items-center justify-center gap-3 pb-8">
          {reviews.map((review, idx) => (
            <button
              key={review.name}
              aria-label={`Show review from ${review.name}`}
              className={`h-2 w-10 rounded-full transition ${
                idx === active ? 'bg-rose-300' : 'bg-white/30'
              }`}
              onClick={() => setActive(idx)}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
