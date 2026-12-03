import { CATEGORIES, CategoryId, Product } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductShowcaseProps {
  products: Product[];
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onOpenDetail: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export function ProductShowcase({
  products,
  selectedCategory,
  onSelectCategory,
  onOpenDetail,
  onAddToBag,
}: ProductShowcaseProps) {
  const visibleProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="bars" className="bg-light-surface text-light-on-surface py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-royal-burgundy uppercase">
              THE COUTURE LINEUP
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-primary text-balance">
              Pick Your Intensity
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Seven signature dark chocolate bars across every mood—tap any bar to inspect tasting notes or add straight to your bag.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div
          role="group"
          aria-label="Filter chocolate categories"
          className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-royal-purple text-champagne-gold'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-royal-purple hover:text-champagne-gold hover:border-royal-purple'
                }`}
              >
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col transition-transform duration-card-lift ease-card-lift hover:-translate-y-1.5 hover:border-champagne-gold"
            >
              <div className={`px-gutter-md py-gutter-xs flex items-center justify-between ${product.bannerStyle}`}>
                <span className="font-label text-label-md">{product.editionHeader}</span>
                <span className="font-label text-label-md tabular-nums">{product.cacaoPercent}</span>
              </div>

              <div className="p-gutter-md flex flex-col gap-gutter-md flex-1">
                <button
                  type="button"
                  onClick={() => onOpenDetail(product)}
                  className="relative rounded-md overflow-hidden bg-light-surface-container aspect-[4/3] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
                >
                  <SafeImage
                    src={product.img}
                    alt={product.alt}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 px-gutter-sm py-gutter-xs rounded-full bg-royal-purple/90 text-champagne-gold font-label text-label-md">
                    Quick View
                  </span>
                </button>

                <header className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-primary">
                      {product.name}
                    </h3>
                    <p className={`font-label text-label-md ${product.notesStyle}`}>
                      {product.notes}
                    </p>
                  </div>
                  <span className="font-label text-title-md text-light-primary tabular-nums">
                    ${product.price.toFixed(2)}
                  </span>
                </header>

                <div className="flex-1">
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {product.desc}
                  </p>
                </div>

                <footer className="pt-gutter-xs flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onAddToBag(product)}
                    className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-royal-purple text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-champagne-gold hover:text-light-primary whitespace-nowrap cursor-pointer"
                  >
                    <span>Add to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenDetail(product)}
                    aria-label={`Inspect ${product.name} details`}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container text-royal-purple border border-light-outline-variant hover:border-royal-purple transition-colors shrink-0 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      visibility
                    </span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
