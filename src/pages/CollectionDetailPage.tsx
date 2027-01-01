import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CURATED_COLLECTIONS, getCuratedCollectionBySlug } from '../data/content';
import { PRODUCTS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';

export function CollectionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const collection = getCuratedCollectionBySlug(slug);

  if (!collection) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#FAF8F5]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#6E665D]">Archive</p>
        <h1 className="mt-3 font-serif text-4xl text-[#1A1918]">Collection not found</h1>
        <p className="mt-3 text-sm text-[#57514A] max-w-[380px]">
          Browse all four permanent and limited-edition collections curated by the maison.
        </p>
        <Link
          to="/collections"
          className="mt-8 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase"
        >
          View All Collections
        </Link>
      </div>
    );
  }

  const products = collection.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherCollections = CURATED_COLLECTIONS.filter((c) => c.slug !== collection.slug);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Split Hero */}
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] text-[#57514A] hover:text-[#1A1918] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>All Collections</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
                  {collection.kicker}
                </p>
                <h1 className="mt-3 font-serif text-[42px] sm:text-[54px] lg:text-[62px] leading-[1.03] text-[#1A1918]">
                  {collection.title}
                </h1>
                <p className="mt-5 text-[16px] leading-[1.7] text-[#46413B] max-w-[520px]">
                  {collection.editorialIntro}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-[#DFD8CD]">
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-3">
                  Collection Notes
                </p>
                <ul className="space-y-2 text-sm text-[#57514A]">
                  {collection.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="text-[#9C8158]">·</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[4/5] lg:aspect-auto lg:min-h-[480px] bg-[#EAE4DC]">
              <LuxuryImage
                src={collection.image}
                alt={collection.title}
                objectPosition={collection.objectPosition}
                filterClass={collection.filterClass}
                wrapperClassName="w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Pieces */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-[#E2DBD1]">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#6E665D]">
              {collection.seasonNote}
            </p>
            <h2 className="mt-1.5 font-serif text-[32px] sm:text-[38px] text-[#1A1918]">
              Pieces in this Edit
            </h2>
          </div>
          <span className="text-xs tabular text-[#6E665D]">
            {products.length} curated {products.length === 1 ? 'piece' : 'pieces'}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12 lg:gap-x-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Other Collections */}
      <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-[30px] sm:text-[36px] text-[#1A1918]">
              Continue Exploring
            </h2>
            <Link
              to="/shop"
              className="editorial-link text-xs tracking-[0.06em] text-[#1A1918]"
            >
              Shop Full Catalog
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {otherCollections.map((other) => (
              <Link
                key={other.slug}
                to={`/collections/${other.slug}`}
                className="group block border-b border-[#DCD4C8] pb-5"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE4DC]">
                  <LuxuryImage
                    src={other.image}
                    alt={other.title}
                    objectPosition={other.objectPosition}
                    wrapperClassName="w-full h-full"
                    className="transition-transform duration-700 ease-luxury group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.1em] uppercase text-[#6E665D]">
                      {other.kicker}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-[#1A1918] group-hover:text-[#9C8158] transition-colors">
                      {other.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9C8158] shrink-0" strokeWidth={1.4} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
