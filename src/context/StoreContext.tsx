"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Product, CartItem } from "@/types";
import { PRODUCTS, ALL_PRODUCTS } from "@/data/products";

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  searchQuery: string;
  filteredProducts: Product[];
  toastMessage: string | null;
  cartCount: number;
  cartSubtotal: number;
  cartTax: number;
  cartTotal: number;
  freeShippingProgress: number;
  freeShippingThreshold: number;

  // Actions
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, quantity?: number, finish?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  moveWishlistToCart: (productId: string) => void;
  addRecentlyViewed: (productId: string) => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 2500;
const TAX_RATE = 0.08; // 8% estimated luxury residential tax

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load persistent data from localStorage safely on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("velora_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      } else {
        // Initial luxury demo cart item
        setCart([
          {
            product: PRODUCTS[1], // Calvi Travertine Table
            quantity: 1,
            selectedFinish: "Honed Warm Travertine",
          },
        ]);
      }

      const savedWishlist = localStorage.getItem("velora_wishlist");
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      } else {
        setWishlist(["vel-01", "vel-04", "vel-09"]);
      }

      const savedRecent = localStorage.getItem("velora_recently_viewed");
      if (savedRecent) {
        setRecentlyViewed(JSON.parse(savedRecent));
      } else {
        setRecentlyViewed(["vel-01", "vel-02", "vel-03"]);
      }
    } catch (e) {
      console.warn("Could not read from localStorage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to localStorage on changes
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("velora_cart", JSON.stringify(cart));
    } catch (e) {
      console.warn("Could not write cart to localStorage", e);
    }
  }, [cart, isLoaded]);

  // Save wishlist to localStorage on changes
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("velora_wishlist", JSON.stringify(wishlist));
    } catch (e) {
      console.warn("Could not write wishlist to localStorage", e);
    }
  }, [wishlist, isLoaded]);

  // Save recently viewed to localStorage on changes
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("velora_recently_viewed", JSON.stringify(recentlyViewed));
    } catch (e) {
      console.warn("Could not write recently viewed to localStorage", e);
    }
  }, [recentlyViewed, isLoaded]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const addToCart = (product: Product, quantity = 1, finish?: string) => {
    setCart((prev) => {
      const selectedFinishName = finish || product.finishes[0]?.name || "Standard";
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedFinish === selectedFinishName
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [
        ...prev,
        {
          product,
          quantity,
          selectedFinish: selectedFinishName,
        },
      ];
    });
    showToast(`Added "${product.name}" to your shopping bag.`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast("Piece removed from shopping bag.");
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast("Shopping bag cleared.");
  };

  const toggleWishlist = (productId: string) => {
    const isSaved = wishlist.includes(productId);
    const prod = ALL_PRODUCTS.find((p) => p.id === productId);
    if (isSaved) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast(`Removed from private wishlist.`);
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast(`Saved "${prod?.name || "Piece"}" to your wishlist.`);
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const clearWishlist = () => {
    setWishlist([]);
    showToast("Private wishlist cleared.");
  };

  const moveWishlistToCart = (productId: string) => {
    const prod = ALL_PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      addToCart(prod, 1);
      setWishlist((prev) => prev.filter((id) => id !== productId));
    }
  };

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => {
      if (prev[0] === productId) return prev;
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  }, []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const cartTax = Math.round(cartSubtotal * TAX_RATE);
  const cartTotal = cartSubtotal + cartTax + (cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 250);

  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const filteredProducts = searchQuery.trim()
    ? ALL_PRODUCTS.filter((p: Product) => {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
          p.room.toLowerCase().includes(q) ||
          p.materials.some((m: string) => m.toLowerCase().includes(q))
        );
      })
    : [];

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        recentlyViewed,
        isCartOpen,
        isWishlistOpen,
        isSearchOpen,
        quickViewProduct,
        searchQuery,
        filteredProducts,
        toastMessage,
        cartCount,
        cartSubtotal,
        cartTax,
        cartTotal,
        freeShippingProgress,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        setIsCartOpen,
        setIsWishlistOpen,
        setIsSearchOpen,
        setQuickViewProduct,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        moveWishlistToCart,
        addRecentlyViewed,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
