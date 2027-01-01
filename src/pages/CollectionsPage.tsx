import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CURATED_COLLECTIONS } from '../data/content';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { RevealSection } from '../components/RevealSection';

export function CollectionsPage() {
  const { setCursorLabel } = useStore();

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
            AUREVÉ Editions
          </p>
          <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-serif text-[42px] sm:text-[56px] leading-[1.04] text-[#1A1918]">
              Curated Collections
            </h1>
            <p className="text-sm sm:text-[15px] text-[#57514A] max-w-[460px] leading-relaxed">
              Four distinct expressions of quiet luxury—from permanent wardrobe architecture to individually numbered archival coats.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Editorial Collection Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 space-y-20 lg:space-y-28">
        {CURATED_COLLECTIONS.map((col, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <RevealSection key={col.slug}>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
                <Link
                  to={`/collections/${col.slug}`}
                  onMouseEnter={() => setCursorLabel('Explore')}
                  onMouseLeave={() => setCursorLabel(null)}
                  className={`group lg:col-span-7 block aspect-[4/3] lg:aspect-[16/11] overflow-hidden bg-[#EFEAE2] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <LuxuryImage
                    src={col.image}
                    alt={col.title}
                    objectPosition={col.objectPosition}
                    filterClass={col.filterClass}
                    wrapperClassName="w-full h-full"
                    className="transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
                  />
                </Link>

                <div
                  className={`lg:col-span-5 flex flex-col justify-between py-2 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-[11px] tracking-[0.14em] uppercase text-[#6E665D]">
                      <span className="tabular text-[#9C8158]">0{idx + 1}.</span>
                      <span>{col.kicker}</span>
                    </div>
                    <h2 className="mt-3 font-serif text-[36px] sm:text-[44px] leading-[1.06] text-[#1A1918]">
                      {col.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[#57514A]">
                      {col.editorialIntro}
                    </p>
                  </div>

                  <div className="mt-10 pt-6 border-t border-[#E2DBD1]">
                    <div className="flex items-center justify-between text-xs text-[#6E665D] mb-5">
                      <span>{col.seasonNote}</span>
                      <span className="tabular">{col.productIds.length} Pieces</span>
                    </div>
                    <Link
                      to={`/collections/${col.slug}`}
                      className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.15em] uppercase hover:bg-[#322F2C] transition-colors"
                    >
                      <span>View Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealSection>
          );
        })}
      </section>
    </div>
  );
}
