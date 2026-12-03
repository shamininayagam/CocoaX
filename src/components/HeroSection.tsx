import { HERO_BOX } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onAddHeroBox: () => void;
}

export function HeroSection({ onAddHeroBox }: HeroSectionProps) {
  return (
    <section
      id="mission"
      className="relative overflow-hidden bg-gradient-to-br from-royal-purple via-royal-burgundy-deep to-light-primary text-cacao-cream pt-gutter-xl pb-section"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-royal-purple-rich text-champagne-gold-bright border border-champagne-gold/40 font-label text-label-md">
                <span className="material-symbols-outlined text-title-md text-champagne-gold" aria-hidden="true">
                  diamond
                </span>
                <span>CHOCOLATE COUTURE</span>
              </span>
              <span className="px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-light-primary font-label text-label-md">
                DROP 04 • ROYAL EDITION
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-primary text-balance">
              DARK CACAO. <span className="text-champagne-gold">ROYAL</span> FLAVOUR.
            </h1>

            <p className="font-body text-body-lg text-champagne-gold-bright/90 max-w-prose text-pretty">
              Our mission is simple: retire boring, dusty dark chocolate. CocoaX turns ethically sourced heirloom cacao into an electric, unapologetically decadent daily ritual—crafted for bold palates and late-night cravings.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#bars"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-champagne-gold text-light-primary font-body text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-champagne-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold whitespace-nowrap shrink-0"
              >
                <span>Shop the Drop</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_downward
                </span>
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-royal-burgundy text-light-on-primary border border-champagne-gold/40 font-body text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-royal-purple-rich focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold whitespace-nowrap shrink-0"
              >
                <span>Our Story</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden bg-royal-purple-rich border border-champagne-gold/50 group">
              <div className="h-1.5 w-full gold-foil-rule" aria-hidden="true" />
              <div className="relative overflow-hidden">
                <SafeImage
                  src={HERO_BOX.img}
                  alt={HERO_BOX.alt}
                  fallbackTitle={HERO_BOX.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <span className="absolute top-4 right-4 px-gutter-md py-gutter-xs rounded-full bg-royal-purple/90 text-champagne-gold border border-champagne-gold/50 font-label text-label-md">
                  {HERO_BOX.badge}
                </span>
              </div>
              <div className="p-gutter-lg bg-light-primary text-light-on-primary flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-t border-champagne-gold/30">
                <div>
                  <p className="font-label text-label-md text-champagne-gold">{HERO_BOX.kicker}</p>
                  <p className="font-headline text-headline-sm text-light-on-primary">{HERO_BOX.title}</p>
                </div>
                <div className="flex items-center gap-gutter-md">
                  <span className="font-label text-title-lg text-champagne-gold-bright tabular-nums">
                    ${HERO_BOX.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={onAddHeroBox}
                    className="px-gutter-md py-gutter-sm rounded-full bg-champagne-gold text-light-primary font-body text-label-lg hover:bg-champagne-gold-bright transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add Box
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
