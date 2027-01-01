import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORY_OPTIONS } from '../data/products';
import { CURATED_COLLECTIONS } from '../data/content';

export function Navbar() {
  const { cartCount, wishlist, openCart, openSearch, openMobileMenu } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setShopDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleOpenDropdown = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    setShopDropdownOpen(true);
  };

  const handleCloseDropdown = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setShopDropdownOpen(false);
    }, 150);
  };

  const isActive = (to: string) => {
    if (to === '/collections') {
      return location.pathname.startsWith('/collections');
    }
    return location.pathname === to;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ease-luxury border-b ${
        scrolled || !isHome
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-[#E2DBD1]'
          : 'bg-[#FAF8F5]/88 backdrop-blur-sm border-[#E2DBD1]/70'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Left: Mobile Trigger + Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.4} />
          </button>

          <Link
            to="/"
            className="font-serif text-[26px] md:text-[28px] leading-none tracking-[0.22em] font-medium text-[#1A1918] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            AUREVÉ
          </Link>
        </div>

        {/* Center: Clean single-line typography navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.04em] text-[#57514A]"
        >
          {/* Shop with interactive dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleOpenDropdown}
            onMouseLeave={handleCloseDropdown}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/shop"
                data-active={location.pathname === '/shop'}
                className={`editorial-link whitespace-nowrap shrink-0 py-1 transition-colors ${
                  location.pathname === '/shop' ? 'text-[#1A1918]' : 'text-[#57514A] hover:text-[#1A1918]'
                }`}
              >
                Shop
              </Link>
              <button
                type="button"
                onClick={() => setShopDropdownOpen((v) => !v)}
                aria-expanded={shopDropdownOpen}
                aria-label="Toggle shop categories menu"
                className="p-0.5 text-[#57514A] hover:text-[#1A1918] transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    shopDropdownOpen ? 'rotate-180 text-[#1A1918]' : ''
                  }`}
                  strokeWidth={1.4}
                />
              </button>
            </div>

            {shopDropdownOpen && (
              <div
                className="absolute left-0 top-full pt-4 z-50 animate-fade-in"
                onMouseEnter={handleOpenDropdown}
                onMouseLeave={handleCloseDropdown}
              >
                <div className="w-[460px] bg-[#FAF8F5] border border-[#E2DBD1] shadow-xl p-7 grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#9C8158] mb-3.5">
                      By Department
                    </p>
                    <ul className="space-y-2.5 text-[13px]">
                      {CATEGORY_OPTIONS.map((cat) => (
                        <li key={cat.value}>
                          <Link
                            to={cat.value === 'all' ? '/shop' : `/shop?category=${cat.value}`}
                            onClick={() => setShopDropdownOpen(false)}
                            className="text-[#57514A] hover:text-[#1A1918] transition-colors block py-0.5"
                          >
                            {cat.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-l border-[#EAE4DC] pl-7">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#9C8158] mb-3.5">
                      Curated Edits
                    </p>
                    <ul className="space-y-2.5 text-[13px]">
                      <li>
                        <Link
                          to="/new-arrivals"
                          onClick={() => setShopDropdownOpen(false)}
                          className="text-[#1A1918] font-medium hover:text-[#9C8158] transition-colors block py-0.5"
                        >
                          New Arrivals
                        </Link>
                      </li>
                      {CURATED_COLLECTIONS.map((col) => (
                        <li key={col.slug}>
                          <Link
                            to={`/collections/${col.slug}`}
                            onClick={() => setShopDropdownOpen(false)}
                            className="text-[#57514A] hover:text-[#1A1918] transition-colors block py-0.5"
                          >
                            {col.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/new-arrivals"
            data-active={isActive('/new-arrivals')}
            className={`editorial-link whitespace-nowrap shrink-0 py-1 transition-colors ${
              isActive('/new-arrivals') ? 'text-[#1A1918]' : 'text-[#57514A] hover:text-[#1A1918]'
            }`}
          >
            New Arrivals
          </Link>

          <Link
            to="/collections"
            data-active={isActive('/collections')}
            className={`editorial-link whitespace-nowrap shrink-0 py-1 transition-colors ${
              isActive('/collections') ? 'text-[#1A1918]' : 'text-[#57514A] hover:text-[#1A1918]'
            }`}
          >
            Collections
          </Link>

          <Link
            to="/about"
            data-active={isActive('/about')}
            className={`editorial-link whitespace-nowrap shrink-0 py-1 transition-colors ${
              isActive('/about') ? 'text-[#1A1918]' : 'text-[#57514A] hover:text-[#1A1918]'
            }`}
          >
            About
          </Link>

          <Link
            to="/contact"
            data-active={isActive('/contact')}
            className={`editorial-link whitespace-nowrap shrink-0 py-1 transition-colors ${
              isActive('/contact') ? 'text-[#1A1918]' : 'text-[#57514A] hover:text-[#1A1918]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right: Utility Icons with live item counts */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search collection"
            className="p-2.5 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.4} />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} saved)`}
            className="relative p-2.5 text-[#1A1918] hover:text-[#9C8158] transition-colors flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <Heart
              className="w-[18px] h-[18px]"
              strokeWidth={1.4}
              fill={wishlist.length > 0 ? '#9C8158' : 'none'}
              color={wishlist.length > 0 ? '#9C8158' : 'currentColor'}
            />
            <span className="text-[12px] tabular font-medium text-[#1A1918]">
              {wishlist.length}
            </span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative p-2.5 -mr-2 sm:-mr-1 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.4} />
            <span className="text-[12px] tabular font-medium text-[#1A1918]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
