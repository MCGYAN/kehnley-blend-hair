/**
 * Kehney Blend Hair brand identity and site copy
 */

export const SITE_NAME = 'Kehney Blend Hair';
export const SITE_SHORT_NAME = 'Kehney Blend';
export const SITE_DESCRIPTION =
  'Affordable ready-made wigs, blend units, closures, frontals, bundles and wig caps in Accra. Order on WhatsApp.';
export const SITE_TAGLINE = 'Quality blend hair. Fair prices.';
export const SITE_HERO_TAGLINE = 'Wigs and units Accra girls actually wear.';
export const SITE_LOCATION_TAGLINE = 'Lapaz, Accra';

export const HERO_HEADLINE = 'Hair that looks good and fits your budget.';
export const HERO_SUBHEADLINE =
  'Ready-made wigs, blend units, closures, frontals, bundles and caps. Message us on WhatsApp and we will help you pick.';

export const SITE_URL = 'https://kehneyblendhair.com';
export const CONTACT_EMAIL = 'hello@kehneyblendhair.com';
export const CONTACT_PHONE = '0533870959';
export const CONTACT_PHONE_DISPLAY = '053 387 0959';
export const CONTACT_PHONE_SECONDARY = '';
export const CONTACT_PHONE_SECONDARY_DISPLAY = '';
export const WHATSAPP_URL = 'https://wa.me/233533870959';
export const BUSINESS_ADDRESS =
  'Lapaz, Nii Boi Junction (opp. M & Bee School / near St. Paul Driving Academy), Accra';
export const BUSINESS_CITY = 'Accra';
export const BUSINESS_COUNTRY = 'Ghana';

export const LOGO_VERSION = '10';
export const LOGO_PATH = `/kehney-logo.png?v=${LOGO_VERSION}`;
export const HEADER_LOGO_PATH = `/kehney-logo.png?v=${LOGO_VERSION}`;
export const FOOTER_LOGO_PATH = `/kehney-logo.png?v=${LOGO_VERSION}`;

export function resolveSiteLogo(cmsValue?: string | null): string {
  const v = (cmsValue ?? '').trim().toLowerCase();
  if (!v) return LOGO_PATH;
  return LOGO_PATH;
}

export const OG_IMAGE_PATH = '/og-image.png';
export const HERO_IMAGE_VERSION = '1';
export const HERO_IMAGE_PATH = `/hero.jpg?v=${HERO_IMAGE_VERSION}`;

export const HERO_SLIDES = [
  {
    src: `/hero.jpg?v=${HERO_IMAGE_VERSION}`,
    alt: 'Kehney Blend Hair wig style',
  },
] as const;

export const SOCIAL_INSTAGRAM = 'https://instagram.com/wigcapwholesaler';
export const SOCIAL_FACEBOOK = '';
export const SOCIAL_TIKTOK = '';
export const SOCIAL_SNAPCHAT = '';

export const DEFAULT_PRODUCT_BRAND = 'Kehney Blend Hair';
export const CATALOG_PDF_PREFIX = 'kehney-blend-hair-catalog';

export const FEATURED_BENEFITS = [
  { label: 'Quality', title: 'Soft blend that looks natural' },
  { label: 'Price', title: 'Affordable Accra rates' },
  { label: 'Order', title: 'WhatsApp. Fast replies.' },
  { label: 'Community', title: '24K+ on Instagram' },
] as const;

export const SHOP_CATEGORIES = [
  { label: 'Ready-Made Wigs', href: '/shop?category=ready-made-wigs' },
  { label: 'Closures & Frontals', href: '/shop?category=closures-frontals' },
  { label: 'Bundles & Caps', href: '/shop?category=bundles-caps' },
  { label: 'New Drops', href: '/shop?category=new-arrivals' },
] as const;

export const CUSTOMER_REVIEWS = [
  {
    text: 'The wig was soft and full. Looked like the photos. I wore it the same day.',
    rating: 5,
  },
  {
    text: 'WhatsApp reply was quick. Paid on delivery. No stress.',
    rating: 5,
  },
  {
    text: 'Good blend for the price. I have already told my friends.',
    rating: 5,
  },
  {
    text: 'Went to Lapaz, got help picking a unit, left happy.',
    rating: 5,
  },
] as const;

export const ABOUT_HEADLINE = 'Hair you can wear every day';
export const ABOUT_BODY =
  'Kehney Blend Hair sells affordable ready-made wigs, blend units, closures, frontals, bundles and wig caps from Lapaz, Accra. Order on WhatsApp, ask about pay on delivery, or visit the shop.';

/** Hot pink brand. Soft rose ink instead of hard black. */
export const BRAND_COLORS = {
  pink: '#FF2D8A',
  softPink: '#FF8FC8',
  blush: '#FFF0F6',
  mist: '#FFE4F0',
  ink: '#5A3A48',
  white: '#FFFFFF',
} as const;
