/**
 * Frontend-only mock catalog, used when Supabase is not configured.
 */

import { isSupabaseConfigured } from '@/lib/supabase';

export function isMockCatalogMode(): boolean {
  return !isSupabaseConfigured();
}

export const MOCK_SHOP_CATEGORIES = [
  {
    id: 'ready-made-wigs',
    label: 'Ready-Made Wigs',
    href: '/shop?category=ready-made-wigs',
    image: '',
  },
  {
    id: 'closures-frontals',
    label: 'Closures & Frontals',
    href: '/shop?category=closures-frontals',
    image: '',
  },
  {
    id: 'bundles-caps',
    label: 'Bundles & Caps',
    href: '/shop?category=bundles-caps',
    image: '',
  },
  {
    id: 'new-arrivals',
    label: 'New Drops',
    href: '/shop?category=new-arrivals',
    image: '',
  },
] as const;

export type MockCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  parent_id: string | null;
  position: number;
};

export const MOCK_CATEGORIES: MockCategory[] = [
  {
    id: 'cat-wigs',
    name: 'Ready-Made Wigs',
    slug: 'ready-made-wigs',
    description: 'Ready-to-wear blend wigs in popular everyday styles.',
    image_url: '',
    parent_id: null,
    position: 1,
  },
  {
    id: 'cat-closures',
    name: 'Closures & Frontals',
    slug: 'closures-frontals',
    description: 'Closures and frontals for a clean finish.',
    image_url: '',
    parent_id: null,
    position: 2,
  },
  {
    id: 'cat-bundles',
    name: 'Bundles & Caps',
    slug: 'bundles-caps',
    description: 'Bundles and wig caps for builds and everyday wear.',
    image_url: '',
    parent_id: null,
    position: 3,
  },
  {
    id: 'cat-new',
    name: 'New Drops',
    slug: 'new-arrivals',
    description: 'New styles just in. Limited stock.',
    image_url: '',
    parent_id: null,
    position: 4,
  },
];

export type MockProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compare_at_price?: number;
  category: string;
  categorySlug: string;
  image: string;
  images?: string[];
  tagline?: string;
  rating_avg: number;
  quantity: number;
  moq: number;
  featured?: boolean;
};

const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: 'mock-fluffy-curly',
    slug: 'fluffy-curly-blend-wig',
    name: 'Fluffy Curly Blend Wig',
    description:
      'Full soft curls, ready to wear. Easy to maintain with conditioner or water.',
    price: 300,
    compare_at_price: 350,
    category: 'Ready-Made Wigs',
    categorySlug: 'ready-made-wigs',
    image: '',
    tagline: 'Curly · Soft volume',
    rating_avg: 4.9,
    quantity: 20,
    moq: 1,
    featured: true,
  },
  {
    id: 'mock-body-wave',
    slug: 'body-wave-ready-wig',
    name: 'Body Wave Ready-Made Wig',
    description:
      'Soft body wave blend for everyday wear. Comfortable cap and natural bounce.',
    price: 320,
    compare_at_price: 380,
    category: 'Ready-Made Wigs',
    categorySlug: 'ready-made-wigs',
    image: '',
    tagline: 'Body wave · Everyday',
    rating_avg: 4.8,
    quantity: 15,
    moq: 1,
    featured: true,
  },
  {
    id: 'mock-hd-closure',
    slug: 'hd-lace-closure',
    name: 'HD Lace Closure',
    description:
      'HD lace closure for a clean finish. Pairs well with blend bundles.',
    price: 180,
    category: 'Closures & Frontals',
    categorySlug: 'closures-frontals',
    image: '',
    tagline: 'HD lace · Closure',
    rating_avg: 4.7,
    quantity: 25,
    moq: 1,
    featured: true,
  },
  {
    id: 'mock-13x4-frontal',
    slug: '13x4-lace-frontal',
    name: '13x4 Lace Frontal',
    description:
      'Ear-to-ear frontal with flexible parting. Soft hairline for versatile styling.',
    price: 280,
    compare_at_price: 320,
    category: 'Closures & Frontals',
    categorySlug: 'closures-frontals',
    image: '',
    tagline: '13x4 · Frontal',
    rating_avg: 4.8,
    quantity: 12,
    moq: 1,
    featured: true,
  },
  {
    id: 'mock-wig-cap',
    slug: 'soft-blend-wig-cap',
    name: 'Soft Blend Wig Cap',
    description:
      'Light, affordable blend wig cap. Good for everyday Accra wear.',
    price: 250,
    category: 'Bundles & Caps',
    categorySlug: 'bundles-caps',
    image: '',
    tagline: 'Wig cap · Budget pick',
    rating_avg: 4.8,
    quantity: 30,
    moq: 1,
    featured: true,
  },
  {
    id: 'mock-bundle-set',
    slug: 'blend-bundle-set',
    name: 'Blend Bundle Set',
    description:
      'Soft blend bundles for custom builds and refreshes.',
    price: 400,
    category: 'Bundles & Caps',
    categorySlug: 'bundles-caps',
    image: '',
    tagline: 'Bundles · Build your look',
    rating_avg: 4.6,
    quantity: 18,
    moq: 1,
    featured: false,
  },
  {
    id: 'mock-new-deep-curl',
    slug: 'deep-curl-new-drop',
    name: 'Deep Curl New Drop',
    description:
      'New deep curl style. Soft volume. Limited stock.',
    price: 330,
    compare_at_price: 380,
    category: 'New Drops',
    categorySlug: 'new-arrivals',
    image: '',
    tagline: 'New · Deep curl',
    rating_avg: 4.9,
    quantity: 8,
    moq: 1,
    featured: true,
  },
  {
    id: 'mock-straight-sleek',
    slug: 'sleek-straight-blend',
    name: 'Sleek Straight Blend Wig',
    description:
      'Straight blend wig with a clean, polished look. Ready to wear.',
    price: 290,
    category: 'Ready-Made Wigs',
    categorySlug: 'ready-made-wigs',
    image: '',
    tagline: 'Straight · Soft finish',
    rating_avg: 4.7,
    quantity: 14,
    moq: 1,
    featured: false,
  },
];

