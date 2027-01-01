import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { LuxuryImage } from '../components/LuxuryImage';
import { RevealSection } from '../components/RevealSection';

export function NewArrivalsPage() {
  const [filterCat, setFilterCat] = useState<string>('all');

  const arrivals = useMemo(
    () =>
      [...PRODUCTS]
        .filter((p) => p.isNewArrival)
        .sort((a, b) => b.releaseOrder - a.releaseOrder),
    []
  );

  const visible = useMemo(() => {
    if (filterCat === 'all') return arrivals;
    return arrivals.filter((p) => p.category === filterCat);
  }, [arrivals, filterCat]);

  const tabs = [
    { key: 'all', label: `All New (${arrivals.length})` },
    { key: 'outerwear', label: 'Outerwear' },
    { key: 'tailoring', label: 'Tailoring' },
    { key: 'leather-goods', label: 'Leather Goods' },
    { key: 'knitwear', label: 'Knitwear' },
    { key: 'fragrance', label: 'Fragrance' },
  ];

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Large Editorial Campaign Banner */}
      <section className="relative min-h-[60vh] lg:min-h-[68vh] flex items-end overflow-hidden bg-[#1A1918]">
        <img
          src={ASSETS.heroCampaign}
          alt="Collection No. 04 New Arrivals campaign"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[72%_20%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100F]/82 via-[#11100F]/32 to-transparent"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pb-14 lg:pb-20 pt-28">
          <div className="max-w-[660px] text-[#FAF8F5]">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#D8C5A8]">
              Autumn–Winter Edition · Collection No. 04
            </p>
            <h1 className="mt-3 font-serif text-[44px] sm:text-[58px] lg:text-[66px] leading-[1.02]">
              New Arrivals
            </h1>
            <p className="mt-5 text-[15px] sm:text-[16px] leading-relaxed text-[#E6DDD1] max-w-[500px]">
              Newly completed outerwear, structured calfskin miniatures, featherweight silk-cashmere knits, and our small-batch extrait—just released from the Paris workroom.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#E2DBD1] bg-[#F3EFEA]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6 overflow-x-auto pb-1 sm:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilterCat(tab.key)}
                className={`text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                  filterCat === tab.key
                    ? 'text-[#1A1918] border-[#1A1918] font-medium'
                    : 'text-[#6E665D] border-transparent hover:text-[#1A1918]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#6E665D] tabular shrink-0">
            {visible.length} newly launched {visible.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </section>

      {/* Arrivals Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12 lg:gap-x-7">
          {visible.map((product, idx) => (
            <RevealSection key={product.id} delayMs={idx * 70}>
              <ProductCard product={product} />
            </RevealSection>
          ))}
        </div>
      </section>

      {/* Seasonal Editorial Feature Split */}
      <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <RevealSection className="lg:col-span-6 aspect-[4/5] lg:aspect-auto lg:min-h-[500px]">
            <LuxuryImage
              src={ASSETS.silkBlazer}
              alt="Solène Wool-Silk Blazer layered with Céleste Rollneck"
              objectPosition="center 22%"
              wrapperClassName="w-full h-full"
            />
          </RevealSection>

          <RevealSection
            delayMs={100}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">
              Look 04 · Styling Study
            </p>
            <h2 className="mt-3 font-serif text-[36px] sm:text-[44px] leading-[1.08] text-[#1A1918]">
              Tone-on-tone tailoring for cooler mornings.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#57514A] max-w-[480px]">
              Pair the newly cut Solène Blazer in Charcoal Anthracite over the featherweight Céleste Silk-Cashmere Rollneck in Chalk Ivory. Finish with the Rivoli Mini Satchel for unhurried architectural contrast.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/collections/essentials"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors"
              >
                <span>Explore Essentials</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
              <Link
                to="/collections"
                className="editorial-link text-xs tracking-[0.08em] uppercase text-[#1A1918]"
              >
                All Curated Collections
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
