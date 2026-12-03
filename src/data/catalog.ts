export type CategoryId =
  | 'all'
  | 'classic'
  | 'extra-dark'
  | 'sea-salt'
  | 'orange'
  | 'almond'
  | 'chilli'
  | 'sugar-free';

export interface Product {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: string;
  cartName: string;
  editionHeader: string;
  editionBadge: string;
  cacaoPercent: string;
  cacaoLabel: string;
  price: number;
  notes: string;
  desc: string;
  origin: string;
  weight: string;
  finish: string;
  img: string;
  alt: string;
  bannerStyle: string;
  notesStyle: string;
}

export interface CategoryFilter {
  id: CategoryId;
  label: string;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  img?: string;
}

export const HERO_BOX = {
  id: 'variety-vault',
  name: 'The Royal Variety Vault (7 Bars)',
  title: 'The Royal Variety Vault',
  kicker: "COLLECTOR'S BOX • 7 BARS",
  badge: 'LIMITED COUTURE',
  price: 58.0,
  img: 'https://lh3.googleusercontent.com/aida/ALJJyrC-ADXn-tXwTV4Z2WAs_FP8YvHXn-134ZwRzyBZaTFkf_dsfRl1w84rraa8JIYw-bJYaZtX8_Qy-W_yYb1gCwOqPitUpR0ZNJ7ylyL0OI28ClNlPFzQNOO5NGHZyALkLQl0qwohN3VPUViFEfWOJTOeLvHa4zzbbe_hF9z8sH9x7kzLMOgtE_WQk8kFESZ653cTSwoxY78d_klOrgAYFqs3CloHhCFeakDLvHc0AEHOO7m_G85IrDyAURO2',
  alt: 'Stacked CocoaX dark chocolate bars with roasted cacao nibs, flaky sea salt, and blood orange zest',
};

export const ABOUT_IMAGE = {
  img: 'https://lh3.googleusercontent.com/aida/ALJJyrCsp479nb9c-FgSCTyiDSqihegJprMpLQDbrz57T9CMAB0Mr78kCAj64AJVBLzFM-SihkYN_JJEJqkidRMF3pWHfgpAZgIVv3tISg1wPS_BuEJzkx1fauqMqu-qMkV5oi6FszS_usAhlCNbca8YLG4FG5Q0N_eZuR3QNO9IlWNVxsEr6c_iwkt4SHV16Acao1VP2I1JlkzmCEk-d2EvURrU4GK4NI77tXLe9tmhcHDOpf7agtvXiTvfh2wK',
  alt: 'Tempered dark chocolate poured into modern geometric molds at the CocoaX studio',
};

