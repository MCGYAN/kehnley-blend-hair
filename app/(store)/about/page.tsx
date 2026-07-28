'use client';

import {
  SITE_NAME,
  SITE_TAGLINE,
  LOGO_PATH,
  BUSINESS_ADDRESS,
  ABOUT_BODY,
  CONTACT_PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/lib/site-brand';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import PageHero from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function AboutPage() {
  usePageTitle('Our Story');
  const { getSetting } = useCMS();

  const siteName = getSetting('site_name') || SITE_NAME;

  const values = [
    {
      icon: 'ri-heart-3-line',
      title: 'Looks natural',
      description: 'Soft, full units picked to look good in person, not just in photos.',
    },
    {
      icon: 'ri-price-tag-3-line',
      title: 'Fair prices',
      description: 'Ready-made wigs, blend units, closures, frontals, bundles and caps at Accra-friendly rates.',
    },
    {
      icon: 'ri-whatsapp-line',
      title: 'Easy to order',
      description: `WhatsApp ${CONTACT_PHONE_DISPLAY}. We reply fast and help you choose.`,
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Find us in Lapaz',
      description:
        'Nii Boi Junction, opposite M & Bee School / near St. Paul Driving Academy. Confirm before you visit.',
    },
  ];

  return (
    <div className="min-h-screen bg-brand-cream overflow-x-hidden">
      <PageHero
        eyebrow="Our Story"
        title={`About ${SITE_NAME}`}
        subtitle="Affordable blend hair for everyday Accra style."
      />

      <section className="py-12 sm:py-16 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-plum mb-4 sm:mb-6">Who we are</h2>
              <div className="space-y-4 text-base sm:text-lg text-brand-plum/75 leading-relaxed">
                <p>{ABOUT_BODY}</p>
                <p>
                  Follow @{`wigcapwholesaler`} on Instagram (24K+ followers) for new styles and prices.
                </p>
                <div className="pt-2">
                  <Link
                    href="#what-we-sell"
                    className="inline-flex items-center text-brand-rose font-medium"
                  >
                    What we sell
                    <i className="ri-arrow-right-line ml-2" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative mt-4 lg:mt-0">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-boutique-lg relative bg-brand-latte">
                <img
                  src={LOGO_PATH}
                  alt={siteName}
                  className="w-full h-full object-contain p-6 sm:p-8"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-4 sm:right-4 md:right-auto md:-left-6 bg-white p-4 sm:p-5 md:p-6 rounded-xl shadow-boutique border border-brand-rose/10 z-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-brand-latte rounded-full flex items-center justify-center text-brand-rose shrink-0">
                    <i className="ri-sparkling-2-line text-xl sm:text-2xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-brand-plum text-sm sm:text-base">{SITE_TAGLINE}</p>
                    <p className="text-xs sm:text-sm text-brand-plum/55 break-words">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="what-we-sell" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 scroll-mt-24">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block text-brand-rose text-xs tracking-[0.2em] uppercase font-bold mb-3">Products</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-plum">What we sell</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          <div className="bg-brand-latte p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-brand-rose/10">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-brand-rose rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-8 shadow-boutique">
              <i className="ri-shopping-bag-3-line text-2xl sm:text-3xl text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-plum mb-3 sm:mb-4">Wigs and units</h3>
            <p className="text-brand-plum/70 text-base sm:text-lg leading-relaxed">
              Ready-made wigs, blend units, closures, frontals, bundles and wig caps.
            </p>
          </div>
          <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-brand-rose/10">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-brand-burgundy rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-8 shadow-boutique">
              <i className="ri-whatsapp-line text-2xl sm:text-3xl text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-brand-plum mb-3 sm:mb-4">WhatsApp orders</h3>
            <p className="text-brand-plum/70 text-base sm:text-lg leading-relaxed">
              Message us with the style you want. Ask about pay on delivery for Accra.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-brand-latte/60 py-14 sm:py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-plum mb-3 sm:mb-4">Why shop with {siteName}</h2>
            <p className="text-base sm:text-xl text-brand-plum/65 max-w-2xl mx-auto">Good hair. Clear prices. Fast WhatsApp help.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl shadow-boutique border border-brand-rose/10">
                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-brand-latte rounded-full flex items-center justify-center mb-4 sm:mb-6">
                  <i className={`${value.icon} text-xl sm:text-2xl text-brand-rose`} />
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-brand-plum mb-2">{value.title}</h3>
                <p className="text-sm sm:text-base text-brand-plum/65 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-brand-latte via-white to-brand-champagne py-14 sm:py-20 md:py-24 border-y border-brand-rose/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-brand-plum">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif mb-5 sm:mb-8">Ready to order?</h2>
          <p className="text-base sm:text-xl text-brand-plum/65 mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
            Browse products or WhatsApp us and we will help you choose.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-3 bg-brand-rose text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg shadow-boutique w-full sm:w-auto"
            >
              Browse products
              <i className="ri-arrow-right-line" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border-2 border-brand-plum/30 text-brand-plum px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg w-full sm:w-auto"
            >
              <i className="ri-whatsapp-line" />
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
