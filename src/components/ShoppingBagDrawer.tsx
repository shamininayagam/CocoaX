import { FormEvent, useEffect, useState } from 'react';
import { BagItem } from '../data/catalog';

type DrawerPanel = 'bag' | 'checkout' | 'confirmed';

interface ShoppingBagDrawerProps {
  isOpen: boolean;
  panel: DrawerPanel;
  items: BagItem[];
  onClose: () => void;
  onChangePanel: (panel: DrawerPanel) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onCompleteOrder: () => void;
}

export function ShoppingBagDrawer({
  isOpen,
  panel,
  items,
  onClose,
  onChangePanel,
  onUpdateQty,
  onCompleteOrder,
}: ShoppingBagDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const remainingForFreeShipping = Math.max(0, 40 - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    onCompleteOrder();
    setName('');
    setEmail('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-title"
    >
      <div
        className="absolute inset-0 bg-light-scrim/70"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-light-surface text-light-on-surface border-l border-champagne-gold/50 p-gutter-lg flex flex-col justify-between gap-gutter-md overflow-y-auto">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
          <div>
            <p className="font-label text-label-md text-royal-burgundy uppercase">COCOAX ATELIER</p>
            <h2 id="bag-title" className="font-headline text-headline-md text-light-primary">
              Your Cacao Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-royal-purple hover:bg-champagne-gold hover:text-light-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="p-gutter-sm rounded-md bg-royal-purple text-champagne-gold-bright">
          <p className="font-label text-label-md">
            {remainingForFreeShipping === 0
              ? 'Unlocked: Complimentary Express Couture Shipping ✦'
              : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary Express Couture Shipping`}
          </p>
        </div>

        {/* Bag Items View */}
        {panel === 'bag' && (
          <div className="flex-1 flex flex-col justify-between gap-gutter-md">
            <div className="flex-1 overflow-y-auto flex flex-col gap-gutter-md">
              {items.length === 0 ? (
                <p className="font-body text-body-md text-light-on-surface-variant py-gutter-xl text-center">
                  Your bag is empty. Add a couture bar to begin.
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
                  >
                    <div>
                      <p className="font-title text-title-md text-light-primary">{item.name}</p>
                      <p className="font-label text-label-md text-royal-burgundy tabular-nums">
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="w-8 h-8 rounded-full bg-light-surface-container text-light-primary font-label text-label-md hover:bg-champagne-gold cursor-pointer"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        -
                      </button>
                      <span className="font-label text-label-md tabular-nums px-gutter-xs">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="w-8 h-8 rounded-full bg-light-surface-container text-light-primary font-label text-label-md hover:bg-champagne-gold cursor-pointer"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                  Subtotal
                </span>
                <span className="font-label text-title-lg text-light-primary tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => onChangePanel('checkout')}
                className="w-full py-gutter-md rounded-full bg-royal-purple text-champagne-gold font-body text-label-lg hover:bg-champagne-gold hover:text-light-primary transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}

        {/* Checkout Form View */}
        {panel === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <button
                type="button"
                onClick={() => onChangePanel('bag')}
                className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md text-royal-purple hover:text-royal-burgundy cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Back to Bag</span>
              </button>

              <div>
                <label htmlFor="chk-name" className="block font-label text-label-md text-light-primary mb-1">
                  FULL NAME
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Arianna Vance"
                  className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block font-label text-label-md text-light-primary mb-1">
                  EMAIL FOR DROP RECEIPT
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold"
                />
              </div>

              <div>
                <label htmlFor="chk-address" className="block font-label text-label-md text-light-primary mb-1">
                  SHIPPING ADDRESS
                </label>
                <input
                  id="chk-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="142 Crosby St, New York, NY"
                  className="w-full px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md focus:outline-none focus:ring-2 focus:ring-champagne-gold"
                />
              </div>

              <div className="p-gutter-sm rounded-md bg-light-surface-container border border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-royal-purple">EXPRESS COUTURE PAY</span>
                <span className="font-label text-title-md text-light-primary tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-gutter-md rounded-full bg-champagne-gold text-light-primary font-body text-label-lg hover:bg-champagne-gold-bright transition-colors cursor-pointer"
            >
              Complete Couture Order
            </button>
          </form>
        )}

        {/* Order Confirmation View */}
        {panel === 'confirmed' && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-md py-gutter-xl">
            <div className="w-14 h-14 rounded-full bg-royal-purple text-champagne-gold flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                verified
              </span>
            </div>
            <p className="font-label text-label-md text-royal-burgundy uppercase">
              ORDER #CX-2026-841 CONFIRMED
            </p>
            <h3 className="font-display text-headline-md text-light-primary">
              Your Cacao Drop Is Locked.
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We&apos;re wrapping your bars in gold foil right now. Check your inbox for tracking.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onChangePanel('bag');
              }}
              className="px-gutter-xl py-gutter-sm rounded-full bg-royal-purple text-champagne-gold font-body text-label-lg hover:bg-champagne-gold hover:text-light-primary transition-colors cursor-pointer"
            >
              Keep Exploring
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
