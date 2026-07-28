const ITEMS = ["Integrate in hours", "Grow revenue", "Settle in realtime", "Zero wallet friction"];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section
      data-testid="marquee-section"
      className="marquee-pause relative border-y border-black/10 bg-[#0c0c0c] py-8 sm:py-11 overflow-hidden"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap will-change-transform">
        {row.map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="font-display italic text-4xl sm:text-6xl font-medium text-white px-8">
              {item}
            </span>
            <span className="font-display text-4xl sm:text-6xl text-outline-orange px-2 select-none">
              &mdash;
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
