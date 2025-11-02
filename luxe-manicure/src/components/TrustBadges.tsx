const badgeItems = [
  {
    title: 'Dermatologist Tested',
    description: 'Formulated for sensitive skin with vegan ingredients.',
  },
  {
    title: 'Ethical Sourcing',
    description: 'Cruelty-free pigments and FSC-certified packaging.',
  },
  {
    title: '48h Delivery',
    description: 'Temperature-controlled shipping to preserve quality.',
  },
];

export function TrustBadges() {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-6">
      <div className="grid gap-6 rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-white/70 md:grid-cols-3">
        {badgeItems.map((badge) => (
          <div key={badge.title} className="space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-500">
              ✧
            </div>
            <h3 className="text-lg font-semibold text-slate-700">
              {badge.title}
            </h3>
            <p className="text-sm text-slate-500">{badge.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
