import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, OrderRecord, Product, ToastMessage } from '../types/store';
import { PROMO_CODES } from '../data/content';

const STORAGE_KEYS = {
  cart: 'aureve_cart_v1',
  wishlist: 'aureve_wishlist_v1',
  orders: 'aureve_orders_v1',
  newsletter: 'aureve_newsletter_v1',
  recentlyViewed: 'aureve_recently_viewed_v1',
  promo: 'aureve_promo_v1',
};

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  recentlyViewed: string[];
  cartCount: number;
  cartSubtotal: number;
  appliedPromo: string | null;
  discountAmount: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  newsletterEmail: string | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (
    product: Product,
    options?: {
      color?: string;
      colorHex?: string;
      size?: string;
      quantity?: number;
      openDrawer?: boolean;
    }
  ) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  trackProductView: (productId: string) => void;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  saveOrder: (order: OrderRecord) => void;
  subscribeNewsletter: (email: string) => void;
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  setCursorLabel: (label: string | null) => void;
  cursorLabel: string | null;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    safeReadStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.recentlyViewed, [])
  );
  const [appliedPromo, setAppliedPromo] = useState<string | null>(() =>
    safeReadStorage<string | null>(STORAGE_KEYS.promo, null)
  );
  const [newsletterEmail, setNewsletterEmail] = useState<string | null>(() =>
    safeReadStorage<string | null>(STORAGE_KEYS.newsletter, null)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.recentlyViewed, JSON.stringify(recentlyViewed));
    } catch {
      // Ignore
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      if (appliedPromo) {
        localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem(STORAGE_KEYS.promo);
      }
    } catch {
      // Ignore
    }
  }, [appliedPromo]);

  useEffect(() => {
    try {
      if (newsletterEmail) {
        localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(newsletterEmail));
      }
    } catch {
      // Ignore
    }
  }, [newsletterEmail]);

  useEffect(() => {
    const locked = isCartOpen || isSearchOpen || isMobileMenuOpen || Boolean(quickViewProduct);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isSearchOpen, isMobileMenuOpen, quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast]
  );

  const openCart = useCallback(() => {
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setQuickViewProduct(null);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openSearch = useCallback(() => {
    setIsCartOpen(false);
    setIsMobileMenuOpen(false);
    setQuickViewProduct(null);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openMobileMenu = useCallback(() => {
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setQuickViewProduct(null);
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  const openQuickView = useCallback((product: Product) => {
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        color?: string;
        colorHex?: string;
        size?: string;
        quantity?: number;
        openDrawer?: boolean;
      }
    ) => {
      const chosenColorObj =
        product.colors.find((c) => c.name === options?.color) ?? product.colors[0];
      const chosenColor = chosenColorObj.name;
      const chosenColorHex = options?.colorHex ?? chosenColorObj.hex;
      const chosenSize = options?.size ?? product.sizes[0];
      const qty = Math.max(1, options?.quantity ?? 1);
      const key = `${product.id}::${chosenColor}::${chosenSize}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(10, item.quantity + qty) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            categoryLabel: product.categoryLabel,
            price: product.price,
            color: chosenColor,
            colorHex: chosenColorHex,
            size: chosenSize,
            quantity: qty,
            image: product.images[0].src,
            imagePosition: product.images[0].objectPosition,
            imageFilter: chosenColorObj.filterClass ?? product.images[0].filterClass,
          },
        ];
      });

      if (options?.openDrawer !== false) {
        setIsCartOpen(true);
      }

      pushToast({
        title: 'Added to bag',
        description: `${product.name} · ${chosenColor}, ${chosenSize}`,
        variant: 'success',
        actionLabel: options?.openDrawer === false ? 'View Bag' : undefined,
        onAction: options?.openDrawer === false ? () => setIsCartOpen(true) : undefined,
      });
    },
    [pushToast]
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(10, quantity) } : item))
    );
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      const target = cart.find((i) => i.key === key);
      setCart((prev) => prev.filter((item) => item.key !== key));
      if (target) {
        pushToast({
          title: 'Removed from bag',
          description: target.name,
          variant: 'info',
        });
      }
    },
    [cart, pushToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          pushToast({
            title: 'Removed from wishlist',
            description: product.name,
            variant: 'info',
          });
          return prev.filter((id) => id !== product.id);
        }
        pushToast({
          title: 'Saved to wishlist',
          description: product.name,
          variant: 'success',
        });
        return [...prev, product.id];
      });
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const trackProductView = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 6);
      return next;
    });
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Enter a privilege code to apply.' };
      }
      const match = PROMO_CODES[code];
      if (!match) {
        return {
          ok: false,
          message: 'Code not recognized. Try AUREVE10 or MAISON15.',
        };
      }
      setAppliedPromo(code);
      pushToast({
        title: 'Privilege code applied',
        description: `${match.label} (${code})`,
        variant: 'success',
      });
      return {
        ok: true,
        message: `${match.label} (${code}) applied to your bag.`,
      };
    },
    [pushToast]
  );

  const clearPromoCode = useCallback(() => {
    setAppliedPromo(null);
  }, []);

  const saveOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      setNewsletterEmail(email);
      pushToast({
        title: 'Welcome to AUREVÉ',
        description: 'Private invitations and seasonal previews will arrive at your inbox.',
        variant: 'success',
      });
    },
    [pushToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo || !PROMO_CODES[appliedPromo]) return 0;
    return Math.round(cartSubtotal * PROMO_CODES[appliedPromo].rate);
  }, [appliedPromo, cartSubtotal]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      recentlyViewed,
      cartCount,
      cartSubtotal,
      appliedPromo,
      discountAmount,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      toasts,
      newsletterEmail,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openMobileMenu,
      closeMobileMenu,
      openQuickView,
      closeQuickView,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      trackProductView,
      applyPromoCode,
      clearPromoCode,
      saveOrder,
      subscribeNewsletter,
      pushToast,
      dismissToast,
      setCursorLabel,
      cursorLabel,
    }),
    [
      cart,
      wishlist,
      orders,
      recentlyViewed,
      cartCount,
      cartSubtotal,
      appliedPromo,
      discountAmount,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      toasts,
      newsletterEmail,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openMobileMenu,
      closeMobileMenu,
      openQuickView,
      closeQuickView,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      trackProductView,
      applyPromoCode,
      clearPromoCode,
      saveOrder,
      subscribeNewsletter,
      pushToast,
      dismissToast,
      cursorLabel,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
