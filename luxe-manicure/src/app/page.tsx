import Image from 'next/image';
import { BlogSection } from '@/components/BlogSection';
import { CategoriesCarousel } from '@/components/CategoriesCarousel';
import { Footer } from '@/components/Footer';
import { MediaShowcase } from '@/components/MediaShowcase';
import { Navbar } from '@/components/Navbar';
import { ProductsCarousel } from '@/components/ProductsCarousel';
import { ReviewsSlider } from '@/components/ReviewsSlider';
import { TrustBadges } from '@/components/TrustBadges';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="overflow-hidden pb-24">
        <section className="relative mx-auto mt-10 flex max-w-6xl flex-col gap-12 rounded-3xl bg-white/70 px-6 py-12 shadow-xl ring-1 ring-white/70 lg:flex-row lg:items-center lg:gap-16 lg:px-10 lg:py-16">
          <div className="flex-1">
            <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-rose-400">
              Atelier Update
            </span>
            <h1 className="mt-6 text-4xl tracking-tight text-slate-800 md:text-5xl">
              A luminous manicure atelier devoted to pastel couture.
            </h1>
            <p className="mt-4 text-sm text-slate-500 md:text-base">
              Indulge in ritual-driven treatments, couture nail artistry, and
              curated collections designed by Parisian creatives for the modern
              muse. Reserve a seat at the Lumière studio or explore our limited
              drops.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-full bg-rose-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-600">
                Reserve Experience
              </button>
              <button className="rounded-full border border-rose-200 bg-white px-8 py-3 text-sm font-semibold text-rose-500 transition hover:border-rose-300">
                Shop Collections
              </button>
            </div>
            <dl className="mt-10 grid gap-6 text-sm text-slate-500 sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-rose-400">
                  Artisan Artists
                </dt>
                <dd className="mt-2 text-2xl font-semibold text-slate-800">
                  18
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-rose-400">
                  Exclusive Shades
                </dt>
                <dd className="mt-2 text-2xl font-semibold text-slate-800">
                  126
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-rose-400">
                  Member Community
                </dt>
                <dd className="mt-2 text-2xl font-semibold text-slate-800">
                  4.8k
                </dd>
              </div>
            </dl>
          </div>
          <div className="relative flex-1">
            <div className="relative h-[440px] overflow-hidden rounded-3xl bg-rose-100">
              <Image
                alt="Manicure ritual"
                className="object-cover"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1400&auto=format&fit=crop"
              />
            </div>
            <div className="absolute -bottom-12 left-6 w-64 rounded-3xl bg-white/80 p-6 shadow-2xl ring-1 ring-white/70 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Featured Ritual
              </p>
              <p className="mt-3 text-base font-semibold text-slate-700">
                Celestial Pastel Overlay
              </p>
              <p className="mt-2 text-xs text-slate-500">
                75-minute immersion with hydrotherapy, sculpted tips, and
                luminous glaze finish.
              </p>
            </div>
          </div>
        </section>

        <CategoriesCarousel />
        <MediaShowcase />
        <ProductsCarousel />
        <TrustBadges />
        <ReviewsSlider />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
