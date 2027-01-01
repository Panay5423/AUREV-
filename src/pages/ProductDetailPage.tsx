import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronDown,
  Clock,
  Globe,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  formatCurrency,
  getProductBySlug,
  getRelatedProducts,
  PRODUCTS,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';
import { SizeGuideModal } from '../components/SizeGuideModal';

export function ProductDetailPage() {
  const { slug, id } = useParams<{ slug?: string; id?: string }>();
  const product = getProductBySlug(id ?? slug);
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    setCursorLabel,
    recentlyViewed,
    trackProductView,
  } = useStore();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string>('specifications');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const [isZooming, setIsZooming] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [zoomModalOpen, setZoomModalOpen] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColorIdx(0);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
      setActiveImageIdx(0);
      setOpenAccordion('specifications');
      trackProductView(product.id);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [product?.id, trackProductView]);

  const recentlyViewedProducts = useMemo(() => {
    if (!product) return [];
    return recentlyViewed
      .filter((rid) => rid !== product.id)
      .map((rid) => PRODUCTS.find((p) => p.id === rid))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .slice(0, 4);
  }, [recentlyViewed, product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#FAF8F5]">
        <p className="text-xs tracking-[0.14em] uppercase text-[#6E665D]">404 · Not Found</p>
        <h1 className="mt-3 font-serif text-4xl text-[#1A1918]">Piece unavailable</h1>
        <p className="mt-3 text-sm text-[#57514A] max-w-[380px]">
          This seasonal garment may have concluded its numbered run. Explore our current collection.
        </p>
        <Link
          to="/shop"
          className="mt-8 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const saved = isWishlisted(product.id);
  const related = getRelatedProducts(product, 4);

  const combinedFilter =
    activeImageIdx === 0 && activeColor.filterClass
      ? activeColor.filterClass
      : activeImage.filterClass ?? '';

  const handleMouseMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleAddToBag = () => {
    addToCart(product, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: selectedSize || product.sizes[0],
      quantity,
      openDrawer: true,
    });
  };

  const specRows = [
    { label: 'Reference SKU', value: product.sku },
    { label: 'Department', value: product.categoryLabel },
    { label: 'Primary Material', value: product.materials[0] },
    { label: 'Crafted In', value: product.origin },
    { label: 'Available Shades', value: product.colors.map((c) => c.name).join(', ') },
    { label: 'Edition Status', value: product.tag ?? 'Permanent Collection' },
  ];

  const accordions = [
    {
      id: 'specifications',
      title: 'Product Specifications',
      content: (
        <dl className="divide-y divide-[#EAE4DC] text-sm">
          {specRows.map((row) => (
            <div key={row.label} className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#6E665D] shrink-0">{row.label}</dt>
              <dd className="text-[#1A1918] text-right">{row.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: 'materials',
      title: 'Materials & Composition',
      content: (
        <ul className="space-y-2 text-sm text-[#57514A] leading-relaxed">
          {product.materials.map((m) => (
            <li key={m} className="flex items-start gap-2.5">
              <span className="text-[#9C8158] mt-1">·</span>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'care',
      title: 'Garment Care & Preservation',
      content: (
        <ul className="space-y-2 text-sm text-[#57514A] leading-relaxed">
          {product.care.map((c) => (
            <li key={c} className="flex items-start gap-2.5">
              <span className="text-[#9C8158] mt-1">·</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="bg-[#FAF8F5] pb-20 lg:pb-0">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-6 text-xs text-[#6E665D]"
      >
        <ol className="flex items-center flex-wrap gap-2">
          <li>
            <Link to="/" className="hover:text-[#1A1918] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/shop" className="hover:text-[#1A1918] transition-colors">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to={`/shop?category=${product.category}`}
              className="hover:text-[#1A1918] transition-colors"
            >
              {product.categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-[#1A1918] truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main Split PDP */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery + Interactive Hover Zoom */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-[88px] shrink-0 pb-1 sm:pb-0">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}: ${img.alt}`}
                  className={`relative shrink-0 w-[68px] sm:w-full aspect-[3/4] overflow-hidden border transition-colors cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#1A1918]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <LuxuryImage
                    src={img.src}
                    alt={img.alt}
                    objectPosition={img.objectPosition}
                    zoomScale={img.zoomScale}
                    filterClass={idx === 0 && activeColor.filterClass ? activeColor.filterClass : img.filterClass}
                    wrapperClassName="w-full h-full"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 min-w-0">
              <div
                className="relative aspect-[3/4] w-full bg-[#EFEAE2] overflow-hidden cursor-zoom-in"
                onMouseEnter={() => {
                  setIsZooming(true);
                  setCursorLabel('Zoom');
                }}
                onMouseLeave={() => {
                  setIsZooming(false);
                  setCursorLabel(null);
                }}
                onMouseMove={handleMouseMoveZoom}
                onClick={() => setZoomModalOpen(true)}
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  referrerPolicy="no-referrer"
                  style={{
                    objectPosition: activeImage.objectPosition ?? 'center center',
                    transformOrigin: isZooming
                      ? `${zoomOrigin.x}% ${zoomOrigin.y}%`
                      : activeImage.objectPosition ?? 'center center',
                    transform: isZooming
                      ? `scale(${Math.max(2.05, (activeImage.zoomScale ?? 1) * 1.65)})`
                      : activeImage.zoomScale
                      ? `scale(${activeImage.zoomScale})`
                      : 'scale(1)',
                  }}
                  className={`w-full h-full object-cover transition-transform duration-200 ease-out ${combinedFilter}`}
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomModalOpen(true);
                  }}
                  aria-label="Inspect image full screen"
                  className="absolute bottom-4 right-4 w-9 h-9 bg-[#FAF8F5]/90 backdrop-blur-xs flex items-center justify-center text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
              {activeImage.caption && (
                <p className="mt-3 text-xs text-[#6E665D] italic">
                  {activeImage.caption}
                </p>
              )}
            </div>
          </div>

          {/* Right: Sticky Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <div className="pb-6 border-b border-[#E2DBD1]">
              <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.14em] uppercase text-[#6E665D]">
                <span>{product.categoryLabel}</span>
                {product.tag && <span className="text-[#9C8158]">{product.tag}</span>}
              </div>

              <h1 className="mt-2 font-serif text-[34px] sm:text-[42px] leading-[1.08] text-[#1A1918]">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm text-[#6E665D]">{product.subtitle}</p>

              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-[22px] tabular text-[#1A1918] font-normal">
                  {formatCurrency(product.price)}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-[#57514A]">
                  <Star className="w-3.5 h-3.5 text-[#9C8158] fill-[#9C8158]" strokeWidth={1.2} />
                  <span className="tabular font-medium text-[#1A1918]">{product.rating.toFixed(1)}</span>
                  <span className="text-[#8C8276]">({product.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <p className="mt-6 text-[15px] leading-[1.68] text-[#46413B]">
              {product.shortDescription}
            </p>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#6E665D] italic">
              {product.editorialNote}
            </p>

            {/* Color Selection */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="tracking-[0.1em] uppercase text-[#6E665D]">Shade</span>
                <span className="text-[#1A1918] font-medium">{activeColor.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => {
                      setSelectedColorIdx(idx);
                      setActiveImageIdx(0);
                    }}
                    aria-label={`Select color ${color.name}`}
                    className={`w-9 h-9 rounded-full p-0.5 border transition-colors cursor-pointer ${
                      selectedColorIdx === idx
                        ? 'border-[#1A1918]'
                        : 'border-transparent hover:border-[#CFC4B4]'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-[#CFC4B4]/70"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="tracking-[0.1em] uppercase text-[#6E665D]">
                  Size · <span className="text-[#1A1918] normal-case tracking-normal font-medium">{selectedSize}</span>
                </span>
                {product.sizes.length > 1 && product.category !== 'fragrance' && (
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#57514A] hover:text-[#1A1918] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" strokeWidth={1.4} />
                    <span>Size Guide</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[54px] h-11 px-4 text-xs tracking-[0.08em] border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#1A1918] text-[#FAF8F5] border-[#1A1918]'
                        : 'bg-transparent text-[#1A1918] border-[#CFC4B4] hover:border-[#1A1918]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="mt-8 flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[#CFC4B4] h-12 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
                <span className="w-9 text-center text-sm tabular text-[#1A1918]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="flex-1 h-12 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer px-4"
              >
                Add to Bag · {formatCurrency(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-12 h-12 border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  saved
                    ? 'border-[#9C8158] text-[#9C8158] bg-[#F3EFEA]'
                    : 'border-[#CFC4B4] text-[#1A1918] hover:border-[#1A1918]'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.4}
                  fill={saved ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Delivery Information Panel */}
            <div className="mt-7 p-4 sm:p-5 bg-[#F3EFEA] border border-[#E2DBD1] space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#9C8158] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <p className="text-[#1A1918] font-medium">{product.stockNote}</p>
                  <p className="text-[#6E665D] mt-0.5">Order before 14:00 for same-day Paris dispatch</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#9C8158] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <p className="text-[#1A1918] font-medium">Complimentary Standard Courier ($450+)</p>
                  <p className="text-[#6E665D] mt-0.5">Estimated delivery: 4–6 business days · Express 1–2 days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="w-4 h-4 text-[#9C8158] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <p className="text-[#1A1918] font-medium">Complimentary 30-Day Returns</p>
                  <p className="text-[#6E665D] mt-0.5">Scheduled courier collection from your residence</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#9C8158] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div className="flex items-center justify-between w-full gap-2">
                  <span className="text-[#6E665D]">Signature presentation box included</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9C8158] shrink-0" strokeWidth={1.4} />
                </div>
              </div>
            </div>

            {/* Accordions */}
            <div className="mt-8 border-t border-[#E2DBD1] divide-y divide-[#E2DBD1]">
              {accordions.map((acc) => {
                const open = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(open ? '' : acc.id)}
                      aria-expanded={open}
                      className="w-full py-4 flex items-center justify-between text-left text-xs tracking-[0.1em] uppercase text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                        strokeWidth={1.4}
                      />
                    </button>
                    {open && <div className="pb-5 animate-fade-in">{acc.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                Complete the Silhouette
              </p>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[38px] text-[#1A1918]">
                Related Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="editorial-link text-xs tracking-[0.06em] text-[#1A1918]"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed Products */}
      {recentlyViewedProducts.length > 0 && (
        <section className="bg-[#FAF8F5] border-t border-[#E2DBD1] py-20 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                  Your Session
                </p>
                <h2 className="mt-2 font-serif text-[30px] sm:text-[36px] text-[#1A1918]">
                  Recently Viewed
                </h2>
              </div>
              <Link
                to="/wishlist"
                className="editorial-link text-xs tracking-[0.06em] text-[#1A1918]"
              >
                Saved Wishlist
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
              {recentlyViewedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Buy Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E2DBD1] px-4 py-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-serif text-base text-[#1A1918] truncate">{product.name}</p>
          <p className="text-xs tabular text-[#57514A]">{formatCurrency(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="px-6 py-3 bg-[#1A1918] text-[#FAF8F5] text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 cursor-pointer"
        >
          Add to Bag
        </button>
      </div>

      {/* Fullscreen Image Zoom Modal */}
      {zoomModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#11100F]/92 flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setZoomModalOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomModalOpen(false)}
            aria-label="Close zoom preview"
            className="absolute top-5 right-5 p-2 text-[#FAF8F5] hover:text-[#B89D74] transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" strokeWidth={1.4} />
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] max-w-[92vw] object-contain ${combinedFilter}`}
          />
        </div>
      )}

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        categoryLabel={product.categoryLabel}
      />
    </div>
  );
}
