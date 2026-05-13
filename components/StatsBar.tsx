export default function StatsBar() {
  const items = [
    { value: '60+', label: 'Years of Hospitality' },
    { value: '42', label: 'Spacious Rooms & Suites' },
    { value: '2', label: 'Pools, Hot Tub & Sauna' },
    { value: '4.7', label: 'Average Guest Rating' },
  ];
  return (
    <section className="bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />
      <div className="container-x grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 relative">
        {items.map((it) => (
          <div key={it.label} className="py-12 px-4 text-center">
            <div className="font-serif text-4xl md:text-5xl text-accent">{it.value}</div>
            <div className="mt-2 text-xs md:text-[0.78rem] uppercase tracking-[0.22em] text-white/70">{it.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
