import {
  CollectionCardData,
  DeliveryOption,
  GalleryPost,
  Product,
  Testimonial,
} from '../types/store';

export const ASSETS = {
  heroCampaign: '/src/assets/images/hero_campaign_editorial_1798356946332.jpg',
  cashmereCoat: '/src/assets/images/product_cashmere_coat_1798356946182.jpg',
  leatherTote: '/src/assets/images/product_leather_tote_1798356948357.jpg',
  silkBlazer: '/src/assets/images/product_silk_blazer_1798356950178.jpg',
  fragranceBottle: '/src/assets/images/product_fragrance_bottle_1798356951071.jpg',
  atelierStory: '/src/assets/images/editorial_atelier_story_1798356950551.jpg',
} as const;

export const ANNOUNCEMENTS = [
  'Complimentary express shipping on orders over $450',
  'Autumn–Winter Collection No. 04 now available online',
  'Private monogramming available on all Italian leather goods',
];

export const CATEGORY_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All Pieces' },
  { value: 'outerwear', label: 'Outerwear' },
  { value: 'tailoring', label: 'Tailoring' },
  { value: 'leather-goods', label: 'Leather Goods' },
  { value: 'knitwear', label: 'Knitwear' },
  { value: 'fragrance', label: 'Fragrance' },
];

