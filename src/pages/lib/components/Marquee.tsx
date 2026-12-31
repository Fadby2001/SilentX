const GAMES = [
  'RIVALS',
  'DA HOOD',
  'ARSENAL',
  'PHANTOM FORCES',
  'COMBAT WARRIORS',
  'BLADE BALL',
  'MURDER MYSTERY 2',
  'THE STREETS',
  'FRONTLINES',
  'BAD BUSINESS',
];

export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-white/5 bg-panel/40 py-6">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center" aria-hidden={half === 1}>
            {GAMES.map((g) => (
              <div key={`${half}-${g}`} className="flex items-center">
                <span className="px-8 font-display text-sm font-semibold tracking-[0.35em] text-white/25">
                  {g}
                </span>
                <span className="h-1 w-1 rounded-full bg-accent/50" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
