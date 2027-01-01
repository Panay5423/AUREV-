import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Printer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';

export function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === orderId) ?? orders[0];

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#FAF8F5]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#6E665D]">Order Record</p>
        <h1 className="mt-3 font-serif text-4xl text-[#1A1918]">Confirmation not found</h1>
        <p className="mt-3 text-sm text-[#57514A] max-w-[380px]">
          No recent demo order matched reference {orderId}.
        </p>
        <Link
          to="/shop"
          className="mt-8 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase"
        >
          Continue Exploring
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] min-h-screen py-16 lg:py-24">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8">
        <div className="text-center pb-10 border-b border-[#E2DBD1]">
          <CheckCircle2 className="w-10 h-10 text-[#9C8158] mx-auto mb-5" strokeWidth={1.2} />
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
            Demo Order #{order.id} · {order.status}
          </p>
          <h1 className="mt-3 font-serif text-[40px] sm:text-[50px] leading-tight text-[#1A1918]">
            Thank you, {order.shippingAddress.firstName}.
          </h1>
          <p className="mt-4 text-sm sm:text-[15px] text-[#57514A] max-w-[500px] mx-auto leading-relaxed">
            Your simulated order confirmation has been recorded under <span className="text-[#1A1918]">{order.email}</span>. No real payment was processed and no physical shipment will be dispatched.
          </p>
        </div>

        {/* Receipt Details */}
        <div className="py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-[#E2DBD1] text-sm">
          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
              Shipping Destination
            </p>
            <p className="text-[#1A1918] leading-relaxed">
              {order.shippingAddress.firstName} {order.shippingAddress.lastName}
              <br />
              {order.shippingAddress.address}
              {order.shippingAddress.apartment ? `, ${order.shippingAddress.apartment}` : ''}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.postalCode}
              <br />
              {order.shippingAddress.country}
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
              Delivery Service
            </p>
            <p className="text-[#1A1918]">{order.deliveryMethod.label}</p>
            <p className="text-[#6E665D] text-xs mt-1">{order.deliveryMethod.eta}</p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
              Payment & Date
            </p>
            <p className="text-[#1A1918]">{order.paymentMethodLabel}</p>
            <p className="text-[#6E665D] text-xs mt-1">{order.placedAt}</p>
          </div>
        </div>

        {/* Line Items */}
        <div className="py-8 border-b border-[#E2DBD1]">
          <h2 className="font-serif text-2xl text-[#1A1918] mb-5">Reserved Pieces</h2>
          <ul className="divide-y divide-[#EAE4DC]">
            {order.items.map((item) => (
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
            <dd className="tabular text-[#1A1918]">{formatCurrency(order.subtotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#546B48]">
              <dt>Privilege ({order.promoCode})</dt>
              <dd className="tabular">−{formatCurrency(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between text-[#57514A]">
            <dt>Shipping</dt>
            <dd className="tabular text-[#1A1918]">
              {order.shippingFee === 0 ? 'Complimentary' : formatCurrency(order.shippingFee)}
            </dd>
          </div>
          <div className="flex justify-between text-[#57514A]">
            <dt>Estimated Tax</dt>
            <dd className="tabular text-[#1A1918]">{formatCurrency(order.tax)}</dd>
          </div>
          <div className="pt-3 border-t border-[#1A1918] flex justify-between items-baseline">
            <dt className="font-serif text-xl text-[#1A1918]">Total</dt>
            <dd className="text-xl tabular font-medium text-[#1A1918]">
              {formatCurrency(order.total)}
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
            <span>Continue Exploring</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
