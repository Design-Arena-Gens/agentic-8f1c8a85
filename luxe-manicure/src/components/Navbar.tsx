const menuItems = [
  'Home',
  'Collections',
  'Studio',
  'Gifting',
  'Membership',
  'About',
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-sm border-b border-white/60">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4">
        <div className="flex flex-1 items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose-200 text-rose-600 font-semibold tracking-wide">
            LM
          </span>
          <span className="text-lg font-semibold tracking-wide text-slate-700">
            Lumière Manicure
          </span>
        </div>

        <nav className="hidden flex-1 justify-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {menuItems.map((item) => (
            <a
              key={item}
              className="transition-colors hover:text-rose-500"
              href="#"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-4">
          <div className="relative hidden md:block">
            <input
              className="w-64 rounded-full border border-white/60 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-inner outline-none transition focus:ring-2 focus:ring-rose-200"
              placeholder="Search rituals, shades, artists..."
              type="search"
            />
            <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs uppercase tracking-wide text-slate-400">
              ⌘K
            </span>
          </div>
          <button className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-500 transition hover:bg-rose-100">
            Book Ritual
          </button>
        </div>
      </div>
      <div className="px-6 pb-4 md:hidden">
        <div className="relative">
          <input
            className="w-full rounded-full border border-white/60 bg-white/90 px-4 py-2 text-sm text-slate-600 shadow-inner outline-none transition focus:ring-2 focus:ring-rose-200"
            placeholder="Search rituals, shades, artists..."
            type="search"
          />
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs uppercase tracking-wide text-slate-400">
            ⌘K
          </span>
        </div>
      </div>
    </header>
  );
}
