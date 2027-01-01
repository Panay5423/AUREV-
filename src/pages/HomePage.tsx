import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import {
  ASSETS,
  COLLECTIONS,
  GALLERY_POSTS,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/products';
import { GalleryPost } from '../types/store';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';
import { RevealSection } from '../components/RevealSection';
import { GalleryLightbox } from '../components/GalleryLightbox';

export function HomePage() {
  const { newsletterEmail, subscribeNewsletter, setCursorLabel } = useStore();
  const [arrivalTab, setArrivalTab] = useState<string>('all');
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');
  const [activeGalleryPost, setActiveGalleryPost] = useState<GalleryPost | null>(null);

  const bestSellers = useMemo(
    () => PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4),
    []
  );

  const newArrivals = useMemo(() => {
    const arrivals = PRODUCTS.filter((p) => p.isNewArrival);
    if (arrivalTab === 'all') return arrivals.slice(0, 4);
    const filtered = PRODUCTS.filter((p) => p.category === arrivalTab);
    return filtered.slice(0, 4);
  }, [arrivalTab]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    subscribeNewsletter(trimmed);
    setEmailInput('');
  };

  return (
    <div className="bg-[#FAF8F5]">
      {/* 1. Full-Screen Cinematic Hero */}
      <section className="relative w-full min-h-[78vh] lg:min-h-[86vh] max-h-[920px] flex items-center overflow-hidden bg-[#ECE6DC]">
        <img
          src={ASSETS.heroCampaign}
          alt="AUREVÉ Autumn–Winter Campaign inside sunlit Parisian limestone courtyard"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[72%_20%]"
        />
        {/* Measured warm-ivory directional scrim protecting left-aligned serif typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/92 via-[#FAF8F5]/65 to-transparent sm:from-[#FAF8F5]/88 sm:via-[#FAF8F5]/45 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5]/45 via-transparent to-transparent md:hidden"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24">
          <div className="max-w-[560px]">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#57514A] mb-5">
              Collection No. 04 · Paris
            </p>
            <h1 className="font-serif text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.02] tracking-[0.02em] font-normal text-[#1A1918]">
              ELEVATE YOUR EVERYDAY.
            </h1>
            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.6] text-[#3F3A34] max-w-[420px]">
              Designed for those who appreciate the finer details.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1918] text-[#FAF8F5] text-[12px] tracking-[0.16em] uppercase hover:bg-[#322F2C] transition-colors duration-200 whitespace-nowrap"
              >
                <span>SHOP COLLECTION</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </Link>
              <Link
                to="/about"
                className="editorial-link text-[13px] tracking-[0.08em] text-[#1A1918] py-1 whitespace-nowrap"
              >
                Explore the Maison
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Product Collections */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <RevealSection>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E2DBD1]">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                Curated Departments
              </p>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-tight text-[#1A1918]">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/collections"
              className="editorial-link text-[13px] tracking-[0.06em] text-[#1A1918] whitespace-nowrap self-start sm:self-auto"
            >
              All Curated Collections
            </Link>
          </div>
        </RevealSection>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {COLLECTIONS.map((col, idx) => (
            <RevealSection key={col.slug} delayMs={idx * 90}>
              <Link
                to={`/shop?category=${col.slug}`}
                className="group block"
                onMouseEnter={() => setCursorLabel('Explore')}
                onMouseLeave={() => setCursorLabel(null)}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEAE2]">
                  <LuxuryImage
                    src={col.image}
                    alt={col.title}
                    objectPosition={col.objectPosition}
                    wrapperClassName="w-full h-full"
                    className="transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1A1918]/55 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute inset-x-6 bottom-6 text-[#FAF8F5]">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-[#E6DDD1]">
                      {col.countLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-[28px] leading-tight">
                      {col.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#57514A] leading-relaxed">
                  {col.subtitle}
                </p>
              </Link>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* 3. Best Sellers Grid */}
      <section className="bg-[#F3EFEA] border-y border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <RevealSection>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                  Most Requested
                </p>
                <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-tight text-[#1A1918]">
                  House Signatures
                </h2>
              </div>
              <Link
                to="/shop?sort=popularity"
                className="editorial-link text-[13px] tracking-[0.06em] text-[#1A1918] whitespace-nowrap self-start sm:self-auto"
              >
                Shop All Best Sellers
              </Link>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
            {bestSellers.map((product, idx) => (
              <RevealSection key={product.id} delayMs={idx * 70}>
                <ProductCard product={product} />
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Brand Storytelling Section */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <RevealSection className="lg:col-span-7">
            <div className="w-full h-full min-h-[340px] lg:min-h-[540px] aspect-[16/10] lg:aspect-auto">
              <LuxuryImage
                src={ASSETS.atelierStory}
                alt="Inside the AUREVÉ Parisian atelier workroom"
                objectPosition="center center"
                wrapperClassName="w-full h-full"
              />
            </div>
          </RevealSection>

          <RevealSection
            delayMs={120}
            className="lg:col-span-5 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">
                The Maison · Paris
              </p>
              <h2 className="mt-3 font-serif text-[36px] sm:text-[44px] leading-[1.08] text-[#1A1918]">
                Restraint, proportion, and quiet permanence.
              </h2>
              <p className="mt-6 text-[15px] leading-[1.7] text-[#57514A]">
                Every AUREVÉ silhouette begins on a pale travertine drafting table on Rue Saint-Honoré. We partner exclusively with third-generation mills in Biella, tanneries in Tuscany, and perfumers in Grasse—producing small numbered runs crafted to soften, mold, and endure across decades rather than fleeting seasons.
              </p>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2.5 text-[12px] tracking-[0.15em] uppercase text-[#1A1918] border-b border-[#1A1918] pb-1.5 hover:text-[#9C8158] hover:border-[#9C8158] transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="mt-12 pt-8 border-t border-[#E2DBD1] grid grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-[30px] leading-none tabular text-[#1A1918]">18h</p>
                <p className="mt-2 text-xs text-[#6E665D]">Hand-felled finishing per coat</p>
              </div>
              <div>
                <p className="font-serif text-[30px] leading-none tabular text-[#1A1918]">60</p>
                <p className="mt-2 text-xs text-[#6E665D]">Numbered seasonal editions</p>
              </div>
              <div>
                <p className="font-serif text-[30px] leading-none tabular text-[#1A1918]">100%</p>
                <p className="mt-2 text-xs text-[#6E665D]">Traceable natural fibers</p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 5. New Arrivals Section */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 lg:pb-28">
        <RevealSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E2DBD1] mb-10">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                Autumn–Winter Edition
              </p>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-tight text-[#1A1918]">
                New Arrivals
              </h2>
            </div>

            <div className="flex items-center gap-5 overflow-x-auto pb-1">
              {[
                { key: 'all', label: 'All New' },
                { key: 'tailoring', label: 'Tailoring' },
                { key: 'leather-goods', label: 'Leather' },
                { key: 'knitwear', label: 'Knitwear' },
                { key: 'fragrance', label: 'Fragrance' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setArrivalTab(tab.key)}
                  className={`text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                    arrivalTab === tab.key
                      ? 'text-[#1A1918] border-[#1A1918] font-medium'
                      : 'text-[#6E665D] border-transparent hover:text-[#1A1918]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Promotional Banner */}
      <section className="bg-[#1A1918] text-[#FAF8F5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-24 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-[640px]">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89D74]">
              Private Client Privilege
            </p>
            <h2 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.1] text-[#FAF8F5]">
              Complimentary monogramming & 10% off your first order.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#CFC4B4]">
              Enter privilege code <span className="text-[#FAF8F5] tracking-[0.1em] font-medium">AUREVE10</span> at checkout. Every order arrives wrapped in unbleached cotton linen with insured courier delivery.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#B89D74] text-[#FAF8F5] text-[12px] tracking-[0.16em] uppercase hover:bg-[#B89D74] hover:text-[#1A1918] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
          </Link>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <RevealSection>
          <div className="max-w-[540px] mb-14">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
              Client Perspectives
            </p>
            <h2 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-tight text-[#1A1918]">
              Worn & Lived With
            </h2>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-0 lg:divide-x lg:divide-[#E2DBD1]">
          {TESTIMONIALS.map((item, idx) => (
            <RevealSection
              key={item.id}
              delayMs={idx * 90}
              className={`${idx === 0 ? 'lg:pr-10' : idx === 1 ? 'lg:px-10' : 'lg:pl-10'} flex flex-col justify-between`}
            >
              <blockquote className="font-serif text-[21px] sm:text-[23px] leading-[1.48] text-[#1A1918]">
                “{item.quote}”
              </blockquote>
              <div className="mt-8 pt-5 border-t border-[#EAE4DC]">
                <p className="text-sm font-medium text-[#1A1918]">{item.author}</p>
                <p className="text-xs text-[#6E665D] mt-0.5">
                  {item.role} · {item.location}
                </p>
                <p className="text-xs text-[#9C8158] mt-2">{item.productPurchased}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* 8. Instagram-Inspired Visual Gallery */}
      <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                Visual Journal
              </p>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[40px] leading-tight text-[#1A1918]">
                @aureve.maison
              </h2>
            </div>
            <p className="text-sm text-[#57514A]">
              Moments from our Parisian courtyard, Florentine workshop, and private clients.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {GALLERY_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setActiveGalleryPost(post)}
                onMouseEnter={() => setCursorLabel('Inspect')}
                onMouseLeave={() => setCursorLabel(null)}
                className="group relative aspect-[4/5] w-full overflow-hidden bg-[#EAE4DC] text-left cursor-pointer"
              >
                <LuxuryImage
                  src={post.image}
                  alt={post.caption}
                  objectPosition={post.objectPosition}
                  filterClass={post.filterClass}
                  wrapperClassName="w-full h-full"
                  className="transition-transform duration-700 ease-luxury group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[#1A1918]/0 group-hover:bg-[#1A1918]/38 transition-colors duration-300 flex items-end p-4 sm:p-5">
                  <div className="text-[#FAF8F5] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <p className="text-[11px] tracking-[0.1em] uppercase text-[#E6DDD1]">
                      {post.location}
                    </p>
                    <p className="mt-1 text-xs line-clamp-2">{post.featuredProductName}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter Subscription */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <RevealSection className="max-w-[580px] mx-auto text-center">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">
            Private Dispatches
          </p>
          <h2 className="mt-3 font-serif text-[34px] sm:text-[42px] leading-tight text-[#1A1918]">
            Join the Maison List
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#57514A]">
            Receive quiet invitations to private trunk shows, numbered seasonal releases, and architectural stories from our atelier.
          </p>

          {newsletterEmail ? (
            <div className="mt-8 inline-flex items-center gap-2.5 text-sm text-[#1A1918] border-b border-[#9C8158] pb-2">
              <Check className="w-4 h-4 text-[#9C8158]" strokeWidth={1.5} />
              <span>Subscribed with {newsletterEmail}</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="mt-9 max-w-[460px] mx-auto" noValidate>
              <div className="flex flex-col sm:flex-row sm:items-center border-b border-[#1A1918] pb-2 gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent text-sm text-[#1A1918] placeholder:text-[#8C8276] focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  className="text-[12px] tracking-[0.16em] uppercase text-[#1A1918] hover:text-[#9C8158] transition-colors whitespace-nowrap py-1.5 font-medium cursor-pointer self-start sm:self-auto"
                >
                  Subscribe
                </button>
              </div>
              {emailError && (
                <p className="mt-2.5 text-xs text-[#8E3B2E] text-left">{emailError}</p>
              )}
              <p className="mt-4 text-[11px] text-[#8C8276]">
                By subscribing you agree to receive occasional seasonal correspondence. Unsubscribe at any time.
              </p>
            </form>
          )}
        </RevealSection>
      </section>

      <GalleryLightbox
        post={activeGalleryPost}
        onClose={() => setActiveGalleryPost(null)}
      />
    </div>
  );
}
