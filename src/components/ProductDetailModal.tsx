import { useEffect, useState } from 'react';
import { Product } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (id: string, name: string, price: number, qty: number, img?: string) => void;
}

export function ProductDetailModal({ product, onClose, onAddToBag }: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);

  useEffect(() => {
    setQty(1);
    setGiftWrap(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    const label = giftWrap ? `${product.cartName} + Gold Sleeve` : product.cartName;
    const itemId = `${product.id}${giftWrap ? '-gift' : ''}`;
    onClose();
    onAddToBag(itemId, label, product.price, qty, product.img);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-title"
    >
      <div
        className="absolute inset-0 bg-light-scrim/75"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-3xl rounded-xl bg-light-surface text-light-on-surface border border-champagne-gold overflow-hidden">
        <div className="h-1.5 w-full gold-foil-rule" aria-hidden="true" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product detail"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-royal-purple text-champagne-gold hover:bg-champagne-gold hover:text-light-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-royal-purple-rich">
            <SafeImage
              src={product.img}
              alt={product.alt}
              fallbackTitle={product.name}
              className="w-full h-full min-h-[240px] object-cover"
            />
          </div>

          <div className="md:col-span-7 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-royal-purple text-champagne-gold font-label text-label-md">
                {product.editionBadge}
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold text-light-primary font-label text-label-md tabular-nums">
                {product.cacaoLabel}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-gutter-md">
              <h2
                id="detail-title"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-light-primary"
              >
                {product.name}
              </h2>
              <span className="font-label text-title-lg text-royal-burgundy tabular-nums">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="font-label text-label-md text-royal-purple uppercase">{product.notes}</p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {product.desc}
            </p>

            <div className="grid grid-cols-3 gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container border border-light-outline-variant">
              <div>
                <p className="font-label text-label-md text-light-outline">ORIGIN</p>
                <p className="font-body text-body-sm text-light-primary">{product.origin}</p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-outline">WEIGHT</p>
                <p className="font-body text-body-sm text-light-primary tabular-nums">
                  {product.weight}
                </p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-outline">FINISH</p>
                <p className="font-body text-body-sm text-light-primary">{product.finish}</p>
              </div>
            </div>

            <label className="flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="rounded border-light-outline text-royal-purple focus:ring-champagne-gold"
              />
              <span className="font-body text-body-sm text-light-primary">
                Add complimentary gold-foil couture gift sleeve
              </span>
            </label>

            <div className="flex items-center gap-gutter-md pt-gutter-xs">
              <div className="flex items-center gap-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant px-gutter-sm py-gutter-xs">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 rounded-full hover:bg-champagne-gold font-label text-label-md cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="font-label text-label-md tabular-nums px-gutter-xs">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-8 h-8 rounded-full hover:bg-champagne-gold font-label text-label-md cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-gutter-md px-gutter-lg rounded-full bg-royal-purple text-champagne-gold font-body text-label-lg hover:bg-champagne-gold hover:text-light-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
