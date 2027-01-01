import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, PRODUCTS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';
import { ProductCard } from '../components/ProductCard';

const FREE_SHIPPING_THRESHOLD = 450;

export function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    appliedPromo,
    discountAmount,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const shippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 18;
  const estimatedTax = Math.round(discountedSubtotal * 0.08);
  const orderTotal = discountedSubtotal + shippingFee + estimatedTax;

  const suggestions = PRODUCTS.filter(
    (p) => !cart.some((item) => item.productId === p.id)
  ).slice(0, 4);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] text-[#57514A] hover:text-[#1A1918] transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Continue Shopping</span>
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="font-serif text-[40px] sm:text-[52px] leading-[1.05] text-[#1A1918]">
              Shopping Bag
            </h1>
            <p className="text-xs tracking-[0.08em] uppercase text-[#6E665D] tabular">
              {cartCount} {cartCount === 1 ? 'piece' : 'pieces'} reserved
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        {cart.length === 0 ? (
          <div className="py-24 px-6 border border-[#E2DBD1] bg-[#F3EFEA]/45 text-center max-w-[780px] mx-auto">
            <ShoppingBag className="w-9 h-9 text-[#9C8158] mx-auto mb-5" strokeWidth={1.2} />
            <h2 className="font-serif text-[34px] text-[#1A1918]">
              Your shopping bag is empty
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#57514A] max-w-[440px] mx-auto">
              Discover architectural outerwear, supple Italian calfskin, and small-batch fragrances crafted in numbered editions.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.15em] uppercase hover:bg-[#322F2C] transition-colors"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
              <Link
                to="/wishlist"
                className="px-7 py-3.5 border border-[#CFC4B4] text-[#1A1918] text-xs tracking-[0.15em] uppercase hover:border-[#1A1918] transition-colors"
              >
                View Wishlist
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Item Table */}
            <div className="lg:col-span-8">
              {/* Complimentary Delivery Progress */}
              <div className="mb-8 pb-5 border-b border-[#E2DBD1]">
                <p className="text-xs text-[#57514A]">
                  {remainingForFreeShipping === 0 ? (
                    <span>Your order qualifies for complimentary carbon-neutral courier delivery.</span>
                  ) : (
                    <span>
                      Add{' '}
                      <span className="tabular font-medium text-[#1A1918]">
                        {formatCurrency(remainingForFreeShipping)}
                      </span>{' '}
                      more for complimentary standard delivery.
                    </span>
                  )}
                </p>
                <div className="mt-2.5 h-[2px] w-full bg-[#E2DBD1] overflow-hidden">
                  <div
                    className="h-full bg-[#9C8158] transition-transform duration-500 ease-luxury origin-left"
                    style={{
                      transform: `scaleX(${Math.min(1, cartSubtotal / FREE_SHIPPING_THRESHOLD)})`,
                    }}
                  />
                </div>
              </div>

              <div className="hidden md:grid grid-cols-12 pb-3 border-b border-[#1A1918] text-[11px] tracking-[0.12em] uppercase text-[#57514A]">
                <div className="col-span-6">Piece</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>

              <ul className="divide-y divide-[#EAE4DC]">
                {cart.map((item) => (
                  <li
                    key={item.key}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 md:items-center"
                  >
                    <div className="md:col-span-6 flex gap-5">
                      <Link
                        to={`/product/${item.slug}`}
                        className="w-[96px] aspect-[3/4] shrink-0 bg-[#EFEAE2] block"
                      >
                        <LuxuryImage
                          src={item.image}
                          alt={item.name}
                          objectPosition={item.imagePosition}
                          filterClass={item.imageFilter}
                          wrapperClassName="w-full h-full"
                        />
                      </Link>
                      <div className="flex flex-col justify-between py-0.5 min-w-0">
                        <div>
                          <p className="text-[11px] tracking-[0.08em] uppercase text-[#6E665D]">
                            {item.categoryLabel}
                          </p>
                          <Link
                            to={`/product/${item.slug}`}
                            className="mt-1 font-serif text-[20px] leading-snug text-[#1A1918] hover:text-[#9C8158] transition-colors block"
                          >
                            {item.name}
                          </Link>
                          <div className="mt-1.5 flex items-center gap-2 text-xs text-[#6E665D]">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-[#CFC4B4]"
                              style={{ backgroundColor: item.colorHex }}
                              aria-hidden="true"
                            />
                            <span>{item.color}</span>
                            <span aria-hidden="true">·</span>
                            <span>Size {item.size}</span>
                          </div>
                          <p className="mt-1.5 text-xs tabular text-[#57514A]">
                            {formatCurrency(item.price)} each
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#6E665D] hover:text-[#1A1918] transition-colors cursor-pointer self-start"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-3 flex items-center md:justify-center">
                      <div className="inline-flex items-center border border-[#CFC4B4]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="w-10 text-center text-sm tabular text-[#1A1918]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-3 flex md:justify-end">
                      <span className="text-[16px] tabular font-medium text-[#1A1918]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Order Summary + Discount Code */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[104px] bg-[#F3EFEA] border border-[#E2DBD1] p-6 sm:p-8">
              <h2 className="font-serif text-[28px] text-[#1A1918] pb-4 border-b border-[#E2DBD1]">
                Order Summary
              </h2>

              <form onSubmit={handlePromoSubmit} className="mt-6 pb-6 border-b border-[#E2DBD1]">
                <label
                  htmlFor="cart-promo"
                  className="block text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2"
                >
                  Discount Code (AUREVE10 / MAISON15)
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3.5 py-2.5 bg-[#FAF8F5] border border-[#CFC4B4] text-xs uppercase tracking-[0.1em] text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 border border-[#1A1918] text-xs tracking-[0.12em] uppercase text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>

                {appliedPromo && (
                  <div className="mt-3 flex items-center justify-between text-xs text-[#546B48]">
                    <span className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={1.6} />
                      <span>Code {appliedPromo} active</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearPromoCode();
                        setPromoFeedback(null);
                      }}
                      className="inline-flex items-center gap-1 text-[#6E665D] hover:text-[#1A1918] cursor-pointer"
                    >
                      <X className="w-3 h-3" strokeWidth={1.5} />
                      <span>Remove</span>
                    </button>
                  </div>
                )}

                {promoFeedback && !appliedPromo && (
                  <p className="mt-2 text-xs text-[#8E3B2E]">{promoFeedback.message}</p>
                )}
              </form>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-[#57514A]">
                  <dt>Subtotal</dt>
                  <dd className="tabular text-[#1A1918]">{formatCurrency(cartSubtotal)}</dd>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#546B48]">
                    <dt>Discount ({appliedPromo})</dt>
                    <dd className="tabular">−{formatCurrency(discountAmount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-[#57514A]">
                  <dt>Standard Courier</dt>
                  <dd className="tabular text-[#1A1918]">
                    {shippingFee === 0 ? 'Complimentary' : formatCurrency(shippingFee)}
                  </dd>
                </div>
                <div className="flex justify-between text-[#57514A]">
                  <dt>Estimated Tax (8%)</dt>
                  <dd className="tabular text-[#1A1918]">{formatCurrency(estimatedTax)}</dd>
                </div>
                <div className="pt-4 border-t border-[#1A1918] flex justify-between items-baseline">
                  <dt className="font-serif text-xl text-[#1A1918]">Estimated Total</dt>
                  <dd className="text-xl tabular font-medium text-[#1A1918]">
                    {formatCurrency(orderTotal)}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-3">
                <Link
                  to="/checkout"
                  className="w-full py-4 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase hover:bg-[#322F2C] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  to="/shop"
                  className="w-full py-3 border border-[#CFC4B4] text-xs tracking-[0.14em] uppercase text-[#1A1918] hover:border-[#1A1918] transition-colors text-center"
                >
                  Continue Shopping
                </Link>
              </div>
              <p className="mt-4 text-[11px] text-[#6E665D] text-center">
                Demo storefront — complimentary gift wrapping included with every simulated order.
              </p>
            </aside>
          </div>
        )}
      </section>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-16 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <h2 className="font-serif text-[32px] sm:text-[38px] text-[#1A1918] mb-10">
              Pair With Your Selection
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 lg:gap-x-7">
              {suggestions.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
