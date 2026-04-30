const STATS = [
  { num: "1.9", label: "Years Experience" },
  { num: "2500+", label: "Problems Solved" },
  { num: "15+", label: "Languages Supported" },
  { num: "Top 10", label: "Global Makeathon" },
];

export default function Stats() {
  return (
    <div className="border-t border-b border-border bg-bg">
      <div className="container-main py-16">
        <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden">
          {STATS.map((s) => (
            <div key={s.label} className="stats-cell bg-bg p-10 text-center">
              <div className="font-display text-[clamp(36px,4vw,52px)] font-extrabold gradient-text leading-none mb-3">{s.num}</div>
              <div className="font-mono text-[11px] text-text3 tracking-[0.12em] uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
