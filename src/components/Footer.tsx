import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#11100F] text-[#FAF8F5] pt-20 pb-12 border-t border-[#262320]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#2B2825]">
          {/* Brand Column */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link
              to="/"
              className="font-serif text-[32px] leading-none tracking-[0.22em] text-[#FAF8F5]"
            >
              AUREVÉ
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-[#CFC4B4] max-w-[340px]">
              Architectural tailoring, supple Italian calfskin, and mineral fragrances composed for permanence rather than season.
            </p>
            <p className="mt-6 text-xs text-[#9E9487]">
              28 Rue Saint-Honoré, 75001 Paris · Flagship Salon
            </p>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] tracking-[0.14em] uppercase text-[#B89D74] mb-5">
              Shop
            </h3>
            <ul className="space-y-3 text-sm text-[#DED7CD]">
              <li>
                <Link to="/shop" className="hover:text-[#FAF8F5] transition-colors">
                  All Pieces
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#FAF8F5] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-[#FAF8F5] transition-colors">
                  Curated Collections
                </Link>
              </li>
              <li>
                <Link to="/collections/signature" className="hover:text-[#FAF8F5] transition-colors">
                  Signature Icons
                </Link>
              </li>
              <li>
                <Link to="/collections/limited-edition" className="hover:text-[#FAF8F5] transition-colors">
                  Limited Edition
                </Link>
              </li>
            </ul>
          </div>

          {/* The Maison */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] tracking-[0.14em] uppercase text-[#B89D74] mb-5">
              The Maison
            </h3>
            <ul className="space-y-3 text-sm text-[#DED7CD]">
              <li>
                <Link to="/about" className="hover:text-[#FAF8F5] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/atelier" className="hover:text-[#FAF8F5] transition-colors">
                  Our Atelier
                </Link>
              </li>
              <li>
                <Link to="/collections/essentials" className="hover:text-[#FAF8F5] transition-colors">
                  Essentials Edit
                </Link>
              </li>
              <li>
                <Link to="/collections/everyday-luxury" className="hover:text-[#FAF8F5] transition-colors">
                  Everyday Luxury
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] tracking-[0.14em] uppercase text-[#B89D74] mb-5">
              Client Care
            </h3>
            <ul className="space-y-3 text-sm text-[#DED7CD]">
              <li>
                <Link to="/contact" className="hover:text-[#FAF8F5] transition-colors">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#FAF8F5] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#FAF8F5] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#FAF8F5] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/account?tab=orders" className="hover:text-[#FAF8F5] transition-colors">
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          {/* Salons */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] tracking-[0.14em] uppercase text-[#B89D74] mb-5">
              Salons
            </h3>
            <ul className="space-y-3 text-sm text-[#DED7CD]">
              <li>Paris · Saint-Honoré</li>
              <li>New York · Mercer St</li>
              <li>London · Mount St</li>
              <li>Tokyo · Aoyama</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9E9487]">
          <p>© {year} AUREVÉ Paris. Demo luxury storefront portfolio showcase.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/faq" className="hover:text-[#FAF8F5] transition-colors">
              Shipping & Returns
            </Link>
            <span aria-hidden="true">·</span>
            <span>USD ($)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
