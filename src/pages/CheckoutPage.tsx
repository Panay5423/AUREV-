import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  Smartphone,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_OPTIONS, formatCurrency } from '../data/products';
import { OrderRecord } from '../types/store';
import { LuxuryImage } from '../components/LuxuryImage';

type PaymentMethod = 'card' | 'apple-pay' | 'bank';

export function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    appliedPromo,
    discountAmount,
    applyPromoCode,
    clearCart,
    saveOrder,
    pushToast,
  } = useStore();
  const navigate = useNavigate();

  // Customer & Shipping state
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');

  // Delivery & Payment
  const [deliveryId, setDeliveryId] = useState<'standard' | 'express' | 'courier'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // Promo code UI feedback
  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const deliveryOption = useMemo(
    () => DELIVERY_OPTIONS.find((d) => d.id === deliveryId) ?? DELIVERY_OPTIONS[0],
    [deliveryId]
  );

  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const shippingFee = deliveryOption.id === 'standard' && cartSubtotal >= 450 ? 0 : deliveryOption.price;
  const estimatedTax = Math.round(discountedSubtotal * 0.08);
  const orderTotal = discountedSubtotal + shippingFee + estimatedTax;

  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    }
    return digits;
  };

  const handleApplyPromo = () => {
    const result = applyPromoCode(promoInput);
    setPromoMessage({
      type: result.ok ? 'success' : 'error',
      text: result.message,
    });
    if (result.ok) setPromoInput('');
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!firstName.trim()) nextErrors.firstName = 'Required';
    if (!lastName.trim()) nextErrors.lastName = 'Required';
    if (!address.trim()) nextErrors.address = 'Please provide a delivery street address.';
    if (!city.trim()) nextErrors.city = 'Required';
    if (!stateRegion.trim()) nextErrors.stateRegion = 'Required';
    if (!postalCode.trim()) nextErrors.postalCode = 'Required';

    if (paymentMethod === 'card') {
      const cleanCard = cardNumber.replace(/\s/g, '');
      if (cleanCard.length < 12) nextErrors.cardNumber = 'Enter a demo card number (12–16 digits).';
      if (!cardName.trim()) nextErrors.cardName = 'Required';
      if (cardExpiry.replace(/\D/g, '').length < 4) nextErrors.cardExpiry = 'MM / YY';
      if (cardCvc.replace(/\D/g, '').length < 3) nextErrors.cardCvc = '3–4 digits';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) {
      pushToast({
        title: 'Please review highlighted fields',
        description: 'A few required shipping or demo payment fields need attention.',
        variant: 'info',
      });
      return;
    }

    setIsSubmitting(true);
    const orderId = `AVR-${Math.floor(100000 + Math.random() * 900000)}`;
    const paymentLabel =
      paymentMethod === 'card'
        ? `Demo Card ending in ${cardNumber.replace(/\s/g, '').slice(-4) || '4242'}`
        : paymentMethod === 'apple-pay'
        ? 'Apple Pay (Demo)'
        : 'Private Wire Transfer (Demo)';

    const newOrder: OrderRecord = {
      id: orderId,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Confirmed — Preparing Shipment',
      email: email.trim(),
      phone: phone.trim(),
      shippingAddress: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        address: address.trim(),
        apartment: apartment.trim() || undefined,
        city: city.trim(),
        state: stateRegion.trim(),
        postalCode: postalCode.trim(),
        country,
      },
      deliveryMethod: deliveryOption,
      paymentMethodLabel: paymentLabel,
      items: [...cart],
      subtotal: cartSubtotal,
      discount: discountAmount,
      promoCode: appliedPromo ?? undefined,
      shippingFee,
      tax: estimatedTax,
      total: orderTotal,
    };

    window.setTimeout(() => {
      saveOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
      navigate(`/order-success?order=${orderId}`);
    }, 1000);
  };

  if (cart.length === 0 && !isSubmitting) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center bg-[#FAF8F5]">
        <p className="text-xs tracking-[0.16em] uppercase text-[#6E665D]">Checkout</p>
        <h1 className="mt-3 font-serif text-4xl text-[#1A1918]">Your shopping bag is empty</h1>
        <p className="mt-3 text-sm text-[#57514A] max-w-[380px]">
          Select your garments, leather goods, or fragrance before proceeding to private checkout.
        </p>
        <Link
          to="/shop"
          className="mt-8 px-8 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase hover:bg-[#322F2C] transition-colors"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  const inputClass = (field: string) =>
    `w-full px-3.5 py-3 bg-[#FAF8F5] border text-sm text-[#1A1918] placeholder:text-[#9A9186] focus:outline-none transition-colors ${
      errors[field]
        ? 'border-[#8E3B2E] focus:border-[#8E3B2E]'
        : 'border-[#CFC4B4] focus:border-[#1A1918]'
    }`;

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Slim Checkout Sub-Header */}
      <div className="border-b border-[#E2DBD1] bg-[#F3EFEA]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] text-[#57514A] hover:text-[#1A1918] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Return to Shop</span>
            </Link>
            <h1 className="mt-2 font-serif text-[34px] sm:text-[40px] leading-none text-[#1A1918]">
              Private Checkout
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#57514A]">
            <Lock className="w-3.5 h-3.5 text-[#9C8158]" strokeWidth={1.5} />
            <span>Demo Checkout · No real payment is processed</span>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Forms */}
          <div className="lg:col-span-7 space-y-12">
            {/* 1. Customer Information */}
            <section>
              <h2 className="font-serif text-[26px] text-[#1A1918] pb-4 border-b border-[#E2DBD1]">
                01. Client Contact
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@example.com"
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="phone" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    Telephone (optional, for courier updates)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0194"
                    className={inputClass('phone')}
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping Address */}
            <section>
              <h2 className="font-serif text-[26px] text-[#1A1918] pb-4 border-b border-[#E2DBD1]">
                02. Shipping Address
              </h2>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    First Name *
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Camille"
                    className={inputClass('firstName')}
                  />
                  {errors.firstName && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.firstName}</p>}
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    Last Name *
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Laurent"
                    className={inputClass('lastName')}
                  />
                  {errors.lastName && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.lastName}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    Street Address *
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="118 Mercer Street"
                    className={inputClass('address')}
                  />
                  {errors.address && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.address}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="apartment" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    Apartment, Suite, Floor (optional)
                  </label>
                  <input
                    id="apartment"
                    type="text"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    placeholder="Suite 4B"
                    className={inputClass('apartment')}
                  />
                </div>
                <div>
                  <label htmlFor="city" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    City *
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className={inputClass('city')}
                  />
                  {errors.city && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.city}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="stateRegion" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                      State / Region *
                    </label>
                    <input
                      id="stateRegion"
                      type="text"
                      value={stateRegion}
                      onChange={(e) => setStateRegion(e.target.value)}
                      placeholder="NY"
                      className={inputClass('stateRegion')}
                    />
                    {errors.stateRegion && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.stateRegion}</p>}
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                      Postal Code *
                    </label>
                    <input
                      id="postalCode"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="10012"
                      className={inputClass('postalCode')}
                    />
                    {errors.postalCode && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.postalCode}</p>}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="country" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                    Country / Destination
                  </label>
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={inputClass('country')}
                  >
                    <option>United States</option>
                    <option>France</option>
                    <option>United Kingdom</option>
                    <option>Switzerland</option>
                    <option>Italy</option>
                    <option>Japan</option>
                    <option>Canada</option>
                  </select>
                </div>
              </div>
            </section>

            {/* 3. Delivery Method */}
            <section>
              <h2 className="font-serif text-[26px] text-[#1A1918] pb-4 border-b border-[#E2DBD1]">
                03. Delivery Method
              </h2>
              <div className="mt-6 space-y-3">
                {DELIVERY_OPTIONS.map((option) => {
                  const selected = deliveryId === option.id;
                  const effectivePrice =
                    option.id === 'standard' && cartSubtotal >= 450 ? 0 : option.price;
                  return (
                    <label
                      key={option.id}
                      className={`flex items-start justify-between gap-4 p-4 sm:p-5 border cursor-pointer transition-colors ${
                        selected
                          ? 'border-[#1A1918] bg-[#F3EFEA]'
                          : 'border-[#E2DBD1] hover:border-[#CFC4B4]'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <input
                          type="radio"
                          name="delivery"
                          value={option.id}
                          checked={selected}
                          onChange={() => setDeliveryId(option.id)}
                          className="mt-1 accent-[#1A1918]"
                        />
                        <div>
                          <p className="text-sm font-medium text-[#1A1918]">{option.label}</p>
                          <p className="text-xs text-[#6E665D] mt-0.5">{option.description}</p>
                          <p className="text-xs text-[#9C8158] mt-1">{option.eta}</p>
                        </div>
                      </div>
                      <span className="text-sm tabular font-medium text-[#1A1918] shrink-0">
                        {effectivePrice === 0 ? 'Complimentary' : formatCurrency(effectivePrice)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* 4. Demo Payment Method */}
            <section>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E2DBD1]">
                <h2 className="font-serif text-[26px] text-[#1A1918]">
                  04. Payment Details
                </h2>
                <span className="text-xs text-[#9C8158]">
                  Demo mode — no real charges occur
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'card' as PaymentMethod, label: 'Card (Demo)', icon: CreditCard },
                  { id: 'apple-pay' as PaymentMethod, label: 'Apple Pay', icon: Smartphone },
                  { id: 'bank' as PaymentMethod, label: 'Wire Transfer', icon: Landmark },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`py-3.5 px-4 border flex items-center justify-center gap-2 text-xs tracking-[0.06em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1918] text-[#FAF8F5] border-[#1A1918]'
                          : 'border-[#CFC4B4] text-[#1A1918] hover:border-[#1A1918]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.4} />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'card' && (
                <div className="mt-5 p-5 bg-[#F3EFEA] border border-[#E2DBD1] space-y-4 animate-fade-in">
                  <div>
                    <label htmlFor="cardNumber" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                      Demo Card Number *
                    </label>
                    <input
                      id="cardNumber"
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      className={inputClass('cardNumber')}
                    />
                    {errors.cardNumber && (
                      <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.cardNumber}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="cardName" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                      Name on Card *
                    </label>
                    <input
                      id="cardName"
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Camille Laurent"
                      className={inputClass('cardName')}
                    />
                    {errors.cardName && (
                      <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.cardName}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cardExpiry" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                        Expiry *
                      </label>
                      <input
                        id="cardExpiry"
                        type="text"
                        inputMode="numeric"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                        placeholder="09 / 28"
                        className={inputClass('cardExpiry')}
                      />
                      {errors.cardExpiry && (
                        <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.cardExpiry}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="cardCvc" className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2">
                        Security Code *
                      </label>
                      <input
                        id="cardCvc"
                        type="text"
                        inputMode="numeric"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="884"
                        className={inputClass('cardCvc')}
                      />
                      {errors.cardCvc && (
                        <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.cardCvc}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'apple-pay' && (
                <div className="mt-5 p-5 bg-[#F3EFEA] border border-[#E2DBD1] text-sm text-[#57514A] animate-fade-in">
                  Proceeding will simulate an express Apple Pay confirmation. No real card or device wallet is accessed in this portfolio demo.
                </div>
              )}

              {paymentMethod === 'bank' && (
                <div className="mt-5 p-5 bg-[#F3EFEA] border border-[#E2DBD1] text-sm text-[#57514A] animate-fade-in">
                  Demo wire transfer instructions will be recorded on your confirmation receipt. No external banking transaction is initiated.
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-[104px] bg-[#F3EFEA] border border-[#E2DBD1] p-6 sm:p-8">
            <h2 className="font-serif text-[26px] text-[#1A1918] pb-4 border-b border-[#E2DBD1]">
              Order Summary
            </h2>

            <ul className="divide-y divide-[#E2DBD1] max-h-[340px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <div className="relative w-16 aspect-[3/4] shrink-0 bg-[#EAE4DC]">
                    <LuxuryImage
                      src={item.image}
                      alt={item.name}
                      objectPosition={item.imagePosition}
                      filterClass={item.imageFilter}
                      wrapperClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif text-[16px] leading-snug text-[#1A1918] line-clamp-2">
                        {item.name}
                      </p>
                      <span className="text-sm tabular text-[#1A1918] shrink-0">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                    <p className="text-xs text-[#6E665D] mt-1">
                      {item.color} · {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Promo Code */}
            <div className="pt-5 border-t border-[#E2DBD1]">
              <label htmlFor="promo" className="block text-[11px] tracking-[0.12em] uppercase text-[#6E665D] mb-2">
                Privilege Code (try AUREVE10)
              </label>
              <div className="flex gap-2">
                <input
                  id="promo"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3.5 py-2.5 bg-[#FAF8F5] border border-[#CFC4B4] text-xs uppercase tracking-[0.1em] text-[#1A1918] focus:border-[#1A1918] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-5 py-2.5 border border-[#1A1918] text-xs tracking-[0.12em] uppercase text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p
                  className={`mt-2 text-xs flex items-center gap-1.5 ${
                    promoMessage.type === 'success' ? 'text-[#546B48]' : 'text-[#8E3B2E]'
                  }`}
                >
                  {promoMessage.type === 'success' && <Check className="w-3.5 h-3.5" strokeWidth={1.6} />}
                  <span>{promoMessage.text}</span>
                </p>
              )}
            </div>

            {/* Totals */}
            <dl className="mt-6 pt-5 border-t border-[#E2DBD1] space-y-2.5 text-sm">
              <div className="flex justify-between text-[#57514A]">
                <dt>Subtotal</dt>
                <dd className="tabular text-[#1A1918]">{formatCurrency(cartSubtotal)}</dd>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#546B48]">
                  <dt>Privilege ({appliedPromo})</dt>
                  <dd className="tabular">−{formatCurrency(discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[#57514A]">
                <dt>Delivery ({deliveryOption.eta})</dt>
                <dd className="tabular text-[#1A1918]">
                  {shippingFee === 0 ? 'Complimentary' : formatCurrency(shippingFee)}
                </dd>
              </div>
              <div className="flex justify-between text-[#57514A]">
                <dt>Estimated Duties & Tax (8%)</dt>
                <dd className="tabular text-[#1A1918]">{formatCurrency(estimatedTax)}</dd>
              </div>
              <div className="pt-4 border-t border-[#1A1918] flex justify-between items-baseline">
                <dt className="font-serif text-xl text-[#1A1918]">Total</dt>
                <dd className="text-xl tabular font-medium text-[#1A1918]">
                  {formatCurrency(orderTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 w-full py-4 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase hover:bg-[#322F2C] disabled:opacity-60 transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Confirming Demo Order...</span>
                </>
              ) : (
                <span>Place Demo Order · {formatCurrency(orderTotal)}</span>
              )}
            </button>

            <p className="mt-4 text-[11px] leading-relaxed text-[#6E665D] text-center">
              This is a simulated luxury storefront checkout for demonstration purposes. No financial details are transmitted or charged.
            </p>
          </aside>
        </div>
      </form>
    </div>
  );
}
