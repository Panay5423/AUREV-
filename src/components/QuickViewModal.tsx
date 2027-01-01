import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Minus, Plus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/products';
import { LuxuryImage } from './LuxuryImage';

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setColorIdx(0);
      setSize(quickViewProduct.sizes[0]);
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const activeColor = product.colors[colorIdx] ?? product.colors[0];
  const saved = isWishlisted(product.id);
  const primaryImg = product.images[0];

  const handleAdd = () => {
    addToCart(product, {
      color: activeColor.name,
      colorHex: activeColor.hex,
      size: size || product.sizes[0],
      quantity,
      openDrawer: true,
    });
    closeQuickView();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        className="absolute inset-0 bg-[#11100F]/65 backdrop-blur-[2px]"
        onClick={closeQuickView}
      />

      <div className="relative w-full max-w-[920px] max-h-[92vh] overflow-y-auto bg-[#FAF8F5] grid grid-cols-1 md:grid-cols-12 shadow-2xl animate-slide-up">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#FAF8F5]/90 flex items-center justify-center text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Image */}
        <div className="md:col-span-6 aspect-[3/4] md:aspect-auto md:min-h-[540px] bg-[#EFEAE2]">
          <LuxuryImage
            src={primaryImg.src}
            alt={primaryImg.alt}
            objectPosition={primaryImg.objectPosition}
            zoomScale={primaryImg.zoomScale}
            filterClass={activeColor.filterClass ?? primaryImg.filterClass}
            wrapperClassName="w-full h-full"
          />
        </div>

        {/* Details */}
        <div className="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#6E665D]">
              {product.categoryLabel}
              {product.tag ? ` · ${product.tag}` : ''}
            </p>
            <h2 className="mt-2 font-serif text-[32px] leading-[1.1] text-[#1A1918]">
              {product.name}
            </h2>
            <p className="mt-1 text-sm text-[#6E665D]">{product.subtitle}</p>
            <p className="mt-4 text-xl tabular text-[#1A1918]">
              {formatCurrency(product.price)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#57514A]">
              {product.shortDescription}
            </p>

            {/* Colors */}
            <div className="mt-6">
              <p className="text-xs text-[#6E665D] mb-2.5">
                Shade: <span className="text-[#1A1918] font-medium">{activeColor.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    aria-label={`Select color ${c.name}`}
                    className={`w-8 h-8 rounded-full p-0.5 border transition-colors cursor-pointer ${
                      colorIdx === idx ? 'border-[#1A1918]' : 'border-transparent hover:border-[#CFC4B4]'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full border border-[#CFC4B4]/70"
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mt-5">
              <p className="text-xs text-[#6E665D] mb-2.5">
                Size: <span className="text-[#1A1918] font-medium">{size}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-w-[46px] h-10 px-3 text-xs border transition-colors cursor-pointer ${
                      size === s
                        ? 'bg-[#1A1918] text-[#FAF8F5] border-[#1A1918]'
                        : 'border-[#CFC4B4] text-[#1A1918] hover:border-[#1A1918]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E2DBD1]">
            <div className="flex items-stretch gap-2.5">
              <div className="inline-flex items-center border border-[#CFC4B4] h-11 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-full flex items-center justify-center text-[#57514A] hover:text-[#1A1918] cursor-pointer"
                >
                  <Minus className="w-3 h-3" strokeWidth={1.5} />
                </button>
                <span className="w-8 text-center text-xs tabular text-[#1A1918]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-full flex items-center justify-center text-[#57514A] hover:text-[#1A1918] cursor-pointer"
                >
                  <Plus className="w-3 h-3" strokeWidth={1.5} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-11 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer"
              >
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-11 h-11 border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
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

            <Link
              to={`/product/${product.slug}`}
              onClick={closeQuickView}
              className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#57514A] hover:text-[#1A1918] transition-colors"
            >
              <span>View Full Product Details</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
