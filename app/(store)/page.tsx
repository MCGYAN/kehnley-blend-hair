'use client';

import {
  SITE_NAME,
  SITE_TAGLINE,
  HERO_HEADLINE,
  HERO_SUBHEADLINE,
  HERO_IMAGE_PATH,
  FEATURED_BENEFITS,
  CUSTOMER_REVIEWS,
  ABOUT_HEADLINE,
  ABOUT_BODY,
  WHATSAPP_URL,
  CONTACT_PHONE_DISPLAY,
  BUSINESS_ADDRESS,
  SOCIAL_INSTAGRAM,
  SHOP_CATEGORIES,
} from '@/lib/site-brand';
import { MOCK_FEATURED_PRODUCTS } from '@/lib/mock-catalog';
import Link from 'next/link';
import MockProductCard from '@/components/MockProductCard';
import AnimatedSection, { AnimatedGrid } from '@/components/AnimatedSection';
import NewsletterSection from '@/components/NewsletterSection';
import { usePageTitle } from '@/hooks/usePageTitle';

const LOOKBOOK = MOCK_FEATURED_PRODUCTS.slice(0, 4);

export default function Home() {
  usePageTitle('');

  return (
    <main className="min-h-screen bg-brand-cream overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-[78svh] sm:min-h-[88svh] md:min-h-[100svh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_IMAGE_PATH}
            alt=""
            className="h-full w-full object-cover object-[center_18%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-plum/65 via-brand-plum/25 to-brand-plum/10" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16 md:pb-24 pt-28 sm:pt-32">
          <AnimatedSection>
            <p className="font-serif text-xl sm:text-3xl md:text-4xl text-white mb-2 sm:mb-3">
              {SITE_NAME}
            </p>
            <p className="text-xs sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.28em] uppercase text-white/85 mb-4 sm:mb-6">
              {SITE_TAGLINE}
            </p>
            <h1 className="font-serif text-[1.85rem] leading-tight sm:text-5xl md:text-6xl lg:text-7xl text-white max-w-3xl mb-4 sm:mb-5">
              {HERO_HEADLINE}
            </h1>
            <p className="text-white/90 text-base sm:text-lg md:text-xl max-w-xl mb-7 sm:mb-10 leading-relaxed">
              {HERO_SUBHEADLINE}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="boutique-btn-primary !w-full sm:!w-auto !justify-center !bg-white !text-brand-rose hover:!bg-brand-latte"
              >
                <i className="ri-whatsapp-line text-lg" />
                WhatsApp us
              </a>
              <Link
                href="#the-look"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide border border-white/55 text-white hover:bg-white/15 transition-all duration-300"
              >
                See the looks
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Kehney */}
      <section className="py-12 sm:py-16 md:py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedGrid className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
            {FEATURED_BENEFITS.map((benefit, i) => (
              <div key={benefit.title} className="text-left">
                <span className="font-serif text-2xl sm:text-3xl text-brand-rose/40 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="block w-8 h-px bg-brand-rose/30 mt-2 sm:mt-3 mb-3 sm:mb-4" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-plum/45 mb-1.5">
                  {benefit.label}
                </p>
                <p className="font-serif text-base sm:text-xl text-brand-plum leading-snug">{benefit.title}</p>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* About teaser */}
      <section id="the-feeling" className="py-14 sm:py-20 md:py-28 bg-brand-latte/70 scroll-mt-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="boutique-section-eyebrow">About us</span>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-brand-plum mb-4 sm:mb-6 leading-tight">
              {ABOUT_HEADLINE}
            </h2>
            <p className="text-brand-plum/75 text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-10">
              {ABOUT_BODY}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-brand-rose font-semibold tracking-wide"
            >
              Read our story <i className="ri-arrow-right-line" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Collections */}
      <section id="the-look" className="py-14 sm:py-20 md:py-28 bg-brand-cream scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-2xl mb-8 sm:mb-14 md:mb-16">
            <span className="boutique-section-eyebrow">Collections</span>
            <h2 className="boutique-section-title mb-3 sm:mb-4">What we sell</h2>
            <p className="text-brand-plum/70 text-base sm:text-lg leading-relaxed">
              Ready-made wigs, closures, frontals, bundles and caps for everyday Accra wear.
            </p>
          </AnimatedSection>

          <AnimatedGrid className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-6 md:gap-8">
            {SHOP_CATEGORIES.map((cat, i) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group relative overflow-hidden rounded-2xl sm:rounded-[1.75rem] min-h-[140px] sm:min-h-[220px] md:min-h-[260px] bg-brand-latte border border-brand-rose/10 active:scale-[0.99] transition-transform"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    i % 2 === 0
                      ? 'from-brand-rose/20 via-brand-latte to-brand-champagne'
                      : 'from-brand-champagne via-white to-brand-rose/15'
                  }`}
                />
                <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-8 md:p-10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-rose mb-1.5 sm:mb-2">
                    Collection
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-brand-plum mb-2 sm:mb-3">
                    {cat.label}
                  </h3>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-plum/70">
                    Browse <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </Link>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* Favorites */}
      <section className="py-14 sm:py-20 md:py-28 bg-white/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex flex-col gap-4 sm:gap-6 mb-8 sm:mb-12 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="boutique-section-eyebrow">Favorites</span>
              <h2 className="boutique-section-title mb-2 sm:mb-3">Popular right now</h2>
              <p className="text-brand-plum/70 text-sm sm:text-base leading-relaxed">
                A few looks customers ask for most. Message us on WhatsApp to order.
              </p>
            </div>
            <Link href="/shop" className="boutique-btn-secondary shrink-0 !w-full sm:!w-auto !justify-center">
              See all products
            </Link>
          </AnimatedSection>

          <AnimatedGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-8">
            {LOOKBOOK.map((product) => (
              <MockProductCard
                key={product.id}
                slug={product.slug}
                name={product.name}
                category={product.category}
                price={product.price}
                originalPrice={'originalPrice' in product ? product.originalPrice : undefined}
                image={product.image}
                tagline={product.tagline}
              />
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-14 sm:py-20 md:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-8 sm:mb-14">
            <span className="boutique-section-eyebrow">Reviews</span>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl text-brand-plum">
              What customers say
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {CUSTOMER_REVIEWS.map((review, i) => (
              <AnimatedSection key={i} delay={i * 60}>
                <blockquote className="h-full border-l-2 border-brand-rose/40 pl-4 sm:pl-6 md:pl-8 py-1">
                  <p className="font-serif text-lg sm:text-xl md:text-2xl text-brand-plum leading-relaxed mb-3 sm:mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex gap-0.5 text-brand-rose/70">
                    {[...Array(review.rating)].map((_, j) => (
                      <i key={j} className="ri-star-fill text-sm" />
                    ))}
                  </div>
                </blockquote>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-rose via-brand-burgundy to-brand-rose" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center text-white">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/80 mb-3 sm:mb-4">
              Order today
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 leading-tight">
              Ready to order? WhatsApp us.
            </h2>
            <p className="text-white/90 text-base sm:text-lg mb-2 sm:mb-3 leading-relaxed max-w-xl mx-auto">
              Call or WhatsApp {CONTACT_PHONE_DISPLAY}. Ask about pay on delivery in Accra.
            </p>
            <p className="text-white/75 text-xs sm:text-sm mb-8 sm:mb-10 px-1 leading-relaxed">
              {BUSINESS_ADDRESS}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 sm:justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm bg-white text-brand-rose shadow-boutique hover:bg-brand-latte transition-all"
              >
                <i className="ri-whatsapp-line text-lg" />
                Order on WhatsApp
              </a>
              <a
                href={SOCIAL_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm border border-white/50 text-white hover:bg-white/15 transition-all"
              >
                <i className="ri-instagram-line text-lg" />
                @wigcapwholesaler
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 sm:py-16 md:py-20 bg-brand-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl sm:rounded-[2rem] border border-brand-rose/15 bg-white/70 px-4 py-8 sm:px-8 sm:py-10 md:px-12 md:py-14">
            <NewsletterSection />
          </div>
        </div>
      </section>
    </main>
  );
}
