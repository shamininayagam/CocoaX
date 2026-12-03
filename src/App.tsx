/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeBanner } from './components/MarqueeBanner';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductShowcase } from './components/ProductShowcase';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { WhySection } from './components/WhySection';
import { BagItem, CategoryId, HERO_BOX, Product, PRODUCTS } from './data/catalog';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [activeDetail, setActiveDetail] = useState<Product | null>(null);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPanel, setDrawerPanel] = useState<'bag' | 'checkout' | 'confirmed'>('bag');

  const totalItems = bagItems.reduce((sum, item) => sum + item.qty, 0);

  const addToBag = (id: string, name: string, price: number, qty = 1, img?: string) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { id, name, price, qty, img }];
    });
    setDrawerPanel('bag');
    setDrawerOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCompleteOrder = () => {
    setBagItems([]);
    setDrawerPanel('confirmed');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        totalItems={totalItems}
        onOpenBag={() => {
          setDrawerPanel('bag');
          setDrawerOpen(true);
        }}
      />

      <main id="top" className="flex-1">
        <HeroSection
          onAddHeroBox={() =>
            addToBag(HERO_BOX.id, HERO_BOX.name, HERO_BOX.price, 1, HERO_BOX.img)
          }
        />

        <MarqueeBanner />

        <ProductShowcase
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenDetail={(product) => setActiveDetail(product)}
          onAddToBag={(product) =>
            addToBag(product.id, product.cartName, product.price, 1, product.img)
          }
        />

        <AboutSection />

        <WhySection />
      </main>

      <Footer />

      <ProductDetailModal
        product={activeDetail}
        onClose={() => setActiveDetail(null)}
        onAddToBag={addToBag}
      />

      <ShoppingBagDrawer
        isOpen={drawerOpen}
        panel={drawerPanel}
        items={bagItems}
        onClose={() => setDrawerOpen(false)}
        onChangePanel={setDrawerPanel}
        onUpdateQty={handleUpdateQty}
        onCompleteOrder={handleCompleteOrder}
      />
    </div>
  );
}