export const COLLECTIONS: CollectionCardData[] = [
  {
    slug: 'outerwear',
    title: 'Architectural Outerwear',
    subtitle: 'Double-faced Mongolian cashmere and virgin wool overcoats.',
    countLabel: '2 Pieces',
    image: ASSETS.cashmereCoat,
    objectPosition: 'center 25%',
  },
  {
    slug: 'leather-goods',
    title: 'Maroquinerie',
    subtitle: 'Structured calfskin silhouettes finished with brushed brass.',
    countLabel: '2 Pieces',
    image: ASSETS.leatherTote,
    objectPosition: 'center 42%',
  },
  {
    slug: 'tailoring',
    title: 'Evening & Day Tailoring',
    subtitle: 'Quietly commanding proportions cut in Biella wool-silk.',
    countLabel: '2 Pieces',
    image: ASSETS.silkBlazer,
    objectPosition: 'center 30%',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'avr-001',
    slug: 'valois-double-breasted-cashmere-coat',
    name: 'Valois Double-Breasted Coat',
    subtitle: 'Double-faced virgin wool & cashmere',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 1890,
    tag: 'Signature',
    isBestSeller: true,
    isNewArrival: false,
    popularity: 99,
    releaseOrder: 8,
    rating: 4.9,
    reviewCount: 47,
    shortDescription:
      'Cut with generous architectural shoulders and hand-finished blind seams, the Valois Coat drapes effortlessly over suiting or fine knitwear.',
    editorialNote:
      'Woven exclusively for AUREVÉ in Biella, Italy from brushed oatmeal cashmere blended with long-staple virgin wool for enduring structure without weight.',
    materials: [
      '70% Virgin Wool, 30% Mongolian Cashmere',
      'Full Bemberg cupro sleeve lining',
      'Ethically sourced polished horn buttons',
      'Hand-stitched double-faced lapels',
    ],
    care: [
      'Specialist dry clean only',
      'Brush gently with a soft garment brush after wear',
      'Store on the supplied wide cedar hanger in its cotton garment bag',
    ],
    origin: 'Hand-finished in Paris, France',
    sku: 'AVR-OTW-001',
    colors: [
      { name: 'Oatmeal Ivory', hex: '#DDD5C7' },
      { name: 'Charcoal Noir', hex: '#2B2A29', filterClass: 'grayscale contrast-[1.08] brightness-[0.68]' },
      { name: 'Warm Taupe', hex: '#A99C8A', filterClass: 'sepia-[0.22] brightness-[0.90] contrast-[1.04]' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      {
        src: ASSETS.cashmereCoat,
        alt: 'Valois Double-Breasted Cashmere Coat in Oatmeal Ivory front view',
        objectPosition: 'center center',
        caption: 'Front silhouette in Oatmeal Ivory',
      },
      {
        src: ASSETS.heroCampaign,
        alt: 'Model wearing Valois Cashmere Coat in Parisian courtyard',
        objectPosition: '75% 22%',
        caption: 'Campaign styling in natural afternoon light',
      },
      {
        src: ASSETS.cashmereCoat,
        alt: 'Close-up of peaked lapel and horn buttons on Valois Coat',
        objectPosition: '48% 34%',
        zoomScale: 1.9,
        caption: 'Sculptural lapel and natural horn fastening',
      },
      {
        src: ASSETS.atelierStory,
        alt: 'AUREVÉ Parisian atelier bolts of ivory cashmere fabric',
        objectPosition: '32% 65%',
        caption: 'Fabric rolls inside our Rue Saint-Honoré workroom',
      },
    ],
    stockNote: 'In stock · Ships within 24 hours',
  },
  {
    id: 'avr-002',
    slug: 'maison-structured-calfskin-tote',
    name: 'Maison No. 01 Structured Tote',
    subtitle: 'Full-grain Italian pebbled calfskin',
    category: 'leather-goods',
    categoryLabel: 'Leather Goods',
    price: 1240,
    tag: 'Best Seller',
    isBestSeller: true,
    isNewArrival: false,
    popularity: 96,
    releaseOrder: 7,
    rating: 4.9,
    reviewCount: 62,
    shortDescription:
      'An understated everyday architectural tote crafted from supple drum-dyed calfskin, anchored by a custom brushed champagne brass turn-lock.',
    editorialNote:
      'Designed around a 14-inch laptop silhouette without compromising sculptural restraint. Unlined suede interior reveals two discreet zippered compartments.',
    materials: [
      '100% Full-grain Tuscan calfskin exterior',
      'Tonal split-suede interior lining',
      'Custom solid brushed brass turn-lock clasp',
      'Hand-painted tonal edge glazing',
    ],
    care: [
      'Wipe clean with a dry, lint-free cotton cloth',
      'Avoid prolonged exposure to direct moisture and heat',
      'Keep stuffed with acid-free tissue inside its linen dust bag',
    ],
    origin: 'Crafted in Florence, Italy',
    sku: 'AVR-LRG-002',
    colors: [
      { name: 'Espresso Noir', hex: '#262320' },
      { name: 'Saddle Umber', hex: '#6B4F3B', filterClass: 'sepia-[0.42] brightness-[1.06] saturate-[1.15]' },
      { name: 'Alabaster Sand', hex: '#C9BFAF', filterClass: 'brightness-[1.18] contrast-[0.92] saturate-[0.6]' },
    ],
    sizes: ['One Size'],
    images: [
      {
        src: ASSETS.leatherTote,
        alt: 'Maison No. 01 Structured Leather Tote on travertine plinth',
        objectPosition: 'center 42%',
        caption: 'Maison No. 01 in Espresso Noir',
      },
      {
        src: ASSETS.leatherTote,
        alt: 'Detail of brushed champagne gold clasp and leather grain',
        objectPosition: '50% 48%',
        zoomScale: 2.0,
        caption: 'Custom brushed brass clasp and hand-painted edges',
      },
      {
        src: ASSETS.leatherTote,
        alt: 'Architectural gusset profile view on limestone pedestal',
        objectPosition: '70% 58%',
        zoomScale: 1.55,
        caption: 'Structured side gusset and rolled top handles',
      },
    ],
    stockNote: 'Only 4 remaining in Espresso Noir',
  },
  {
    id: 'avr-003',
    slug: 'solene-wool-silk-tailored-blazer',
    name: 'Solène Tailored Blazer',
    subtitle: 'Fine Biella wool-silk crepe',
    category: 'tailoring',
    categoryLabel: 'Tailoring',
    price: 980,
    tag: 'Best Seller',
    isBestSeller: true,
    isNewArrival: true,
    popularity: 94,
    releaseOrder: 10,
    rating: 4.8,
    reviewCount: 38,
    shortDescription:
      'Single-breasted tailoring cut to skim the waist with precision. Crisp peaked lapels and articulated sleeves transition effortlessly from morning to evening.',
    editorialNote:
      'Constructed over a floating horsehair canvas chest piece so the jacket molds gradually to its wearer over years of wear.',
    materials: [
      '78% Super 140s Virgin Wool, 22% Mulberry Silk',
      'Breathable ivory silk-blend lining',
      'Single matte horn button closure',
      'Functional surgeon cuffs',
    ],
    care: [
      'Dry clean sparingly using gentle solvent',
      'Steam lightly between wears to relax natural fibers',
    ],
    origin: 'Tailored in Paris, France',
    sku: 'AVR-TLR-003',
    colors: [
      { name: 'Charcoal Anthracite', hex: '#2D2E2E' },
      { name: 'Midnight Espresso', hex: '#1F1B18', filterClass: 'sepia-[0.18] brightness-[0.88] contrast-[1.06]' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      {
        src: ASSETS.silkBlazer,
        alt: 'Solène Wool-Silk Tailored Blazer in Charcoal Anthracite',
        objectPosition: 'center 25%',
        caption: 'Tailored fit over the Ivory Silk Rollneck',
      },
      {
        src: ASSETS.silkBlazer,
        alt: 'Detail of fine cuff tailoring and brushed gold hardware styling',
        objectPosition: '62% 66%',
        zoomScale: 1.9,
        caption: 'Articulated sleeve cuff and silk-blend lining reveal',
      },
      {
        src: ASSETS.atelierStory,
        alt: 'Hand-sketched garment pattern paper inside the atelier',
        objectPosition: '58% 45%',
        caption: 'Original archival drafting block',
      },
    ],
    stockNote: 'In stock · Complimentary sleeve tailoring',
  },
  {
    id: 'avr-004',
    slug: 'santal-travertin-eau-de-parfum',
    name: 'Santal Travertin Eau de Parfum',
    subtitle: '100 ml · Extrait concentration',
    category: 'fragrance',
    categoryLabel: 'Fragrance',
    price: 295,
    tag: 'Signature',
    isBestSeller: true,
    isNewArrival: true,
    popularity: 95,
    releaseOrder: 11,
    rating: 5.0,
    reviewCount: 84,
    shortDescription:
      'A mineral, sunlit woody composition opening with Calabrian bergamot and dry fig leaf, settling into Mysore sandalwood, white iris, and smoked cedar.',
    editorialNote:
      'Compounded in Grasse in small macerated batches. Housed in a refillable architectural flacon topped with a hand-turned basalt stone cap and cotton rag label.',
    materials: [
      'Top Notes: Calabrian Bergamot, Crushed Fig Leaf, Cardamom',
      'Heart Notes: Florentine Orris, White Tea, Warm Limestone Accord',
      'Base Notes: Mysore Sandalwood, Smoked Atlas Cedar, Vetiver',
      '22% Parfum oil concentration · Alcohol derived from organic wheat',
    ],
    care: [
      'Store away from direct sunlight to preserve top-note clarity',
      'Flacon is refillable at all AUREVÉ boutiques',
    ],
    origin: 'Compounded & bottled in Grasse, France',
    sku: 'AVR-FRG-004',
    colors: [
      { name: '100 ml Flacon', hex: '#D8C7A8' },
      { name: '50 ml Travel Flacon', hex: '#BFA988', filterClass: 'brightness-[0.95] contrast-[1.03]' },
    ],
    sizes: ['50 ml', '100 ml'],
    images: [
      {
        src: ASSETS.fragranceBottle,
        alt: 'Santal Travertin Eau de Parfum bottle on travertine stone',
        objectPosition: 'center center',
        caption: 'Hand-finished basalt cap & heavy architectural glass',
      },
      {
        src: ASSETS.fragranceBottle,
        alt: 'Close-up of unbleached cotton label and golden liquid',
        objectPosition: '50% 60%',
        zoomScale: 1.75,
        caption: 'Cold-pressed cotton paper label with raw amber extrait',
      },
      {
        src: ASSETS.atelierStory,
        alt: 'Sunlit Parisian studio ambience inspiring Santal Travertin',
        objectPosition: '40% 50%',
        caption: 'Composed in response to limestone and morning light',
      },
    ],
    stockNote: 'In stock · Includes 2 ml discovery sample',
  },
  {
    id: 'avr-005',
    slug: 'celeste-draped-silk-rollneck',
    name: 'Céleste Silk-Cashmere Rollneck',
    subtitle: 'Featherweight 2-ply knitwear',
    category: 'knitwear',
    categoryLabel: 'Knitwear',
    price: 460,
    tag: 'New Arrival',
    isBestSeller: false,
    isNewArrival: true,
    popularity: 88,
    releaseOrder: 12,
    rating: 4.9,
    reviewCount: 29,
    shortDescription:
      'Knitted in a fluid jersey stitch from mulberry silk and combed cashmere, featuring a softly sculpted cowl collar that layers smoothly under tailoring.',
    editorialNote:
      'Dyed in raw undyed ivory and warm sandstone pigments that preserve the fiber’s natural luster and breathability across seasons.',
    materials: [
      '65% Grade-A Inner Mongolian Cashmere',
      '35% Mulberry Silk filament',
      'Hand-linked tubular cuffs and hem',
    ],
    care: [
      'Hand wash cold with neutral wool detergent',
      'Dry flat on a clean cotton towel away from radiators',
      'Store folded, never hung',
    ],
    origin: 'Knitted in Umbria, Italy',
    sku: 'AVR-KNW-005',
    colors: [
      { name: 'Chalk Ivory', hex: '#EDE7DC' },
      { name: 'Stone Grey', hex: '#9A9690', filterClass: 'grayscale brightness-[0.88]' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      {
        src: ASSETS.silkBlazer,
        alt: 'Céleste Silk-Cashmere Rollneck draped beneath blazer',
        objectPosition: '50% 24%',
        zoomScale: 1.55,
        caption: 'Softly draped collar styled under the Solène Blazer',
      },
      {
        src: ASSETS.atelierStory,
        alt: 'Folded bolts of ivory cashmere yarn inside atelier',
        objectPosition: '22% 72%',
        caption: 'Natural undyed cashmere fiber swatch',
      },
    ],
    stockNote: 'In stock · Ships within 24 hours',
  },
  {
    id: 'avr-006',
    slug: 'courtyard-belted-atelier-overcoat',
    name: 'Marais Relaxed Atelier Overcoat',
    subtitle: 'Full-length unlined double cashmere',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 2150,
    tag: 'Limited Run',
    isBestSeller: false,
    isNewArrival: true,
    popularity: 91,
    releaseOrder: 13,
    rating: 5.0,
    reviewCount: 19,
    shortDescription:
      'Captured in our Autumn campaign, the Marais Overcoat offers an enveloping floor-skimming cut with deep architectural welt pockets and storm collar.',
    editorialNote:
      'Produced in a numbered edition of 60 garments per season. Each coat requires 18 hours of hand-felled seam finishing by a single master tailor.',
    materials: [
      '100% Double-faced Cashmere (580 gsm)',
      'Corozo nut internal anchor buttons',
      'Pure silk pocket bags',
    ],
    care: [
      'Air on a padded hanger after wear',
      'Specialist luxury dry clean only',
    ],
    origin: 'Numbered edition · Made in Paris',
    sku: 'AVR-OTW-006',
    colors: [
      { name: 'Cream Alabaster', hex: '#E5DEC9' },
      { name: 'Obsidian Slate', hex: '#232322', filterClass: 'grayscale contrast-[1.12] brightness-[0.65]' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      {
        src: ASSETS.heroCampaign,
        alt: 'Model wearing Marais Relaxed Atelier Overcoat in courtyard',
        objectPosition: '73% 24%',
        zoomScale: 1.5,
        caption: 'Full-length silhouette from the Autumn–Winter campaign',
      },
      {
        src: ASSETS.cashmereCoat,
        alt: 'Double-faced wool cashmere texture detail',
        objectPosition: '46% 52%',
        zoomScale: 1.85,
        caption: 'Hand-felled welt pocket construction',
      },
    ],
    stockNote: 'Limited Run · 6 of 60 pieces remaining',
  },
  {
    id: 'avr-007',
    slug: 'archive-pleated-wool-trouser',
    name: 'Saint-Honoré Pleated Trouser',
    subtitle: 'High-waisted tropical wool flannel',
    category: 'tailoring',
    categoryLabel: 'Tailoring',
    price: 540,
    isBestSeller: false,
    isNewArrival: false,
    popularity: 85,
    releaseOrder: 6,
    rating: 4.8,
    reviewCount: 31,
    shortDescription:
      'Sharp forward pleats elongate the leg line into a relaxed straight taper, anchored by an extended tab waistband and concealed side adjusters.',
    editorialNote:
      'Paired with the Solène Blazer for a tonal monochrome uniform, or softened with cashmere knitwear on weekends.',
    materials: [
      '100% High-twist Australian Merino Flannel',
      'Knee-length silk-viscose lining',
      'Hidden hook-and-bar waist closure',
    ],
    care: ['Dry clean recommended', 'Press vertically on low steam'],
    origin: 'Made in Portugal',
    sku: 'AVR-TLR-007',
    colors: [
      { name: 'Deep Charcoal', hex: '#2B2B2A' },
      { name: 'Warm Putty', hex: '#B8AD9E', filterClass: 'sepia-[0.25] brightness-[1.28] contrast-[0.9]' },
    ],
    sizes: ['34', '36', '38', '40', '42'],
    images: [
      {
        src: ASSETS.silkBlazer,
        alt: 'High-waisted pleated charcoal wool trouser detail',
        objectPosition: '50% 82%',
        zoomScale: 1.6,
        caption: 'Tailored high rise with clean extended waistband',
      },
      {
        src: ASSETS.heroCampaign,
        alt: 'Full-length styling of Saint-Honoré trousers with overcoat',
        objectPosition: '72% 72%',
        zoomScale: 1.85,
        caption: 'Straight tailored drape in motion',
      },
    ],
    stockNote: 'In stock · Complimentary hemming',
  },
  {
    id: 'avr-008',
    slug: 'rivoli-structured-evening-satchel',
    name: 'Rivoli Mini Leather Satchel',
    subtitle: 'Hand-burnished calfskin & brass',
    category: 'leather-goods',
    categoryLabel: 'Leather Goods',
    price: 890,
    tag: 'New Arrival',
    isBestSeller: false,
    isNewArrival: true,
    popularity: 89,
    releaseOrder: 14,
    rating: 4.9,
    reviewCount: 22,
    shortDescription:
      'A refined miniature interpretation of our Maison tote with a removable crossbody strap, sized thoughtfully for evening essentials.',
    editorialNote:
      'Hand-stitched using traditional saddle-stitching technique at eight stitches per inch for enduring geometric tension.',
    materials: [
      '100% Vegetable-tanned Italian calfskin',
      'Detachable 18 mm adjustable shoulder strap',
      'Custom engraved brushed champagne hardware',
    ],
    care: ['Store upright in cotton dust bag', 'Condition annually with neutral balm'],
    origin: 'Crafted in Florence, Italy',
    sku: 'AVR-LRG-008',
    colors: [
      { name: 'Noir Grain', hex: '#21201E' },
      { name: 'Champagne Limestone', hex: '#D4C7B5', filterClass: 'brightness-[1.2] sepia-[0.18] contrast-[0.9]' },
    ],
    sizes: ['One Size'],
    images: [
      {
        src: ASSETS.leatherTote,
        alt: 'Rivoli Mini Leather Satchel warm tonal perspective',
        objectPosition: '48% 38%',
        zoomScale: 1.45,
        filterClass: 'brightness-[1.06] contrast-[0.97]',
        caption: 'Compact architectural proportion for day to evening',
      },
      {
        src: ASSETS.leatherTote,
        alt: 'Hardware finish detail on Rivoli Mini Satchel',
        objectPosition: '50% 48%',
        zoomScale: 2.2,
        caption: 'Brushed brass lock forged in Tuscany',
      },
    ],
    stockNote: 'In stock · Ships in signature rigid ivory box',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote:
      'I wore the Valois Coat through three weeks of rain and gallery openings in Zurich and London. The double-faced drape still looks freshly pressed—it is genuinely the quietest, most substantial coat I have ever owned.',
    author: 'Camille Laurent',
    role: 'Principal Architect',
    location: 'Geneva',
    productPurchased: 'Valois Double-Breasted Coat',
  },
  {
    id: 't-2',
    quote:
      'Finding a structured leather tote with zero loud branding that comfortably holds my laptop and sketchbook took years. The brushed clasp and suede lining on the Maison No. 01 feel considered from every angle.',
    author: 'Elena Rostova',
    role: 'Creative Director',
    location: 'New York',
    productPurchased: 'Maison No. 01 Structured Tote',
  },
  {
    id: 't-3',
    quote:
      'Santal Travertin smells like warm stone after late afternoon sun. Subtle enough for an intimate dinner yet lingering on a cashmere scarf two days later.',
    author: 'Henrik Lindholm',
    role: 'Editorial Photographer',
    location: 'Copenhagen',
    productPurchased: 'Santal Travertin Eau de Parfum',
  },
];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'g-1',
    handle: '@aureve.maison',
    image: ASSETS.heroCampaign,
    objectPosition: '74% 25%',
    caption: 'Quiet geometry in the third arrondissement. Featuring the Marais Atelier Overcoat from Collection No. 04.',
    location: 'Paris, France',
    featuredProductSlug: 'courtyard-belted-atelier-overcoat',
    featuredProductName: 'Marais Relaxed Atelier Overcoat',
  },
  {
    id: 'g-2',
    handle: '@aureve.maison',
    image: ASSETS.leatherTote,
    objectPosition: '50% 42%',
    caption: 'Form follows calm. Tuscan pebbled calfskin paired with unpolished travertine.',
    location: 'Florence, Italy',
    featuredProductSlug: 'maison-structured-calfskin-tote',
    featuredProductName: 'Maison No. 01 Structured Tote',
  },
  {
    id: 'g-3',
    handle: '@aureve.maison',
    image: ASSETS.fragranceBottle,
    objectPosition: '50% 50%',
    caption: 'Morning light across limestone and dry fig leaf. Santal Travertin in 100 ml refillable glass.',
    location: 'Grasse, France',
    featuredProductSlug: 'santal-travertin-eau-de-parfum',
    featuredProductName: 'Santal Travertin Eau de Parfum',
  },
  {
    id: 'g-4',
    handle: '@aureve.maison',
    image: ASSETS.atelierStory,
    objectPosition: '48% 48%',
    caption: 'Inside Rue Saint-Honoré. Pattern drafting, chalk lines, and double-faced bolts awaiting winter fitting.',
    location: 'Atelier Paris',
    featuredProductSlug: 'valois-double-breasted-cashmere-coat',
    featuredProductName: 'Valois Double-Breasted Coat',
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'standard',
    label: 'Complimentary Standard Delivery',
    description: 'Signature ivory garment box with carbon-neutral courier',
    eta: '4–6 business days',
    price: 0,
  },
  {
    id: 'express',
    label: 'Express Priority Courier',
    description: 'Insured air freight with real-time concierge tracking',
    eta: '1–2 business days',
    price: 25,
  },
  {
    id: 'courier',
    label: 'Private White-Glove Messenger',
    description: 'Scheduled same-day delivery in major metropolitan centers',
    eta: 'Today before 19:00',
    price: 60,
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductBySlug(identifier?: string): Product | undefined {
  if (!identifier) return undefined;
  return PRODUCTS.find((p) => p.slug === identifier || p.id === identifier);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const others = PRODUCTS.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category).sort((a, b) => b.popularity - a.popularity);
  return [...sameCategory, ...rest].slice(0, count);
}
