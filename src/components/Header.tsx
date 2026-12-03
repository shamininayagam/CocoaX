import { useState } from 'react';

interface HeaderProps {
  totalItems: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#bars', label: 'Bars' },
  { href: '#mission', label: 'Mission' },
  { href: '#about', label: 'About' },
  { href: '#why-cocoax', label: 'Why CocoaX' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ totalItems, onOpenBag }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-royal-purple text-light-on-primary border-b border-champagne-gold/30">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="flex items-center gap-gutter-xs group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-sm shrink-0"
        >
          <span className="font-display text-headline-md text-light-on-primary tracking-tight whitespace-nowrap">
            CocoaX
          </span>
          <span
            className="w-2.5 h-2.5 rounded-full bg-champagne-gold transition-transform duration-state-change ease-state-change group-hover:scale-125"
            aria-hidden="true"
          />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-label-lg text-cacao-cream hover:text-champagne-gold transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label="Open shopping bag"
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-royal-purple-rich text-champagne-gold border border-champagne-gold/40 transition-colors duration-state-change ease-state-change hover:bg-champagne-gold hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-cacao-pink text-light-on-primary font-label text-label-md flex items-center justify-center tabular-nums">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-royal-purple-rich text-champagne-gold border border-champagne-gold/40 transition-colors duration-state-change hover:bg-royal-burgundy cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-champagne-gold/25 bg-royal-purple-rich px-gutter-lg py-gutter-md">
          <nav aria-label="Mobile" className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-gutter-xs font-body text-label-lg text-cacao-cream hover:text-champagne-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
