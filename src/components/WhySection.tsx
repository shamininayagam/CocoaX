import { WHY_PILLARS } from '../data/catalog';

export function WhySection() {
  return (
    <section id="why-cocoax" className="bg-light-surface text-light-on-surface py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-royal-purple uppercase">WHY CHOOSE US</span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
            No Fillers. Just Craft &amp; Attitude.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {WHY_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-champagne-gold transition-colors"
            >
              <div className={`w-11 h-11 rounded-full flex items-center justify-center ${pillar.bgClass}`}>
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {pillar.icon}
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-light-primary">{pillar.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {pillar.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
