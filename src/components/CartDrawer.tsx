import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/products';
import { LuxuryImage } from './LuxuryImage';

const FREE_SHIPPING_THRESHOLD = 450;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="absolute inset-0 bg-[#1A1918]/45 backdrop-blur-[2px]"
        onClick={closeCart}
      />

      <aside className="relative w-full max-w-[440px] h-full bg-[#FAF8F5] shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E2DBD1] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl leading-none text-[#1A1918]">
              Shopping Bag
            </h2>
            <p className="text-xs text-[#6E665D] mt-1 tabular">
              {cartCount} {cartCount === 1 ? 'piece' : 'pieces'} reserved
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="p-2 -mr-2 text-[#1A1918] hover:text-[#9C8158] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        {/* Complimentary Shipping Indicator */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F3EFEA] border-b border-[#E2DBD1]">
            <p className="text-xs text-[#57514A]">
              {remainingForFreeShipping === 0 ? (
                <span>Your order qualifies for complimentary standard delivery.</span>
              ) : (
                <span>
                  Add <span className="tabular font-medium text-[#1A1918]">{formatCurrency(remainingForFreeShipping)}</span> more for complimentary delivery.
                </span>
              )}
            </p>
            <div className="mt-2 h-[2px] w-full bg-[#E2DBD1] overflow-hidden">
              <div
                className="h-full bg-[#9C8158] transition-transform duration-500 ease-luxury origin-left"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>
        )}

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#9C8158] mb-4" strokeWidth={1.2} />
              <h3 className="font-serif text-2xl text-[#1A1918]">Your bag is empty</h3>
              <p className="text-sm text-[#6E665D] mt-2 max-w-[260px]">
                Explore architectural outerwear, Italian leather goods, and small-batch fragrances.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE4DC]">
              {cart.map((item) => (
                <li key={item.key} className="py-5 flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="shrink-0 w-[86px] aspect-[3/4] block"
                  >
                    <LuxuryImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition}
                      filterClass={item.imageFilter}
                      wrapperClassName="w-full h-full"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="font-serif text-[17px] leading-snug text-[#1A1918] hover:text-[#9C8158] transition-colors line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#8C8276] hover:text-[#1A1918] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs text-[#6E665D]">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full border border-[#CFC4B4]"
                          style={{ backgroundColor: item.colorHex }}
                          aria-hidden="true"
                        />
                        <span>{item.color}</span>
                        <span aria-hidden="true">·</span>
                        <span>Size {item.size}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E2DBD1]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                        <span className="w-8 text-center text-xs tabular text-[#1A1918]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#57514A] hover:text-[#1A1918] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="text-sm tabular font-medium text-[#1A1918]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E2DBD1] bg-[#FAF8F5]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#57514A]">Subtotal</span>
              <span className="tabular font-medium text-[#1A1918] text-base">
                {formatCurrency(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs text-[#6E665D] mt-1">
              Shipping and estimated taxes calculated at checkout.
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3.5 px-6 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
              <Link
                to="/cart"
                onClick={closeCart}
                className="w-full py-3 px-6 border border-[#CFC4B4] text-[#1A1918] hover:border-[#1A1918] text-xs tracking-[0.14em] uppercase transition-colors flex items-center justify-center"
              >
                View Full Bag
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="w-full py-1.5 text-xs tracking-[0.06em] text-[#6E665D] hover:text-[#1A1918] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