export const CATEGORIES: CategoryFilter[] = [
  { id: 'all', label: 'All Bars (7)' },
  { id: 'classic', label: 'Classic Dark' },
  { id: 'extra-dark', label: 'Extra-Dark' },
  { id: 'sea-salt', label: 'Sea Salt' },
  { id: 'orange', label: 'Orange-Infused' },
  { id: 'almond', label: 'Almond Dark' },
  { id: 'chilli', label: 'Chilli' },
  { id: 'sugar-free', label: 'Sugar-Free' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'midnight-velvet',
    category: 'classic',
    name: 'Midnight Velvet',
    cartName: 'Midnight Velvet (72%)',
    editionHeader: 'EDITION N°01 • CLASSIC DARK',
    editionBadge: 'EDITION N°01',
    cacaoPercent: '72%',
    cacaoLabel: '72% CACAO',
    price: 8.5,
    notes: 'Roasted Espresso + Fudge',
    desc: 'Our flagship classic dark bar—silky smooth melt, clean snap, and warm caramelised cacao depth.',
    origin: 'Ecuador',
    weight: '80g / 2.8oz',
    finish: 'Velvet Snap',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAYPhTBwRxrl2yeZSIJIJrs7Pcp9qNB8aO9m6T2W98iUm80vEiiYhlwCbsNoCjZmPELb8pJBW55kK9g2n2ktNMaIA2ZtAk0WQ7PQGnB8Y5cjIEfruZYp0OUOPvoZtldKhYSvuuYqlWjzMMRFkgBhiCzwMGmnu_geDpMPfLiNC-ygFA1Vco-MJ4UjmLwo_tlLwX8x7WR4wSUq9hmeyxh_FayCdj-ULeeFj2bBi5TQGc9HRq3yb2P4Yc-Fy_L',
    alt: 'Midnight Velvet 72% Classic Dark Chocolate Bar',
    bannerStyle: 'bg-light-primary text-champagne-gold',
    notesStyle: 'text-royal-burgundy',
  },
  {
    id: 'obsidian-88',
    category: 'extra-dark',
    name: 'Obsidian 88',
    cartName: 'Obsidian 88 (88%)',
    editionHeader: 'EDITION N°02 • EXTRA-DARK',
    editionBadge: 'EDITION N°02',
    cacaoPercent: '88%',
    cacaoLabel: '88% CACAO',
    price: 9.5,
    notes: 'Black Cherry + Raw Nibs',
    desc: 'Extra-dark, zero bitterness. Slow-conched for 48 hours to unlock bright stone-fruit notes and intense richness.',
    origin: 'Ghana',
    weight: '80g / 2.8oz',
    finish: 'Deep & Bold',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA0pTEyzIQ8NjKX5TZ39Coo3L-zhyfBjXvc_7HDOIkLfLAleY78hCs_116z1Mzso2FUteM4o4Or6FLwdAf33ACPU5qgA2vo9IK3pknFRisT6YYe5ofYKKXRaooG6E-iEHVTiGn7KNiyh4ecF09rT8BtrT551FjDybrPKm_IkzUgArJk4dPjV-_n_EkGqxgioUecGVzH5IqgnKfgGmhhA9ULF_7Alotkb_Hpe0wGVPooaVg7yoIyysEa',
    alt: 'Obsidian 88% Extra-Dark Chocolate Bar',
    bannerStyle: 'bg-royal-purple text-champagne-gold',
    notesStyle: 'text-royal-purple',
  },
  {
    id: 'tide-crunch',
    category: 'sea-salt',
    name: 'Tide & Crunch',
    cartName: 'Tide & Crunch (75%)',
    editionHeader: 'EDITION N°03 • SEA SALT',
    editionBadge: 'EDITION N°03',
    cacaoPercent: '75%',
    cacaoLabel: '75% CACAO',
    price: 9.0,
    notes: 'Maldon Flakes + Toffee',
    desc: 'Crisp pyramid sea salt crystals hand-scattered across velvety 75% dark chocolate for that sweet-salty hit.',
    origin: 'Ecuador',
    weight: '80g / 2.8oz',
    finish: 'Salted Caramel',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDz976H9-9C--uGyyc9_DLioxW-0bFdnKP83W4LTUGjhMkuk2gs0ZylZO7oaGajTOdc4mGrzdbgo-DXyQUqr-m2Byom9JVUhvhgl8-FYyMyKZWfkT69cEfChOKvPzFuuEeQPKxo2WNIXvbtuZ2vKF2OPszjHcobt26J7-FwUcDf8I4DFj65b1PLqkSCHcaydGLfrjksj3cam-WjF8IAVcfha8n2VowJK7r1Y5ruYhRsa1QbWzZHCQ',
    alt: 'Tide and Crunch 75% Sea Salt Dark Chocolate Bar',
    bannerStyle: 'bg-royal-burgundy text-champagne-gold',
    notesStyle: 'text-royal-burgundy',
  },
  {
    id: 'solar-zest',
    category: 'orange',
    name: 'Solar Zest',
    cartName: 'Solar Zest (75%)',
    editionHeader: 'EDITION N°04 • ORANGE-INFUSED',
    editionBadge: 'EDITION N°04',
    cacaoPercent: '75%',
    cacaoLabel: '75% CACAO',
    price: 9.5,
    notes: 'Blood Orange + Cardamom',
    desc: 'Cold-pressed Sicilian blood orange oil folded into bright Ecuadorian cacao with a subtle cardamom finish.',
    origin: 'Ecuador',
    weight: '80g / 2.8oz',
    finish: 'Bright Citrus',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD9XsDZ0QwvJwVFNPs5xL5DBpRp6ws5dODMhl7q006mxMqRnjTXHhFWU2fY79LuFC_XQj_eRxIOtqZGDy_fbLSWRt0mmjEnlozWgfDIox2jfpquUYM7Fdp-r3YAeFPwNx49I7Y4Dq2RbzeLUeYIEejgVrOhoU_j7_Y3XKquIdioUpWG-wmkiWCaAfFex72CKUff2ad2Ac6bDtw8TNdjYu-xu-oGzmKyB2nhE9g3XGqkPsgE09NortSL8IDo3g',
    alt: 'Solar Zest 75% Orange-Infused Dark Chocolate Bar',
    bannerStyle: 'bg-champagne-gold text-light-primary',
    notesStyle: 'text-royal-burgundy',
  },
  {
    id: 'toasted-crunch',
    category: 'almond',
    name: 'Toasted Crunch',
    cartName: 'Toasted Crunch (70%)',
    editionHeader: 'EDITION N°05 • ALMOND DARK',
    editionBadge: 'EDITION N°05',
    cacaoPercent: '70%',
    cacaoLabel: '70% CACAO',
    price: 9.5,
    notes: 'Roasted Almond + Vanilla',
    desc: 'Whole fire-roasted almonds packed into every square of 70% dark chocolate with Madagascar vanilla bean.',
    origin: 'Peru',
    weight: '80g / 2.8oz',
    finish: 'Nutty Crunch',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCOGjqXefozJA6rde6nU6E-rlCo6FmQRE-AbvRiLWhkrSHKaf9hhfxFWpBzdpmUZw0OXJQuHCYNLxUQ2Jx9N2B7eLaS5DFK3xGHo6RRNkSkQnc-yR2kbaYozF1RnV9PEipDBy2xGCsZcdBOyn5389rsxzfG-WV3rT4OvGngDA5hbuCf0BvY4xqjfg5EDCkcXQp4v4Xw1zKflLi7m3DsETAqKaZPGNQ5FayMEwdNys6g371devTAyeuv8s5BLxBp',
    alt: 'Toasted Crunch 70% Almond Dark Chocolate Bar',
    bannerStyle: 'bg-light-primary text-champagne-gold',
    notesStyle: 'text-royal-burgundy',
  },
  {
    id: 'inferno-snap',
    category: 'chilli',
    name: 'Inferno Snap',
    cartName: 'Inferno Snap (78%)',
    editionHeader: 'EDITION N°06 • CHILLI HEAT',
    editionBadge: 'EDITION N°06',
    cacaoPercent: '78%',
    cacaoLabel: '78% CACAO',
    price: 10.0,
    notes: 'Smoked Cayenne + Cinnamon',
    desc: 'Starts rich and velvety, then hits with a warm, lingering kick of smoked red cayenne and Ceylon cinnamon.',
    origin: 'Mexico',
    weight: '80g / 2.8oz',
    finish: 'Warm Heat',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD9XsDZ0QwvJwVFNPs5xL5DBpRp6ws5dODMhl7q006mxMqRnjTXHhFWU2fY79LuFC_XQj_eRxIOtqZGDy_fbLSWRt0mmjEnlozWgfDIox2jfpquUYM7Fdp-r3YAeFPwNx49I7Y4Dq2RbzeLUeYIEejgVrOhoU_j7_Y3XKquIdioUpWG-wmkiWCaAfFex72CKUff2ad2Ac6bDtw8TNdjYu-xu-oGzmKyB2nhE9g3XGqkPsgE09NortSL8IDo3g',
    alt: 'Inferno Snap 78% Chilli Dark Chocolate Bar',
    bannerStyle: 'bg-royal-burgundy text-champagne-gold',
    notesStyle: 'text-royal-purple',
  },
  {
    id: 'zero-guilt',
    category: 'sugar-free',
    name: 'Zero Guilt 80',
    cartName: 'Zero Guilt 80 (Sugar-Free)',
    editionHeader: 'EDITION N°07 • SUGAR-FREE',
    editionBadge: 'EDITION N°07',
    cacaoPercent: '80%',
    cacaoLabel: '80% CACAO',
    price: 10.5,
    notes: 'Monkfruit + Hazelnut',
    desc: 'All the decadent snap with zero added cane sugar—sweetened naturally with organic monkfruit extract.',
    origin: 'Ghana',
    weight: '80g / 2.8oz',
    finish: 'Clean Roast',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA0pTEyzIQ8NjKX5TZ39Coo3L-zhyfBjXvc_7HDOIkLfLAleY78hCs_116z1Mzso2FUteM4o4Or6FLwdAf33ACPU5qgA2vo9IK3pknFRisT6YYe5ofYKKXRaooG6E-iEHVTiGn7KNiyh4ecF09rT8BtrT551FjDybrPKm_IkzUgArJk4dPjV-_n_EkGqxgioUecGVzH5IqgnKfgGmhhA9ULF_7Alotkb_Hpe0wGVPooaVg7yoIyysEa',
    alt: 'Zero Guilt 80% Sugar-Free Dark Chocolate Bar',
    bannerStyle: 'bg-royal-purple text-champagne-gold',
    notesStyle: 'text-royal-burgundy',
  },
];

