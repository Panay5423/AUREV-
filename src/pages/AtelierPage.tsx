import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/products';
import { LuxuryImage } from '../components/LuxuryImage';
import { RevealSection } from '../components/RevealSection';

export function AtelierPage() {
  const pillars = [
    {
      index: '01.',
      title: 'Material Provenance',
      body: 'Every garment starts at family-owned weaving houses in Biella and tanneries in Tuscany. We work exclusively with unbleached virgin wool, Grade-A cashmere, mulberry silk, and vegetable-tanned full-grain calfskin.',
    },
    {
      index: '02.',
      title: 'Architectural Construction',
      body: 'Floating horsehair canvas chests, hand-felled double-faced seams, and solid horn or brushed brass closures allow each silhouette to hold structure effortlessly while softening to its wearer over time.',
    },
    {
      index: '03.',
      title: 'Small Numbered Runs',
      body: 'Rather than overproducing seasonal surplus, AUREVÉ releases limited collections of sixty pieces per reference—preserving artisanal attention and ensuring quiet individuality.',
    },
  ];

  return (
    <div className="bg-[#FAF8F5]">
      {/* Hero Banner */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-[760px]">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[#9C8158]">
            The Maison · Rue Saint-Honoré
          </p>
          <h1 className="mt-4 font-serif text-[42px] sm:text-[56px] lg:text-[64px] leading-[1.04] text-[#1A1918]">
            Crafted in silence. Built to remain.
          </h1>
          <p className="mt-6 text-[16px] leading-[1.7] text-[#57514A] max-w-[580px]">
            Founded in Paris with a singular conviction: that true luxury lies not in ornament or volume, but in honest proportion, tactile weight, and the unseen discipline of hand-finishing.
          </p>
        </div>

        <div className="mt-14 aspect-[16/9] w-full">
          <LuxuryImage
            src={ASSETS.atelierStory}
            alt="Sunlit AUREVÉ atelier workroom in Paris"
            objectPosition="center center"
            wrapperClassName="w-full h-full"
            priority
          />
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section id="craftsmanship" className="bg-[#F3EFEA] border-y border-[#E2DBD1] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {pillars.map((pillar, idx) => (
              <RevealSection key={pillar.index} delayMs={idx * 90}>
                <p className="font-serif text-3xl text-[#9C8158]">{pillar.index}</p>
                <h2 className="mt-4 font-serif text-[28px] text-[#1A1918]">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-sm leading-[1.75] text-[#57514A]">
                  {pillar.body}
                </p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Split */}
      <section id="materials" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 aspect-[4/5] lg:aspect-auto lg:min-h-[520px]">
            <LuxuryImage
              src={ASSETS.fragranceBottle}
              alt="Santal Travertin fragrance flacon crafted in Grasse"
              wrapperClassName="w-full h-full"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E665D]">
              Grasse · Florence · Biella
            </p>
            <h2 className="mt-3 font-serif text-[36px] sm:text-[44px] leading-[1.08] text-[#1A1918]">
              Sensory restraint across wardrobe and scent.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#57514A]">
              Whether drafting an unlined double-cashmere overcoat, selecting full-grain calfskin hides in Florence, or macerating Santal Travertin in Grasse, our designers apply one shared grammar: warm stone neutrals, tactile natural grain, and serene visual weight.
            </p>
            <div className="mt-10 pt-8 border-t border-[#E2DBD1] flex flex-wrap gap-10">
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#6E665D]">Paris Salon</p>
                <p className="mt-1.5 text-sm text-[#1A1918]">28 Rue Saint-Honoré, 75001</p>
                <p className="text-xs text-[#6E665D] mt-0.5">Mon–Sat · 10:30 – 19:00</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.12em] uppercase text-[#6E665D]">Private Fittings</p>
                <p className="mt-1.5 text-sm text-[#1A1918]">concierge@aureve-maison.com</p>
                <p className="text-xs text-[#6E665D] mt-0.5">By appointment worldwide</p>
              </div>
            </div>
            <div className="mt-10">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1918] text-[#FAF8F5] text-xs tracking-[0.16em] uppercase hover:bg-[#322F2C] transition-colors"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
