import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Grid2X2,
  Grid3X3,
  LayoutGrid,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORY_OPTIONS, formatCurrency, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/ProductSkeleton';

type SortKey = 'featured' | 'newest' | 'popularity' | 'price-asc' | 'price-desc';
type GridCols = 2 | 3 | 4;
type PriceRangeKey = 'all' | 'under-500' | '500-1200' | '1200-plus';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const PRICE_RANGES: { value: PriceRangeKey; label: string }[] = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-500', label: 'Under $500' },
  { value: '500-1200', label: '$500 – $1,200' },
  { value: '1200-plus', label: '$1,200+' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSort = (searchParams.get('sort') as SortKey) || 'featured';
  const initialQuery = searchParams.get('q') || '';
  const initialPrice = (searchParams.get('price') as PriceRangeKey) || 'all';

  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [query, setQuery] = useState(initialQuery);
  const [priceRange, setPriceRange] = useState<PriceRangeKey>(initialPrice);
  const [maxPriceCap, setMaxPriceCap] = useState<number>(2500);
  const [gridCols, setGridCols] = useState<GridCols>(4);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setSortBy((searchParams.get('sort') as SortKey) || 'featured');
    setQuery(searchParams.get('q') || '');
    setPriceRange((searchParams.get('price') as PriceRangeKey) || 'all');
  }, [searchParams]);

  const triggerFilterTransition = () => {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 180);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete('category');
    else next.set('category', value);
    setSearchParams(next, { replace: true });
    triggerFilterTransition();
  };

  const handleSortChange = (value: SortKey) => {
    setSortBy(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'featured') next.delete('sort');
    else next.set('sort', value);
    setSearchParams(next, { replace: true });
    triggerFilterTransition();
  };

  const handlePriceRangeChange = (value: PriceRangeKey) => {
    setPriceRange(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'all') next.delete('price');
    else next.set('price', value);
    setSearchParams(next, { replace: true });
    if (value === 'under-500') setMaxPriceCap(500);
    else if (value === '500-1200') setMaxPriceCap(1200);
    else setMaxPriceCap(2500);
    triggerFilterTransition();
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (!value.trim()) next.delete('q');
    else next.set('q', value);
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setCategory('all');
    setSortBy('featured');
    setQuery('');
    setPriceRange('all');
    setMaxPriceCap(2500);
    setSearchParams({}, { replace: true });
    triggerFilterTransition();
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCategory = category === 'all' || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.materials.some((m) => m.toLowerCase().includes(q));

      let matchPrice = p.price <= maxPriceCap;
      if (priceRange === 'under-500') matchPrice = matchPrice && p.price < 500;
      else if (priceRange === '500-1200') matchPrice = matchPrice && p.price >= 500 && p.price <= 1200;
      else if (priceRange === '1200-plus') matchPrice = matchPrice && p.price > 1200;

      return matchCategory && matchQuery && matchPrice;
    });

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list = [...list].sort((a, b) => b.releaseOrder - a.releaseOrder);
        break;
      case 'popularity':
        list = [...list].sort((a, b) => b.popularity - a.popularity);
        break;
      default:
        break;
    }

    return list;
  }, [category, query, sortBy, priceRange, maxPriceCap]);

  const activeCategoryLabel =
    CATEGORY_OPTIONS.find((c) => c.value === category)?.label || 'All Pieces';

  const hasActiveFilters =
    category !== 'all' ||
    Boolean(query.trim()) ||
    sortBy !== 'featured' ||
    priceRange !== 'all' ||
    maxPriceCap < 2500;

  const gridClass =
    gridCols === 2
      ? 'grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12'
      : gridCols === 3
      ? 'grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 lg:gap-x-7';

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Page Header */}
      <section className="border-b border-[#E2DBD1] bg-[#F3EFEA]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
            Collection No. 04 · {activeCategoryLabel}
          </p>
          <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-serif text-[40px] sm:text-[52px] leading-[1.05] text-[#1A1918]">
              {activeCategoryLabel}
            </h1>
            <p className="text-sm text-[#57514A] max-w-[440px] leading-relaxed">
              Timeless outerwear, sculptural calfskin leather goods, fine Biella suiting, and small-batch fragrances crafted for daily permanence.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Toolbar */}
      <section className="sticky top-16 md:top-[72px] z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col gap-3.5">
          {/* Top Row: Category Tabs + Search + Sort */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-6 overflow-x-auto pb-1 lg:pb-0">
              {CATEGORY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleCategoryChange(opt.value)}
                  className={`text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                    category === opt.value
                      ? 'text-[#1A1918] border-[#1A1918] font-medium'
                      : 'text-[#6E665D] border-transparent hover:text-[#1A1918]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 shrink-0">
              <div className="relative flex-1 sm:w-[210px]">
                <Search
                  className="w-3.5 h-3.5 text-[#6E665D] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.5}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search catalog..."
                  aria-label="Filter products by keyword"
                  className="w-full pl-5 pr-6 py-1.5 bg-transparent border-b border-[#CFC4B4] focus:border-[#1A1918] text-xs text-[#1A1918] placeholder:text-[#8C8276] focus:outline-none transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => handleQueryChange('')}
                    aria-label="Clear filter"
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-[#6E665D] hover:text-[#1A1918] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#6E665D]" strokeWidth={1.5} />
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value as SortKey)}
                  className="bg-transparent text-xs tracking-[0.04em] text-[#1A1918] py-1.5 pr-2 border-b border-[#CFC4B4] focus:border-[#1A1918] focus:outline-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Secondary Row: Price Range + Grid Controls */}
          <div className="pt-3 border-t border-[#EAE4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <div className="flex items-center gap-3 overflow-x-auto">
                <span className="text-[11px] tracking-[0.1em] uppercase text-[#6E665D] shrink-0">
                  Price:
                </span>
                {PRICE_RANGES.map((pr) => (
                  <button
                    key={pr.value}
                    type="button"
                    onClick={() => handlePriceRangeChange(pr.value)}
                    className={`text-xs whitespace-nowrap transition-colors cursor-pointer ${
                      priceRange === pr.value
                        ? 'text-[#1A1918] font-medium underline underline-offset-4'
                        : 'text-[#6E665D] hover:text-[#1A1918]'
                    }`}
                  >
                    {pr.label}
                  </button>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-3 pl-4 border-l border-[#E2DBD1]">
                <label htmlFor="price-cap" className="text-[11px] text-[#6E665D] tabular whitespace-nowrap">
                  Max {formatCurrency(maxPriceCap)}
                </label>
                <input
                  id="price-cap"
                  type="range"
                  min={300}
                  max={2500}
                  step={50}
                  value={maxPriceCap}
                  onChange={(e) => {
                    setPriceRange('all');
                    setMaxPriceCap(Number(e.target.value));
                  }}
                  className="w-24 accent-[#1A1918] cursor-pointer"
                />
              </div>
            </div>

            {/* Grid layout controls */}
            <div className="hidden sm:flex items-center gap-1 shrink-0" role="group" aria-label="Grid layout">
              <span className="text-[11px] tracking-[0.1em] uppercase text-[#6E665D] mr-2">
                View
              </span>
              {(
                [
                  { cols: 2 as GridCols, label: '2 columns', icon: Grid2X2 },
                  { cols: 3 as GridCols, label: '3 columns', icon: Grid3X3 },
                  { cols: 4 as GridCols, label: '4 columns', icon: LayoutGrid },
                ] as const
              ).map(({ cols, label, icon: Icon }) => (
                <button
                  key={cols}
                  type="button"
                  onClick={() => setGridCols(cols)}
                  aria-label={label}
                  aria-pressed={gridCols === cols}
                  className={`p-1.5 transition-colors cursor-pointer ${
                    gridCols === cols
                      ? 'text-[#1A1918] bg-[#EAE4DC]'
                      : 'text-[#8C8276] hover:text-[#1A1918]'
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.4} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="flex items-center justify-between mb-8 text-xs text-[#6E665D]">
          <p className="tabular">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="editorial-link text-[#1A1918] cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {isLoading ? (
          <div className={`grid ${gridClass}`}>
            {Array.from({ length: gridCols }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-[#E2DBD1] bg-[#F3EFEA]/50 px-6">
            <h2 className="font-serif text-3xl text-[#1A1918]">No pieces found</h2>
            <p className="mt-2 text-sm text-[#57514A] max-w-[400px] mx-auto">
              No garments matched your current filter criteria. Try expanding the price range or exploring another department.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-7 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className={`grid ${gridClass}`}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
