import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Printer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency, PRODUCTS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';

export function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const orderIdParam = searchParams.get('order');
  const { orders } = useStore();

  const realOrder = orderIdParam
    ? orders.find((o) => o.id === orderIdParam) ?? orders[0]
    : orders[0];

  // Fallback mock order preview if user visits /order-success directly via URL
  const previewProduct = PRODUCTS[0];
  const isMockPreview = !realOrder;

  const displayOrder = realOrder ?? {
    id: 'AVR-104288',
    placedAt: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    status: 'Confirmed — Preparing Shipment',
    email: 'client@aureve-maison.com',
    shippingAddress: {
      firstName: 'Camille',
      lastName: 'Laurent',
      address: '118 Mercer Street',
      apartment: 'Suite 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10012',
      country: 'United States',
    },
    deliveryMethod: {
      label: 'Complimentary Standard Delivery',
      eta: '4–6 business days',
    },
    paymentMethodLabel: 'Demo Card ending in 4242',
    items: [
      {
        key: 'preview-1',
        name: previewProduct.name,
        color: previewProduct.colors[0].name,
        size: 'M',
        quantity: 1,
        price: previewProduct.price,
        image: previewProduct.images[0].src,
        imagePosition: previewProduct.images[0].objectPosition,
        imageFilter: previewProduct.images[0].filterClass,
      },
    ],
    subtotal: previewProduct.price,
    discount: 189,
    promoCode: 'AUREVE10',
    shippingFee: 0,
    tax: 136,
    total: previewProduct.price - 189 + 136,
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-16 lg:py-24">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <div className="text-center pb-10 border-b border-[#E2DBD1]">
          <CheckCircle2 className="w-11 h-11 text-[#9C8158] mx-auto mb-5" strokeWidth={1.2} />
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
            Order #{displayOrder.id} · {displayOrder.status}
          </p>
          <h1 className="mt-3 font-serif text-[42px] sm:text-[52px] leading-[1.06] text-[#1A1918]">
            Thank you, {displayOrder.shippingAddress.firstName}.
          </h1>
          <p className="mt-4 text-sm sm:text-[15px] text-[#57514A] max-w-[520px] mx-auto leading-relaxed">
            {isMockPreview
              ? 'This is a sample order confirmation screen demonstrating the post-checkout receipt layout. Place a demo order through Checkout to see your own selection here.'
              : `Your demo order confirmation has been recorded for ${displayOrder.email}. No real payment was processed and no physical shipment will be dispatched.`}
          </p>
        </div>

        {/* Summary Grid */}
        <div className="py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-[#E2DBD1] text-sm">
          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
              Shipping Destination
            </p>
            <p className="text-[#1A1918] leading-relaxed">
              {displayOrder.shippingAddress.firstName} {displayOrder.shippingAddress.lastName}
              <br />
              {displayOrder.shippingAddress.address}
              {displayOrder.shippingAddress.apartment
                ? `, ${displayOrder.shippingAddress.apartment}`
                : ''}
              <br />
              {displayOrder.shippingAddress.city}, {displayOrder.shippingAddress.state}{' '}
              {displayOrder.shippingAddress.postalCode}
              <br />
              {displayOrder.shippingAddress.country}
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
              Delivery Service
            </p>
            <p className="text-[#1A1918]">{displayOrder.deliveryMethod.label}</p>
            <p className="text-[#6E665D] text-xs mt-1">{displayOrder.deliveryMethod.eta}</p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
              Payment & Date
            </p>
            <p className="text-[#1A1918]">{displayOrder.paymentMethodLabel}</p>
            <p className="text-[#6E665D] text-xs mt-1">{displayOrder.placedAt}</p>
          </div>
        </div>

        {/* Reserved Items */}
        <div className="py-8 border-b border-[#E2DBD1]">
          <h2 className="font-serif text-2xl text-[#1A1918] mb-5">Order Summary</h2>
          <ul className="divide-y divide-[#EAE4DC]">
            {displayOrder.items.map((item) => (
              <li key={item.key} className="py-4 flex items-center gap-4">
                <div className="w-16 aspect-[3/4] shrink-0 bg-[#EFEAE2]">
                  <LuxuryImage
                    src={item.image}
                    alt={item.name}
                    objectPosition={item.imagePosition}
                    filterClass={item.imageFilter}
                    wrapperClassName="w-full h-full"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg text-[#1A1918]">{item.name}</p>
                  <p className="text-xs text-[#6E665D] mt-0.5">
                    {item.color} · Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-sm tabular text-[#1A1918]">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Totals */}
        <dl className="py-8 space-y-2.5 text-sm border-b border-[#E2DBD1] max-w-[340px] sm:ml-auto">
          <div className="flex justify-between text-[#57514A]">
            <dt>Subtotal</dt>
            <dd className="tabular text-[#1A1918]">{formatCurrency(displayOrder.subtotal)}</dd>
          </div>
          {displayOrder.discount > 0 && (
            <div className="flex justify-between text-[#546B48]">
              <dt>Privilege ({displayOrder.promoCode})</dt>
              <dd className="tabular">−{formatCurrency(displayOrder.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between text-[#57514A]">
            <dt>Shipping</dt>
            <dd className="tabular text-[#1A1918]">
              {displayOrder.shippingFee === 0
                ? 'Complimentary'
                : formatCurrency(displayOrder.shippingFee)}
            </dd>
          </div>
          <div className="flex justify-between text-[#57514A]">
            <dt>Estimated Tax</dt>
            <dd className="tabular text-[#1A1918]">{formatCurrency(displayOrder.tax)}</dd>
          </div>
          <div className="pt-3 border-t border-[#1A1918] flex justify-between items-baseline">
            <dt className="font-serif text-xl text-[#1A1918]">Total</dt>
            <dd className="text-xl tabular font-medium text-[#1A1918]">
              {formatCurrency(displayOrder.total)}
            </dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#CFC4B4] text-xs tracking-[0.14em] uppercase text-[#1A1918] hover:border-[#1A1918] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Print Receipt</span>
          </button>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
