import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORY_OPTIONS, formatCurrency, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.materials.some((m) => m.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <div
      className="fixed inset-0 z-50 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Search AUREVÉ"
    >
      <div
        className="absolute inset-0 bg-[#1A1918]/45 backdrop-blur-[2px]"
        onClick={closeSearch}
      />

      <div className="relative bg-[#FAF8F5] border-b border-[#E2DBD1] shadow-xl">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-8 md:py-10">
          <form onSubmit={handleSubmit} className="flex items-center gap-4 pb-5 border-b border-[#1A1918]">
            <Search className="w-5 h-5 text-[#57514A] shrink-0" strokeWidth={1.4} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coats, leather totes, Santal Travertin..."
              className="w-full bg-transparent text-xl sm:text-2xl font-serif text-[#1A1918] placeholder:text-[#9D9488] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs tracking-[0.06em] text-[#57514A] hover:text-[#1A1918] whitespace-nowrap cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-2 -mr-2 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </form>

          {/* Suggested Categories */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-xs text-[#6E665D]">
            <span className="text-[#1A1918] font-medium">Explore:</span>
            {CATEGORY_OPTIONS.filter((c) => c.value !== 'all').map((cat) => (
              <Link
                key={cat.value}
                to={`/shop?category=${cat.value}`}
                onClick={closeSearch}
                className="editorial-link hover:text-[#1A1918] transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>

          {/* Results */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs tracking-[0.06em] text-[#6E665D]">
                {query.trim()
                  ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query.trim()}”`
                  : 'Signature Pieces'}
              </p>
              {query.trim() && results.length > 0 && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 text-xs text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
                >
                  <span>View all in shop</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <div className="py-10 text-center border-t border-[#EAE4DC]">
                <p className="font-serif text-xl text-[#1A1918]">No pieces matched your search</p>
                <p className="mt-1.5 text-sm text-[#6E665D]">
                  Try searching for cashmere, tote, blazer, or fragrance.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {results.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <LuxuryImage
                      src={product.images[0].src}
                      alt={product.images[0].alt}
                      objectPosition={product.images[0].objectPosition}
                      zoomScale={product.images[0].zoomScale}
                      filterClass={product.images[0].filterClass}
                      wrapperClassName="aspect-[3/4] w-full"
                      className="group-hover:scale-[1.04] transition-transform duration-500 ease-luxury"
                    />
                    <div className="mt-3">
                      <p className="text-[11px] text-[#6E665D] tracking-[0.04em]">
                        {product.categoryLabel}
                      </p>
                      <p className="font-serif text-[17px] text-[#1A1918] group-hover:text-[#9C8158] transition-colors leading-snug">
                        {product.name}
                      </p>
                      <p className="text-xs tabular text-[#57514A] mt-0.5">
                        {formatCurrency(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
