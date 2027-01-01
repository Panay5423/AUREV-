import { CuratedCollection, FaqCategory, FaqItem } from '../types/store';
import { ASSETS } from './products';

export const PROMO_CODES: Record<string, { rate: number; label: string }> = {
  AUREVE10: { rate: 0.1, label: '10% Private Welcome' },
  MAISON15: { rate: 0.15, label: '15% Atelier Privilege' },
};

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    slug: 'essentials',
    title: 'Essentials',
    kicker: 'Permanent Wardrobe',
    subtitle: 'Architectural building blocks designed to layer seamlessly from morning studio to evening table.',
    editorialIntro:
      'Rooted in warm ivory, anthracite, and travertine neutrals, the Essentials edit distills a complete modern wardrobe into timeless, unhurried proportions. Each piece is milled in repeatable seasonal dye lots so garments purchased years apart remain harmoniously paired.',
    seasonNote: 'Permanent Collection · Restocked Quarterly',
    image: ASSETS.silkBlazer,
    objectPosition: 'center 26%',
    productIds: ['avr-003', 'avr-005', 'avr-007', 'avr-001'],
    highlights: [
      'Fine Biella wool-silk crepe and combed cashmere',
      'Interchangeable monochrome palette across outerwear and suiting',
      'Complimentary sleeve and hem adjustments at Paris & New York salons',
    ],
  },
  {
    slug: 'signature',
    title: 'Signature Collection',
    kicker: 'House Icons',
    subtitle: 'The unmistakable coats, structured leather, and mineral fragrance that define AUREVÉ.',
    editorialIntro:
      'Conceived during our founding season on Rue Saint-Honoré, each Signature piece undergoes continuous refinement without ever chasing passing trends. From hand-felled double-faced cashmere lapels to our custom brushed brass turn-lock, these icons carry the unmistakable quiet geometry of the maison.',
    seasonNote: 'Archival Icons · Available Year-Round',
    image: ASSETS.cashmereCoat,
    objectPosition: 'center 22%',
    productIds: ['avr-001', 'avr-002', 'avr-003', 'avr-004'],
    highlights: [
      'Signature double-faced virgin wool and Mongolian cashmere',
      'Hand-numbered leather goods crafted in Florence',
      'Santal Travertin 22% extrait compounded in Grasse',
    ],
  },
  {
    slug: 'everyday-luxury',
    title: 'Everyday Luxury',
    kicker: 'Tactile Rituals',
    subtitle: 'Thoughtful leather carryalls, featherweight knits, and intimate scents composed for daily pleasure.',
    editorialIntro:
      'Luxury reveals itself most honestly in the objects you reach for every morning—the cool weight of a basalt fragrance cap, the soft give of drum-dyed calfskin against a wool sleeve, the airy warmth of silk-cashmere resting gently at the collarbone.',
    seasonNote: 'Daily Carry & Dressing Edit',
    image: ASSETS.leatherTote,
    objectPosition: 'center 42%',
    productIds: ['avr-002', 'avr-004', 'avr-005', 'avr-008'],
    highlights: [
      'Supple full-grain Tuscan calfskin finished with natural wax',
      'Featherweight 2-ply mulberry silk and cashmere knitwear',
      'Refillable architectural glass flacons with discovery vials',
    ],
  },
  {
    slug: 'limited-edition',
    title: 'Limited Edition',
    kicker: 'Numbered Archive',
    subtitle: 'Small-batch coats, evening leather, and rare deadstock textiles issued in strictly numbered quantities.',
    editorialIntro:
      'Each autumn and spring, our Paris workroom secures small remaining bolts from heritage Italian mills—often fewer than sixty meters per dye bath. Once cut, hand-finished, and numbered by its lead tailor, a Limited Edition piece enters the maison archive permanently.',
    seasonNote: 'Edition of 60 · Individually Numbered',
    image: ASSETS.heroCampaign,
    objectPosition: '74% 24%',
    productIds: ['avr-006', 'avr-008', 'avr-001', 'avr-004'],
    highlights: [
      'Rare 580 gsm double-faced cashmere sourced in single mill runs',
      'Individually numbered linen atelier label stitched inside lining',
      'Ships in bespoke unbleached cotton dust bag and cedar hanger',
    ],
  },
];

