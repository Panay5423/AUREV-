import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';
import { RevealSection } from '../components/RevealSection';

export function AboutPage() {
  const milestones = [
    {
      year: '2018',
      title: 'The First Drafting Table',
      text: 'Established in a sunlit second-floor courtyard apartment on Rue Saint-Honoré with a single coat pattern and twelve yards of double-faced oatmeal cashmere.',
    },
    {
      year: '2020',
      title: 'Florentine Leather Guild',
      text: 'Partnered with a third-generation Tuscan tannery to develop the Maison No. 01 Tote using drum-dyed full-grain calfskin and custom sand-cast brushed brass.',
    },
    {
      year: '2022',
      title: 'Santal Travertin in Grasse',
      text: 'Expanded into olfactory architecture with a single mineral woody extrait macerated in Grasse, housed inside refillable glass with hand-turned basalt caps.',
    },
    {
      year: '2026',
      title: 'Collection No. 04',
      text: 'Continuing our discipline of numbered runs—sixty pieces per seasonal edition—across Paris, New York, London, and Tokyo private salons.',
    },
  ];

  const salons = [
    { city: 'Paris Flagship', address: '28 Rue Saint-Honoré, 75001', hours: 'Mon–Sat · 10:30 – 19:00' },
    { city: 'New York Salon', address: '118 Mercer Street, SoHo', hours: 'Tue–Sun · 11:00 – 19:00' },
    { city: 'London Townhouse', address: '42 Mount Street, Mayfair', hours: 'Mon–Sat · 10:00 – 18:30' },
    { city: 'Tokyo Gallery', address: '5-7-21 Minami-Aoyama', hours: 'Wed–Mon · 11:30 – 19:30' },
  ];

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Brand Introduction Hero */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
              About AUREVÉ · Founded in Paris
            </p>
            <h1 className="mt-4 font-serif text-[44px] sm:text-[58px] lg:text-[66px] leading-[1.03] text-[#1A1918]">
              Quiet luxury shaped by architecture and time.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.72] text-[#57514A]">
              We believe clothing and everyday objects should whisper rather than announce themselves. Every AUREVÉ piece is conceived for calm confidence, tactile honesty, and decades of graceful wear.
            </p>
          </div>
        </div>

        <div className="mt-14 aspect-[16/9] w-full bg-[#EFEAE2]">
          <LuxuryImage
            src={ASSETS.atelierStory}
            alt="Inside the AUREVÉ Parisian atelier workroom"
            objectPosition="center center"
            wrapperClassName="w-full h-full"
            priority
          />
        </div>
      </section>

      {/* Philosophy, Mission & Vision */}
      <section className="bg-[#F3EFEA] border-y border-[#E2DBD1] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <RevealSection>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">01. Philosophy</p>
            <h2 className="mt-3 font-serif text-[30px] text-[#1A1918]">Reduction as Craft</h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#57514A]">
              By stripping away ornamental excess, only proportion, seam tension, and fiber quality remain. When there is nowhere for imperfection to hide, every millimeter of tailoring becomes deliberate.
            </p>
          </RevealSection>

          <RevealSection delayMs={90}>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">02. Mission</p>
            <h2 className="mt-3 font-serif text-[30px] text-[#1A1918]">Enduring Wardrobes</h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#57514A]">
              To build a small, cohesive collection of natural-fiber outerwear, suiting, leather goods, and refillable fragrance that replaces disposable seasonal turnover with lifelong companions.
            </p>
          </RevealSection>

          <RevealSection delayMs={180}>
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#9C8158]">03. Vision</p>
            <h2 className="mt-3 font-serif text-[30px] text-[#1A1918]">Responsible Pace</h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#57514A]">
              To preserve heritage European mills and independent artisanal workshops through transparent, numbered production batches—honoring both raw earth materials and the hands that shape them.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[104px]">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
              Our Story
            </p>
            <h2 className="mt-2 font-serif text-[36px] sm:text-[44px] leading-[1.08] text-[#1A1918]">
              Eight years of measured progression.
            </h2>
            <div className="mt-8 aspect-[3/4] w-full max-w-[400px] bg-[#EFEAE2]">
              <LuxuryImage
                src={ASSETS.cashmereCoat}
                alt="Valois Double-Breasted Cashmere Coat archival icon"
                objectPosition="center center"
                wrapperClassName="w-full h-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E2DBD1] border-t border-b border-[#E2DBD1]">
            {milestones.map((m) => (
              <RevealSection key={m.year} className="py-9 sm:py-11 grid grid-cols-1 sm:grid-cols-12 gap-4">
                <p className="sm:col-span-3 font-serif text-3xl tabular text-[#9C8158]">
                  {m.year}
                </p>
                <div className="sm:col-span-9">
                  <h3 className="font-serif text-[26px] text-[#1A1918]">{m.title}</h3>
                  <p className="mt-2.5 text-sm leading-[1.75] text-[#57514A]">{m.text}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Salons & CTA */}
      <section className="bg-[#1A1918] text-[#FAF8F5] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#322F2C]">
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#B89D74]">
                Visit Us
              </p>
              <h2 className="mt-2 font-serif text-[36px] sm:text-[44px] leading-tight">
                Global Private Salons
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#B89D74] text-xs tracking-[0.15em] uppercase hover:bg-[#B89D74] hover:text-[#1A1918] transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Arrange an Appointment</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {salons.map((salon) => (
              <div key={salon.city}>
                <h3 className="font-serif text-2xl text-[#FAF8F5]">{salon.city}</h3>
                <p className="mt-2 text-sm text-[#CFC4B4]">{salon.address}</p>
                <p className="mt-1 text-xs text-[#9E9487]">{salon.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
