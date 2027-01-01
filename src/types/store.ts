export type CategorySlug =
  | 'all'
  | 'outerwear'
  | 'tailoring'
  | 'leather-goods'
  | 'fragrance'
  | 'knitwear';

export interface ProductColor {
  name: string;
  hex: string;
  filterClass?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: string;
  zoomScale?: number;
  filterClass?: string;
  caption?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  tag?: 'New Arrival' | 'Best Seller' | 'Limited Run' | 'Signature';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  popularity: number;
  releaseOrder: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  editorialNote: string;
  materials: string[];
  care: string[];
  origin: string;
  sku: string;
  colors: ProductColor[];
  sizes: string[];
  images: ProductImage[];
  stockNote: string;
}

export interface CartItem {
  key: string; // productId::color::size
  productId: string;
  slug: string;
  name: string;
  categoryLabel: string;
  price: number;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
  image: string;
  imagePosition?: string;
  imageFilter?: string;
}

export interface CollectionCardData {
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  subtitle: string;
  countLabel: string;
  image: string;
  objectPosition?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  productPurchased: string;
}

export interface GalleryPost {
  id: string;
  handle: string;
  image: string;
  objectPosition?: string;
  filterClass?: string;
  caption: string;
  location: string;
  featuredProductSlug: string;
  featuredProductName: string;
}

export type CuratedCollectionSlug =
  | 'essentials'
  | 'signature'
  | 'everyday-luxury'
  | 'limited-edition';

export interface CuratedCollection {
  slug: CuratedCollectionSlug;
  title: string;
  kicker: string;
  subtitle: string;
  editorialIntro: string;
  seasonNote: string;
  image: string;
  objectPosition?: string;
  filterClass?: string;
  productIds: string[];
  highlights: string[];
}

export type FaqCategory =
  | 'Shipping & Delivery'
  | 'Returns & Exchanges'
  | 'Sizing & Care'
  | 'Products & Craft';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface DeliveryOption {
  id: 'standard' | 'express' | 'courier';
  label: string;
  description: string;
  eta: string;
  price: number;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  status: 'Confirmed — Preparing Shipment';
  email: string;
  phone: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    apartment?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  deliveryMethod: DeliveryOption;
  paymentMethodLabel: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingFee: number;
  tax: number;
  total: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'default' | 'success' | 'info';
}
