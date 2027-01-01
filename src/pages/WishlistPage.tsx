import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, PRODUCTS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));
  const suggestions = PRODUCTS.filter((p) => !wishlist.includes(p.id)).slice(0, 4);

  const handleMoveAllToBag = () => {
    savedProducts.forEach((product) => {
      addToCart(product, { openDrawer: false });
    });
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">
              Personal Curation
            </p>
            <h1 className="mt-2 font-serif text-[40px] sm:text-[52px] leading-[1.05] text-[#1A1918]">
              Saved Wishlist
            </h1>
          </div>
          {savedProducts.length > 0 && (
            <div className="flex items-center gap-6">
              <span className="text-xs tabular text-[#6E665D]">
                {savedProducts.length} {savedProducts.length === 1 ? 'piece' : 'pieces'} saved
              </span>
              <button
                type="button"
                onClick={handleMoveAllToBag}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Add All to Bag</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        {savedProducts.length === 0 ? (
          <div className="py-24 px-6 border border-[#E2DBD1] bg-[#F3EFEA]/45 text-center max-w-[780px] mx-auto">
            <Heart className="w-9 h-9 text-[#9C8158] mx-auto mb-5" strokeWidth={1.2} />
            <h2 className="font-serif text-[34px] text-[#1A1918]">
              Your wishlist is currently quiet
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#57514A] max-w-[440px] mx-auto">
              Save coats, structured leather pieces, or fragrances to assemble a personal seasonal edit—stored seamlessly in your browser for your return.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.15em] uppercase hover:bg-[#322F2C] transition-colors"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
              <Link
                to="/new-arrivals"
                className="px-7 py-3.5 border border-[#CFC4B4] text-[#1A1918] text-xs tracking-[0.15em] uppercase hover:border-[#1A1918] transition-colors"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {savedProducts.map((product) => (
              <article key={product.id} className="flex flex-col border-b border-[#E2DBD1] pb-6">
                <div className="relative aspect-[3/4] w-full bg-[#EFEAE2] overflow-hidden group">
                  <Link to={`/product/${product.slug}`} className="block w-full h-full">
                    <LuxuryImage
                      src={product.images[0].src}
                      alt={product.name}
                      objectPosition={product.images[0].objectPosition}
                      zoomScale={product.images[0].zoomScale}
                      filterClass={product.images[0].filterClass}
                      wrapperClassName="w-full h-full"
                      className="transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute top-3 right-3 w-9 h-9 bg-[#FAF8F5]/90 flex items-center justify-center text-[#57514A] hover:text-[#1A1918] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                </div>

                <div className="pt-4 flex-1 flex flex-col">
                  <p className="text-[11px] tracking-[0.08em] uppercase text-[#6E665D]">
                    {product.categoryLabel}
                  </p>
                  <Link
                    to={`/product/${product.slug}`}
                    className="mt-1 font-serif text-[21px] leading-snug text-[#1A1918] hover:text-[#9C8158] transition-colors"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm tabular text-[#1A1918]">
                    {formatCurrency(product.price)}
                  </p>
                  <p className="mt-1.5 text-xs text-[#6E665D]">
                    {product.colors[0].name} · {product.sizes.join(' / ')}
                  </p>

                  <div className="mt-auto pt-5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => addToCart(product, { openDrawer: true })}
                      className="flex-1 py-3 bg-[#1A1918] text-[#FAF8F5] text-[11px] tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer"
                    >
                      Add to Bag
                    </button>
                    <Link
                      to={`/product/${product.slug}`}
                      className="px-4 py-3 border border-[#CFC4B4] text-[11px] tracking-[0.1em] uppercase text-[#1A1918] hover:border-[#1A1918] transition-colors flex items-center justify-center"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Recommended Additions */}
      <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                From the Salon
              </p>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[38px] text-[#1A1918]">
                Consider Adding
              </h2>
            </div>
            <Link to="/shop" className="editorial-link text-xs tracking-[0.06em] text-[#1A1918]">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
