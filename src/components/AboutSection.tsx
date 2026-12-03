import { ABOUT_IMAGE } from '../data/catalog';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-gradient-to-br from-royal-burgundy-deep via-royal-burgundy to-royal-purple text-cacao-cream py-section border-y border-champagne-gold/30"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-champagne-gold/50 bg-royal-purple p-gutter-sm">
            <SafeImage
              src={ABOUT_IMAGE.img}
              alt={ABOUT_IMAGE.alt}
              fallbackTitle="Atelier CocoaX"
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="h-px w-8 bg-champagne-gold" aria-hidden="true" />
            <span className="font-label text-label-md text-champagne-gold uppercase">
              ATELIER COCOAX • OUR STORY
            </span>
          </div>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
            Born From a Late-Night Cacao Obsession.
          </h2>
          <p className="font-body text-body-lg text-champagne-gold-bright/90 max-w-prose text-pretty">
            We founded CocoaX because dark chocolate felt trapped in another century—either overly bitter or wrapped in predictable nostalgia. We partner directly with regenerative cacao growers in Ecuador and Ghana, roast in small batches, and fuse pure cacao butter with couture-grade botanicals.
          </p>
          <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm">
            <div className="p-gutter-md rounded-md bg-royal-purple/80 border border-champagne-gold/40">
              <p className="font-display text-headline-lg text-champagne-gold tabular-nums">100%</p>
              <p className="font-label text-label-md text-light-on-primary">
                Traceable Direct-Trade Cacao
              </p>
            </div>
            <div className="p-gutter-md rounded-md bg-royal-purple/80 border border-champagne-gold/40">
              <p className="font-display text-headline-lg text-champagne-gold-bright tabular-nums">48 HRS</p>
              <p className="font-label text-label-md text-light-on-primary">
                Slow Stone-Conched Melt
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
