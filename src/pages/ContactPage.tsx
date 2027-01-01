import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { pushToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Styling & Sizing');
  const [orderRef, setOrderRef] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const previewFaqs = FAQ_ITEMS.slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please share your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    pushToast({
      title: 'Inquiry received (Demo)',
      description: 'Our concierge response preview is displayed on screen.',
      variant: 'success',
    });
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 bg-[#FAF8F5] border text-sm text-[#1A1918] placeholder:text-[#9A9186] focus:outline-none transition-colors ${
      errors[field]
        ? 'border-[#8E3B2E] focus:border-[#8E3B2E]'
        : 'border-[#CFC4B4] focus:border-[#1A1918]'
    }`;

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
            Client Concierge
          </p>
          <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-serif text-[42px] sm:text-[56px] leading-[1.04] text-[#1A1918]">
              Contact the Maison
            </h1>
            <p className="text-sm sm:text-[15px] text-[#57514A] max-w-[460px] leading-relaxed">
              For garment measurements, private appointments, order assistance, or press inquiries, our Paris and New York client teams respond within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Form + Details */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 sm:p-12 bg-[#F3EFEA] border border-[#E2DBD1] text-center">
                <CheckCircle2 className="w-10 h-10 text-[#9C8158] mx-auto mb-5" strokeWidth={1.2} />
                <h2 className="font-serif text-3xl text-[#1A1918]">
                  Thank you, {name.trim()}.
                </h2>
                <p className="mt-3 text-sm text-[#57514A] max-w-[440px] mx-auto leading-relaxed">
                  Your message regarding <span className="text-[#1A1918]">{topic}</span> has been recorded in this interactive demo. No email was actually transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setOrderRef('');
                    setMessage('');
                  }}
                  className="mt-8 px-7 py-3 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Camille Laurent"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.name}</p>}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@example.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className={inputClass('topic')}
                    >
                      <option>Private Styling & Sizing</option>
                      <option>Order & Delivery Inquiry</option>
                      <option>Returns & Alterations</option>
                      <option>Salon Appointment</option>
                      <option>Press & Partnerships</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-ref"
                      className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2"
                    >
                      Order Reference (optional)
                    </label>
                    <input
                      id="contact-ref"
                      type="text"
                      value={orderRef}
                      onChange={(e) => setOrderRef(e.target.value)}
                      placeholder="AVR-104288"
                      className={inputClass('orderRef')}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs tracking-[0.08em] uppercase text-[#57514A] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how our client team may assist you..."
                    className={`${inputClass('message')} resize-y`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#8E3B2E]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="px-9 py-4 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase hover:bg-[#322F2C] transition-colors cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                  <p className="text-xs text-[#6E665D]">
                    Demo contact form — validated entirely on the frontend.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Contact & Channels */}
          <aside className="lg:col-span-5 bg-[#F3EFEA] border border-[#E2DBD1] p-7 sm:p-10 space-y-8">
            <div>
              <h2 className="font-serif text-[28px] text-[#1A1918]">Direct Lines</h2>
              <p className="mt-2 text-sm text-[#57514A]">
                Speak with a specialist regarding exact garment measurements or bespoke salon requests.
              </p>
            </div>

            <div className="space-y-5 text-sm border-t border-[#E2DBD1] pt-6">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#9C8158] mt-1 shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#6E665D]">Concierge Email</p>
                  <a
                    href="mailto:concierge@aureve-maison.com"
                    className="text-[#1A1918] hover:text-[#9C8158] transition-colors mt-0.5 block"
                  >
                    concierge@aureve-maison.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#9C8158] mt-1 shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#6E665D]">Telephone</p>
                  <p className="text-[#1A1918] mt-0.5 tabular">+33 1 42 68 55 00</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#9C8158] mt-1 shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#6E665D]">Paris Flagship</p>
                  <p className="text-[#1A1918] mt-0.5">28 Rue Saint-Honoré, 75001 Paris</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#9C8158] mt-1 shrink-0" strokeWidth={1.4} />
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#6E665D]">Hours</p>
                  <p className="text-[#1A1918] mt-0.5">Monday – Saturday, 10:30 – 19:00 CET</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2DBD1] pt-6">
              <p className="text-xs uppercase tracking-[0.1em] text-[#6E665D] mb-3">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-5 text-sm text-[#1A1918]">
                <a
                  href="#instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    pushToast({ title: '@aureve.maison', description: 'Follow our visual journal on Instagram.', variant: 'info' });
                  }}
                  className="inline-flex items-center gap-1.5 editorial-link"
                >
                  <Instagram className="w-3.5 h-3.5" strokeWidth={1.4} />
                  <span>Instagram</span>
                </a>
                <a
                  href="#pinterest"
                  onClick={(e) => {
                    e.preventDefault();
                    pushToast({ title: 'AUREVÉ Archive', description: 'Seasonal references curated on Pinterest.', variant: 'info' });
                  }}
                  className="editorial-link"
                >
                  Pinterest
                </a>
                <a
                  href="#linkedin"
                  onClick={(e) => {
                    e.preventDefault();
                    pushToast({ title: 'AUREVÉ Paris', description: 'Atelier careers & maison updates on LinkedIn.', variant: 'info' });
                  }}
                  className="editorial-link"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Embedded FAQ Preview */}
      <section className="bg-[#F3EFEA] border-t border-[#E2DBD1] py-20 lg:py-24">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
                Quick Answers
              </p>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[38px] text-[#1A1918]">
                Frequently Asked Questions
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 editorial-link text-xs tracking-[0.08em] uppercase text-[#1A1918] self-start sm:self-auto"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="border-t border-[#CFC4B4] divide-y divide-[#CFC4B4]">
            {previewFaqs.map((faq) => {
              const open = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(open ? '' : faq.id)}
                    aria-expanded={open}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-serif text-[21px] text-[#1A1918] group-hover:text-[#9C8158] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6E665D] shrink-0 transition-transform duration-300 ${
                        open ? 'rotate-180 text-[#1A1918]' : ''
                      }`}
                      strokeWidth={1.4}
                    />
                  </button>
                  {open && (
                    <p className="pb-6 text-sm leading-[1.7] text-[#57514A] max-w-[740px] animate-fade-in">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
