import { FormEvent, useState } from 'react';

const SOCIAL_LINKS = [
  { icon: 'photo_camera', label: 'Instagram' },
  { icon: 'music_note', label: 'TikTok' },
  { icon: 'play_circle', label: 'YouTube' },
  { icon: 'alternate_email', label: 'X / Twitter' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="bg-light-primary text-light-on-primary pt-section pb-gutter-xl border-t border-champagne-gold/30"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-champagne-gold/20">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-display text-display-md-mobile md:text-display-md text-light-on-primary">
                CocoaX
              </span>
              <span className="w-3 h-3 rounded-full bg-champagne-gold" aria-hidden="true" />
            </div>
            <p className="font-body text-body-md text-cacao-cream/85 max-w-sm text-pretty">
              Get first dibs on limited-batch couture drops, pop-up tastings, and midnight cacao restocks.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
              <label htmlFor="drop-email" className="sr-only">
                Email address
              </label>
              <input
                id="drop-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 px-gutter-md py-gutter-sm rounded-full bg-royal-purple text-light-on-primary placeholder:text-champagne-gold-bright/50 border border-champagne-gold/40 focus:outline-none focus:ring-2 focus:ring-champagne-gold font-body text-body-md"
              />
              <button
                type="submit"
                className="px-gutter-lg py-gutter-sm rounded-full bg-champagne-gold text-light-primary font-body text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 hover:bg-champagne-gold-bright whitespace-nowrap shrink-0 cursor-pointer"
              >
                Join the Club
              </button>
            </form>
            {subscribed && (
              <p className="font-label text-label-md text-champagne-gold">
                You&apos;re on the VIP list! Watch your inbox for Drop 05.
              </p>
            )}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-champagne-gold uppercase">CONTACT</h3>
            <a
              href="mailto:hello@cocoax.club"
              className="font-body text-body-md text-light-on-primary hover:text-champagne-gold transition-colors"
            >
              hello@cocoax.club
            </a>
            <p className="font-body text-body-sm text-cacao-cream/80">
              142 Crosby St, Tasting Studio
              <br />
              New York, NY 10012
            </p>
            <p className="font-label text-label-md text-champagne-gold-bright tabular-nums">
              +1 (212) 555-0194
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-champagne-gold uppercase">FOLLOW THE DROP</h3>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-royal-purple text-light-on-primary border border-champagne-gold/30 font-label text-label-md hover:bg-champagne-gold hover:text-light-primary transition-colors whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {social.icon}
                  </span>
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-label text-label-md text-cacao-cream/75">
            © 2026 CocoaX Cacao Co. Royal Luxury × Loud Flavour.
          </p>
          <p className="font-label text-label-md text-champagne-gold">
            DIRECT TRADE • VEGAN FRIENDLY • SMALL BATCH
          </p>
        </div>
      </div>
    </footer>
  );
}