export const MARQUEE_ITEMS = [
  '72%–88% SINGLE-ORIGIN CACAO',
  'ROYAL COUTURE PACKAGING',
  'DIRECT-TRADE FARMS',
  'ZERO PALM OIL',
  'SMALL-BATCH ROASTED',
];

export const WHY_PILLARS = [
  {
    icon: 'eco',
    bgClass: 'bg-royal-purple text-champagne-gold',
    title: 'Single-Origin Cacao',
    desc: 'We pay farmers 2.5x fair-trade minimums for heirloom Arriba Nacional and Trinitario beans—delivering natural berry, floral, and roasted cocoa notes.',
  },
  {
    icon: 'local_fire_department',
    bgClass: 'bg-royal-burgundy text-champagne-gold',
    title: 'Unapologetic Flavours',
    desc: 'From cold-pressed Sicilian blood orange to smoked cayenne and flaky Maldon salt, every recipe is tested in our flavour lab for maximum craveability.',
  },
  {
    icon: 'verified',
    bgClass: 'bg-light-primary text-champagne-gold',
    title: 'Clean Ingredients',
    desc: '100% pure cacao butter, unrefined organic coconut sugar or monkfruit, and real botanicals. Zero palm oil, zero soy lecithin, zero artificial junk.',
  },
  {
    icon: 'palette',
    bgClass: 'bg-champagne-gold text-light-primary',
    title: 'Collectible Packaging',
    desc: 'Gold-stamped artist-collab sleeves printed on 100% recycled cotton paper with home-compostable inner foil—built for your desk and your feed.',
  },
];
