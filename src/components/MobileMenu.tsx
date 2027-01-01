import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CATEGORY_OPTIONS } from '../data/products';

export function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu, openSearch, wishlist, cartCount } = useStore();
  const [shopExpanded, setShopExpanded] = useState(false);

  if (!isMobileMenuOpen) return null;

  const primaryLinks = [
    { label: 'New Arrivals', to: '/new-arrivals' },
    { label: 'Collections', to: '/collections' },
    { label: 'About Us', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'FAQ', to: '/faq' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div
        className="absolute inset-0 bg-[#1A1918]/45 backdrop-blur-[2px]"
        onClick={closeMobileMenu}
      />
      <aside className="relative w-full max-w-[360px] h-full bg-[#FAF8F5] flex flex-col justify-between p-6 shadow-2xl overflow-y-auto animate-slide-in-right">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#E2DBD1]">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="font-serif text-2xl tracking-[0.22em] text-[#1A1918]"
            >
              AUREVÉ
            </Link>
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="p-2 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              openSearch();
            }}
            className="w-full mt-5 py-3 px-4 border border-[#E2DBD1] text-left text-sm text-[#57514A] hover:border-[#1A1918] transition-colors cursor-pointer"
          >
            Search collection, materials...
          </button>

          <nav className="mt-6 flex flex-col divide-y divide-[#EAE4DC]">
            {/* Expandable Shop Categories */}
            <div>
              <button
                type="button"
                onClick={() => setShopExpanded((v) => !v)}
                aria-expanded={shopExpanded}
                className="w-full py-4 flex items-center justify-between font-serif text-2xl text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
              >
                <span>Shop</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#9C8158] transition-transform duration-200 ${
                    shopExpanded ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.4}
                />
              </button>
              {shopExpanded && (
                <div className="pb-4 pl-2 flex flex-col gap-2.5 text-sm text-[#57514A]">
                  {CATEGORY_OPTIONS.map((cat) => (
                    <Link
                      key={cat.value}
                      to={cat.value === 'all' ? '/shop' : `/shop?category=${cat.value}`}
                      onClick={closeMobileMenu}
                      className="py-1 hover:text-[#1A1918] transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {primaryLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={closeMobileMenu}
                className="py-4 flex items-center justify-between font-serif text-2xl text-[#1A1918] hover:text-[#9C8158] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#9C8158]" strokeWidth={1.3} />
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-[#E2DBD1] flex flex-col gap-2.5">
          <Link
            to="/wishlist"
            onClick={closeMobileMenu}
            className="flex items-center justify-between text-sm text-[#1A1918] py-1.5"
          >
            <span>Saved Wishlist</span>
            <span className="tabular text-[#6E665D]">{wishlist.length}</span>
          </Link>
          <Link
            to="/cart"
            onClick={closeMobileMenu}
            className="flex items-center justify-between text-sm text-[#1A1918] py-1.5"
          >
            <span>Shopping Bag</span>
            <span className="tabular text-[#6E665D]">{cartCount}</span>
          </Link>
          <Link
            to="/account"
            onClick={closeMobileMenu}
            className="text-xs text-[#6E665D] hover:text-[#1A1918] pt-1"
          >
            Client Order History
          </Link>
          <p className="text-[11px] text-[#8C8276] pt-2">
            Rue Saint-Honoré · Paris · New York · Tokyo
          </p>
        </div>
      </aside>
    </div>
  );
}