export const MOCK_FEATURED_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.featured).map((p) => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  category: p.category,
  price: p.price,
  originalPrice: p.compare_at_price,
  image: p.image,
  tagline: p.tagline,
}));

export function getMockCategories(): MockCategory[] {
  return MOCK_CATEGORIES;
}

export function getMockProductBySlug(slug: string): MockProduct | undefined {
  return MOCK_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

export type MockShopFilters = {
  search?: string | null;
  category?: string;
  priceMin?: number;
  priceMax?: number;
  minRating?: number;
  sortBy?: string;
  page?: number;
  perPage?: number;
};

export function filterMockProducts(filters: MockShopFilters = {}) {
  const {
    search,
    category = 'all',
    priceMin = 0,
    priceMax = 5000,
    minRating = 0,
    sortBy = 'popular',
    page = 1,
    perPage = 9,
  } = filters;

  let results = [...MOCK_PRODUCTS];

  if (search?.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tagline?.toLowerCase().includes(q) ?? false)
    );
  }

  if (category !== 'all') {
    if (category === 'new-arrivals') {
      results = results.filter((p) => p.categorySlug === 'new-arrivals');
    } else {
      results = results.filter((p) => p.categorySlug === category);
    }
  } else if (sortBy === 'new' || sortBy === 'newest') {
    results = results.filter((p) => p.categorySlug === 'new-arrivals' || p.featured);
  }

  if (priceMax < 5000) {
    results = results.filter((p) => p.price >= priceMin && p.price <= priceMax);
  }

  if (minRating > 0) {
    results = results.filter((p) => p.rating_avg >= minRating);
  }

  switch (sortBy) {
    case 'price-low':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      results.sort((a, b) => b.rating_avg - a.rating_avg);
      break;
    case 'new':
    case 'newest':
      results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      break;
    default:
      results.sort((a, b) => b.rating_avg - a.rating_avg);
      break;
  }

  const total = results.length;
  const from = (page - 1) * perPage;
  const pageItems = results.slice(from, from + perPage);

  return { products: pageItems, total, totalPages: Math.ceil(total / perPage) || 1 };
}

export function mockProductToCard(product: MockProduct) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    originalPrice: product.compare_at_price,
    image: product.image,
    rating: product.rating_avg,
    reviewCount: 0,
    badge: product.compare_at_price && product.compare_at_price > product.price ? 'Sale' : undefined,
    inStock: product.quantity > 0,
    maxStock: product.quantity,
    moq: product.moq,
    category: product.category,
    hasVariants: false,
    minVariantPrice: undefined,
    colorVariants: [] as { name: string; hex: string }[],
  };
}

export function mockProductToDetail(product: MockProduct) {
  const images = (product.images?.length ? product.images : [product.image]).filter((src) =>
    Boolean(src?.trim())
  );
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    price: product.price,
    compare_at_price: product.compare_at_price,
    images,
    category: product.category,
    rating: product.rating_avg,
    rating_avg: product.rating_avg,
    reviewCount: 0,
    stockCount: product.quantity,
    quantity: product.quantity,
    moq: product.moq,
    colors: [] as string[],
    colorHexMap: {} as Record<string, string>,
    variants: [] as unknown[],
    sizes: [] as string[],
    features: ['Soft blend quality', 'Ready to wear', 'Order on WhatsApp'],
    featured: ['Soft blend quality', 'Ready to wear', 'Order on WhatsApp'],
    care: 'Use serum, conditioner, or water. Style carefully. Store on a wig stand when not in use.',
    preorderShipping: null,
  };
}

export function getRelatedMockProducts(product: MockProduct, limit = 4) {
  return MOCK_PRODUCTS.filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, limit)
    .map(mockProductToCard);
}
