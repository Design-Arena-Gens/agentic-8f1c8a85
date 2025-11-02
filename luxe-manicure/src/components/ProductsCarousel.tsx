'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';

const productCatalog = [
  {
    id: 1,
    title: 'Pastel Reverie Tips',
    price: 68,
    tone: 'Powder blue · Satin finish',
    image:
      'https://images.unsplash.com/photo-1582701971446-eac358cf8cc3?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Haze Bloom Trio',
    price: 74,
    tone: 'Lilac veil · Microchrome',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Serenity Sculpt Kit',
    price: 92,
    tone: 'Soft blush · Sculpted gel',
    image:
      'https://images.unsplash.com/photo-1580137109853-5c70757b25b6?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Opaline Glimmer Oil',
    price: 42,
    tone: 'Pearl sheen · Nourishing drops',
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop',
  },
];

export function ProductsCarousel() {
  const [index, setIndex] = useState(0);
  const products = useMemo(() => productCatalog, []);

  const handleShift = (direction: 'next' | 'prev') => {
    setIndex((prev) => {
      if (direction === 'next') {
        return prev === products.length - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? products.length - 1 : prev - 1;
    });
  };

  const activeProduct = products[index];

  return (
    <section className="mx-auto mt-20 max-w-6xl px-6">
      <div className="rounded-3xl bg-white/75 p-8 shadow-xl ring-1 ring-white/70 lg:flex lg:items-center lg:gap-10">
        <div className="relative w-full overflow-hidden rounded-3xl bg-rose-50 lg:w-1/2">
          <div className="relative aspect-square">
            <Image
              alt={activeProduct.title}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              src={activeProduct.image}
            />
          </div>
        </div>
        <div className="mt-8 flex w-full flex-col gap-6 lg:mt-0 lg:w-1/2">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-rose-400">
              Signature Products
            </p>
            <h2 className="mt-3 text-3xl tracking-tight text-slate-800">
              Curated couture at your fingertips.
            </h2>
            <p className="mt-3 text-sm text-slate-500">
              Hand-selected pieces for studio-level artistry, delivered in
              limited drops with tailored rituals.
            </p>
          </div>
          <div className="rounded-2xl border border-white/70 bg-white/70 p-6">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
              Featured
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-800">
              {activeProduct.title}
            </h3>
            <p className="mt-2 text-sm text-slate-500">{activeProduct.tone}</p>
            <p className="mt-6 text-xl font-semibold text-rose-500">
              ${activeProduct.price}
            </p>
            <div className="mt-6 flex gap-3">
              <button className="rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-600">
                Add to Ritual
              </button>
              <button className="rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-500 transition hover:border-rose-300">
                View Details
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {products.map((product, idx) => (
                <button
                  key={product.id}
                  aria-label={`View ${product.title}`}
                  className={`h-2 w-12 rounded-full transition ${
                    idx === index ? 'bg-rose-400' : 'bg-slate-200'
                  }`}
                  onClick={() => setIndex(idx)}
                  type="button"
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button
                className="h-10 w-10 rounded-full border border-white/70 bg-white text-lg text-slate-500 transition hover:text-rose-500"
                onClick={() => handleShift('prev')}
                type="button"
              >
                ‹
              </button>
              <button
                className="h-10 w-10 rounded-full border border-white/70 bg-white text-lg text-slate-500 transition hover:text-rose-500"
                onClick={() => handleShift('next')}
                type="button"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
