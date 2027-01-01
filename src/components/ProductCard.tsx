import { Link } from 'react-router-dom';
import { Eye, Heart, Plus } from 'lucide-react';
import { Product } from '../types/store';
import { formatCurrency } from '../data/products';
import { useStore } from '../context/StoreContext';
import { LuxuryImage } from './LuxuryImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView, setCursorLabel } = useStore();
  const saved = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setCursorLabel('View')}
      onMouseLeave={() => setCursorLabel(null)}
    >
      <div className="relative aspect-[3/4] w-full bg-[#EFEAE2] overflow-hidden">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <LuxuryImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            objectPosition={primaryImage.objectPosition}
            zoomScale={primaryImage.zoomScale}
            filterClass={primaryImage.filterClass}
            wrapperClassName="w-full h-full"
            className="transition-transform duration-700 ease-luxury group-hover:scale-[1.05]"
          />

          {secondaryImage && (
            <img
              src={secondaryImage.src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              loading="lazy"
              style={{
                objectPosition: secondaryImage.objectPosition ?? 'center center',
                transform: secondaryImage.zoomScale ? `scale(${secondaryImage.zoomScale})` : undefined,
                transformOrigin: secondaryImage.objectPosition ?? 'center center',
              }}
              className={`absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 ease-luxury group-hover:opacity-100 ${
                secondaryImage.filterClass ?? ''
              }`}
            />
          )}
        </Link>

        {/* Quiet single-line text label (no pill box) */}
        {product.tag && (
          <span className="absolute top-3.5 left-3.5 text-[11px] tracking-[0.08em] text-[#1A1918] bg-[#FAF8F5]/85 backdrop-blur-xs px-2 py-0.5 pointer-events-none">
            {product.tag}
          </span>
        )}

        {/* Right vertical utility cluster: Wishlist + Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-9 h-9 flex items-center justify-center bg-[#FAF8F5]/88 backdrop-blur-xs transition-all duration-200 cursor-pointer ${
              saved
                ? 'text-[#9C8158] opacity-100'
                : 'text-[#1A1918] hover:text-[#9C8158] md:opacity-0 md:group-hover:opacity-100 focus:opacity-100'
            }`}
          >
            <Heart
              className="w-4 h-4"
              strokeWidth={1.4}
              fill={saved ? 'currentColor' : 'none'}
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 hidden sm:flex items-center justify-center bg-[#FAF8F5]/88 backdrop-blur-xs text-[#1A1918] hover:text-[#9C8158] transition-all duration-200 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          >
            <Eye className="w-4 h-4" strokeWidth={1.4} />
          </button>
        </div>

        {/* Quick add bar sliding gently from bottom */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product, { openDrawer: true });
          }}
          className="absolute inset-x-3 bottom-3 py-2.5 bg-[#FAF8F5]/95 backdrop-blur-sm text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF8F5] text-[11px] tracking-[0.14em] uppercase transition-all duration-300 ease-luxury md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 focus:opacity-100 focus:translate-y-0 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Quick Add · {product.sizes[0]}</span>
        </button>
      </div>

      {/* Product Info — clean unboxed metadata */}
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.06em] text-[#6E665D]">
          <span className="truncate">{product.categoryLabel}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline truncate">
            {product.colors.length} {product.colors.length === 1 ? 'shade' : 'shades'}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1 font-serif text-[19px] leading-snug text-[#1A1918] group-hover:text-[#9C8158] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="mt-auto pt-1.5 flex items-center justify-between">
          <span className="text-[14px] tabular text-[#1A1918]">
            {formatCurrency(product.price)}
          </span>
          <div className="flex items-center gap-1.5" aria-label={`Available colors for ${product.name}`}>
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-2.5 h-2.5 rounded-full border border-[#CFC4B4]"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
