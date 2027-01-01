import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/content';
import { FaqCategory } from '../types/store';

export function FaqPage() {
  const [category, setCategory] = useState<'All' | FaqCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string>('faq-1');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, searchQuery]);

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header */}
      <section className="bg-[#F3EFEA] border-b border-[#E2DBD1]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
            Client Guidance
          </p>
          <h1 className="mt-3 font-serif text-[42px] sm:text-[56px] leading-[1.04] text-[#1A1918]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-[15px] text-[#57514A] max-w-[520px] leading-relaxed">
            Details regarding international courier delivery, complimentary alterations, garment preservation, and our numbered craft editions.
          </p>

          <div className="mt-8 max-w-[440px] relative">
            <Search
              className="w-4 h-4 text-[#6E665D] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.4}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shipping, cashmere, returns..."
              aria-label="Search FAQs"
              className="w-full pl-7 py-2.5 bg-transparent border-b border-[#1A1918] text-sm text-[#1A1918] placeholder:text-[#8C8276] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Tabs & Accordion */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">
        <div className="flex items-center gap-6 overflow-x-auto pb-4 border-b border-[#E2DBD1] mb-8">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                category === cat
                  ? 'text-[#1A1918] border-[#1A1918] font-medium'
                  : 'text-[#6E665D] border-transparent hover:text-[#1A1918]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-2xl text-[#1A1918]">No matching questions</p>
            <p className="mt-2 text-sm text-[#6E665D]">
              Try clearing your search or selecting another category.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E2DBD1] border-b border-[#E2DBD1]">
            {filtered.map((item) => {
              const open = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? '' : item.id)}
                    aria-expanded={open}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div>
                      <p className="text-[11px] tracking-[0.1em] uppercase text-[#9C8158] mb-1.5">
                        {item.category}
                      </p>
                      <span className="font-serif text-[23px] sm:text-[26px] leading-snug text-[#1A1918] group-hover:text-[#9C8158] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 mt-2 text-[#6E665D] shrink-0 transition-transform duration-300 ${
                        open ? 'rotate-180 text-[#1A1918]' : ''
                      }`}
                      strokeWidth={1.4}
                    />
                  </button>
                  {open && (
                    <div className="pb-7 pr-8 animate-fade-in">
                      <p className="text-[15px] leading-[1.75] text-[#57514A] max-w-[780px]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Concierge CTA */}
        <div className="mt-16 p-8 sm:p-12 bg-[#F3EFEA] border border-[#E2DBD1] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-[30px] text-[#1A1918]">
              Still have a question?
            </h2>
            <p className="mt-1.5 text-sm text-[#57514A]">
              Our Paris concierge is glad to advise on tailoring dimensions, leather care, or courier scheduling.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.14em] uppercase hover:bg-[#322F2C] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Contact Concierge</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}