export const FAQ_CATEGORIES: ('All' | FaqCategory)[] = [
  'All',
  'Shipping & Delivery',
  'Returns & Exchanges',
  'Sizing & Care',
  'Products & Craft',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Shipping & Delivery',
    question: 'Do you offer complimentary shipping?',
    answer:
      'Yes. All orders over $450 qualify for complimentary carbon-neutral standard courier delivery inside our signature unbleached ivory presentation box. Orders below $450 carry a flat $18 courier fee, and express priority air delivery is available for $25.',
  },
  {
    id: 'faq-2',
    category: 'Shipping & Delivery',
    question: 'How quickly will my order dispatch?',
    answer:
      'In-stock garments, leather goods, and fragrance placed before 14:00 local time dispatch within 24 business hours from our Paris or New York fulfillment salons. You will receive tracking details immediately upon courier collection.',
  },
  {
    id: 'faq-3',
    category: 'Shipping & Delivery',
    question: 'Do you ship internationally and are duties included?',
    answer:
      'We ship worldwide across Europe, North America, the United Kingdom, Switzerland, and Japan. Estimated duties and taxes are transparently summarized during checkout so your parcel arrives without unexpected doorstep fees.',
  },
  {
    id: 'faq-4',
    category: 'Returns & Exchanges',
    question: 'What is your return and exchange policy?',
    answer:
      'Unworn garments and unused leather goods or sealed fragrances may be returned or exchanged within 30 days of delivery. Original woven tags, dust bags, and rigid presentation boxes should be included.',
  },
  {
    id: 'faq-5',
    category: 'Returns & Exchanges',
    question: 'How do I request a complimentary size exchange?',
    answer:
      'Simply reach out to concierge@aureve-maison.com with your order reference and desired size. Our client team will reserve the replacement garment immediately and arrange a scheduled courier pickup at no additional cost.',
  },
  {
    id: 'faq-6',
    category: 'Returns & Exchanges',
    question: 'Are monogrammed or tailored pieces eligible for return?',
    answer:
      'Pieces personalized with hot-stamped leather monogramming or custom salon hemming are final sale. If you are uncertain about sleeve or trouser length, we recommend trying the garment prior to requesting complimentary tailoring.',
  },
  {
    id: 'faq-7',
    category: 'Sizing & Care',
    question: 'How do AUREVÉ coats and blazers fit?',
    answer:
      'Our outerwear is cut with refined architectural ease designed to layer comfortably over structured tailoring or heavyweight knitwear. Take your usual size for the intended runway drape, or size down one step for a closer shoulder line.',
  },
  {
    id: 'faq-8',
    category: 'Sizing & Care',
    question: 'How should I preserve double-faced cashmere?',
    answer:
      'Allow natural fibers to breathe between wears on the supplied wide cedar hanger. Gently brush surface dust downward using a soft boar-bristle garment brush, steam lightly rather than pressing, and dry clean sparingly with a specialist cleaner.',
  },
  {
    id: 'faq-9',
    category: 'Sizing & Care',
    question: 'How do I care for Tuscan full-grain calfskin?',
    answer:
      'Keep your leather tote or satchel stuffed with acid-free tissue inside its linen dust bag when resting. Wipe gently with a dry, lint-free cotton cloth and avoid prolonged exposure to rain or direct radiators.',
  },
  {
    id: 'faq-10',
    category: 'Products & Craft',
    question: 'Where are AUREVÉ pieces crafted?',
    answer:
      'Coats and tailored suiting are hand-finished in our Rue Saint-Honoré workroom in Paris using wool and cashmere woven in Biella, Italy. Leather goods are crafted in Florence, knitwear is linked in Umbria, and fragrances are macerated in Grasse.',
  },
  {
    id: 'faq-11',
    category: 'Products & Craft',
    question: 'Can I refill my Santal Travertin fragrance bottle?',
    answer:
      'Yes. Every 100 ml Santal Travertin glass flacon is designed with a removable pump collar and can be refilled at our Paris, New York, London, and Tokyo salons at a reduced archive price.',
  },
  {
    id: 'faq-12',
    category: 'Products & Craft',
    question: 'Is checkout on this website real?',
    answer:
      'No. This website is an interactive frontend portfolio showcase for the fictional luxury brand AUREVÉ. All cart items, wishlists, promo codes, and orders run locally in your browser without real payments or external data transmission.',
  },
];

export function getCuratedCollectionBySlug(slug?: string): CuratedCollection | undefined {
  return CURATED_COLLECTIONS.find((c) => c.slug === slug);
}
