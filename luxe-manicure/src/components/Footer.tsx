export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/70 bg-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 text-sm text-slate-500 md:grid-cols-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-lg font-semibold text-slate-700">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose-200 text-rose-600">
              LM
            </span>
            Lumière Manicure
          </div>
          <p>
            An atelier of modern manicure artistry dedicated to luminous,
            long-wear pastels and restorative rituals.
          </p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-700">Visit</h4>
          <p>
            84 Rue de Lune
            <br />
            Paris, FR 75003
          </p>
          <p>Mon – Sat · 10:00 – 19:00</p>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-700">Contact</h4>
          <p>
            concierge@lumiereatelier.com
            <br />
            +33 1 23 45 67 89
          </p>
          <div className="flex gap-4 text-slate-400">
            <a className="transition hover:text-rose-500" href="#">
              Instagram
            </a>
            <a className="transition hover:text-rose-500" href="#">
              Pinterest
            </a>
            <a className="transition hover:text-rose-500" href="#">
              TikTok
            </a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-slate-700">Newsletter</h4>
          <p>Receive limited drops and atelier invitations.</p>
          <form className="flex gap-2">
            <input
              className="flex-1 rounded-full border border-white/60 bg-white px-4 py-2 text-sm outline-none transition focus:ring-2 focus:ring-rose-200"
              placeholder="Email address"
              type="email"
            />
            <button
              className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
              type="submit"
            >
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/60 bg-white/70 py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Lumière Manicure Atelier. All rights
        reserved.
      </div>
    </footer>
  );
}
