import {
  SITE_NAME,
  SITE_DESCRIPTION,
  BUSINESS_CITY,
  BUSINESS_COUNTRY,
  OG_IMAGE_PATH,
} from '@/lib/site-brand';
import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://kehneyblendhair.com';

export const SEO_KEYWORDS = [
  'Kehney Blend Hair',
  'affordable wigs Accra',
  'blend hair Ghana',
  'wig caps Accra',
  'closures frontals Accra',
  'ready-made wigs Ghana',
  'Lapaz wigs',
  'wigcapwholesaler',
  BUSINESS_CITY,
  BUSINESS_COUNTRY,
].filter(Boolean);

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function buildPageMetadata({
  title,
  description,
  path = '',
  image = OG_IMAGE_PATH,
}: SeoInput): Metadata {
  return {
    title,
    description,
    keywords: SEO_KEYWORDS.join(', '),
    alternates: {
      canonical: `${siteUrl}${path}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `${siteUrl}${path}`,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      siteName: SITE_NAME,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const pageSeoTemplates = {
  home: () =>
    buildPageMetadata({
      title: `${SITE_NAME} | Affordable Wigs in Accra`,
      description: SITE_DESCRIPTION,
      path: '/',
    }),
  shop: () =>
    buildPageMetadata({
      title: `Shop Wigs & Hair | ${SITE_NAME}`,
      description: `Browse ready-made wigs, blend units, closures, frontals, bundles and caps at ${SITE_NAME}. Order via WhatsApp.`,
      path: '/shop',
    }),
  categories: () =>
    buildPageMetadata({
      title: `Collections | ${SITE_NAME}`,
      description: `Shop ready-made wigs, closures, frontals, bundles and wig caps at ${SITE_NAME}.`,
      path: '/categories',
    }),
  about: () =>
    buildPageMetadata({
      title: `About | ${SITE_NAME}`,
      description: `About ${SITE_NAME}. Affordable wigs and blend hair from Lapaz, Accra.`,
      path: '/about',
    }),
  contact: () =>
    buildPageMetadata({
      title: `Contact | ${SITE_NAME}`,
      description: `WhatsApp ${SITE_NAME} to order, ask about sizes, or visit our Lapaz shop.`,
      path: '/contact',
    }),
};
