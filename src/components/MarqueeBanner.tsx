import { MARQUEE_ITEMS } from '../data/catalog';

export function MarqueeBanner() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="bg-royal-burgundy text-champagne-gold-bright py-gutter-md overflow-hidden border-y border-champagne-gold/40"
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center gap-gutter-xl whitespace-nowrap font-label text-label-md tracking-wider">
        {repeatedItems.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-gutter-xl">
            <span>{item}</span>
            <span className={idx % 2 === 0 ? 'text-champagne-gold' : 'text-cacao-cream'}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
