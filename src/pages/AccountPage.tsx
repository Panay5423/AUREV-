import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Heart, Package, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, PRODUCTS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';

type AccountTab = 'wishlist' | 'orders' | 'preferences';

export function AccountPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as AccountTab) || 'wishlist';
  const [tab, setTab] = useState<AccountTab>(initialTab);
  const {
    wishlist,
    orders,
    toggleWishlist,
    addToCart,
    newsletterEmail,
    subscribeNewsletter,
  } = useStore();
  const [emailInput, setEmailInput] = useState('');

  useEffect(() => {
    const param = searchParams.get('tab') as AccountTab;
    if (param === 'wishlist' || param === 'orders' || param === 'preferences') {
      setTab(param);
    }
  }, [searchParams]);

  const switchTab = (next: AccountTab) => {
    setTab(next);
    setSearchParams({ tab: next }, { replace: true });
  };

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FAF8F5] min-h-[80vh]">
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
            Private Client Space
          </p>
          <h1 className="mt-2 font-serif text-[40px] sm:text-[50px] leading-tight text-[#1A1918]">
            Client Account
          </h1>

          <div className="mt-8 flex items-center gap-8 border-b border-[#E2DBD1] overflow-x-auto">
            {[
              { id: 'wishlist' as AccountTab, label: `Saved Wishlist (${savedProducts.length})` },
              { id: 'orders' as AccountTab, label: `Order History (${orders.length})` },
              { id: 'preferences' as AccountTab, label: 'Preferences' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`pb-3 text-[13px] tracking-[0.04em] whitespace-nowrap border-b transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'text-[#1A1918] border-[#1A1918] font-medium'
                    : 'text-[#6E665D] border-transparent hover:text-[#1A1918]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        {tab === 'wishlist' && (
          <div>
            {savedProducts.length === 0 ? (
              <div className="py-20 text-center border border-[#E2DBD1] bg-[#F3EFEA]/40 px-6">
                <Heart className="w-7 h-7 text-[#9C8158] mx-auto mb-4" strokeWidth={1.3} />
                <h2 className="font-serif text-3xl text-[#1A1918]">Your wishlist is empty</h2>
                <p className="mt-2 text-sm text-[#57514A] max-w-[380px] mx-auto">
                  Tap the heart icon on any garment or fragrance to curate your personal wardrobe list.
                </p>
                <Link
                  to="/shop"
                  className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {savedProducts.map((product) => (
                  <article key={product.id} className="flex flex-col">
                    <Link
                      to={`/product/${product.slug}`}
                      className="block aspect-[3/4] w-full bg-[#EFEAE2]"
                    >
                      <LuxuryImage
                        src={product.images[0].src}
                        alt={product.name}
                        objectPosition={product.images[0].objectPosition}
                        zoomScale={product.images[0].zoomScale}
                        filterClass={product.images[0].filterClass}
                        wrapperClassName="w-full h-full"
                      />
                    </Link>
                    <div className="pt-4 flex-1 flex flex-col">
                      <p className="text-[11px] text-[#6E665D] tracking-[0.06em]">
                        {product.categoryLabel}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="mt-1 font-serif text-xl text-[#1A1918] hover:text-[#9C8158] transition-colors"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm tabular text-[#1A1918]">
                        {formatCurrency(product.price)}
                      </p>
                      <div className="mt-auto pt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => addToCart(product, { openDrawer: true })}
                          className="flex-1 py-2.5 bg-[#1A1918] text-[#FAF8F5] text-[11px] tracking-[0.12em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer"
                        >
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="w-10 border border-[#CFC4B4] flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:border-[#1A1918] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <div className="py-20 text-center border border-[#E2DBD1] bg-[#F3EFEA]/40 px-6">
                <Package className="w-7 h-7 text-[#9C8158] mx-auto mb-4" strokeWidth={1.3} />
                <h2 className="font-serif text-3xl text-[#1A1918]">No orders placed yet</h2>
                <p className="mt-2 text-sm text-[#57514A] max-w-[380px] mx-auto">
                  Orders completed through our demo checkout will remain saved here in your browser for reference.
                </p>
                <Link
                  to="/shop"
                  className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-[#E2DBD1] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#FAF8F5]"
                  >
                    <div>
                      <p className="text-[11px] tracking-[0.12em] uppercase text-[#9C8158]">
                        {order.status}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl text-[#1A1918]">
                        Order #{order.id}
                      </h3>
                      <p className="text-xs text-[#6E665D] mt-1">
                        Placed {order.placedAt} · {order.items.reduce((s, i) => s + i.quantity, 0)} pieces · {order.paymentMethodLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="text-lg tabular font-medium text-[#1A1918]">
                        {formatCurrency(order.total)}
                      </span>
                      <Link
                        to={`/order-confirmation/${order.id}`}
                        className="px-5 py-2.5 border border-[#1A1918] text-xs tracking-[0.12em] uppercase text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF8F5] transition-colors whitespace-nowrap"
                      >
                        View Receipt
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'preferences' && (
          <div className="max-w-[540px] space-y-8">
            <div className="pb-6 border-b border-[#E2DBD1]">
              <h2 className="font-serif text-2xl text-[#1A1918]">Maison Dispatches</h2>
              <p className="mt-2 text-sm text-[#57514A]">
                {newsletterEmail
                  ? `You are currently receiving seasonal previews at ${newsletterEmail}.`
                  : 'Subscribe for private trunk show invitations and numbered release notices.'}
              </p>
              {!newsletterEmail && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (emailInput.trim() && emailInput.includes('@')) {
                      subscribeNewsletter(emailInput.trim());
                      setEmailInput('');
                    }
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="client@example.com"
                    className="flex-1 px-3.5 py-2.5 bg-transparent border border-[#CFC4B4] text-sm text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase cursor-pointer"
                  >
                    Save
                  </button>
                </form>
              )}
            </div>

            <p className="text-xs text-[#6E665D] leading-relaxed">
              Your wishlist, shopping bag, and demo order history are stored locally in your browser so your curation persists between visits without requiring an account password.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
