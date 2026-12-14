"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/data/products";
import {
  PurchaseMode,
  getDefaultPurchaseMode,
  getEffectiveTierQty,
  calculateModePricing,
  normalizeQuantity,
} from "@/lib/pricing";

export type { PurchaseMode };

export interface CartItem {
  product: Product;
  quantity: number;
  purchaseMode?: PurchaseMode;
  unitPrice: number; // Precio por kg, por pieza o por unidad según purchaseMode
  originalPrice: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, mode?: PurchaseMode) => void;
  removeFromCart: (productId: string, mode?: PurchaseMode) => void;
  updateQuantity: (productId: string, quantity: number, mode?: PurchaseMode) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  savingsTotal: number;
  shippingCost: number;
  freeShippingThreshold: number;
  minOrderAmount: number;
  shippingType: 'retiro_tienda' | 'despacho';
  isStorePickup: boolean;
  setShippingType: (type: 'retiro_tienda' | 'despacho') => void;
  total: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  // Cupones
  couponCode: string;
  discountRate: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [couponCode, setCouponCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [shippingType, setShippingTypeState] = useState<'retiro_tienda' | 'despacho'>('despacho');

  // Cargar de localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("valle_lindo_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("valle_lindo_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedShipping = localStorage.getItem("valle_shipping_type");
      if (savedShipping === 'retiro_tienda') {
        setShippingTypeState('retiro_tienda');
      } else if (savedShipping === 'despacho' || savedShipping === 'mas_8km' || savedShipping === 'radio_8km') {
        setShippingTypeState('despacho');
      }
    } catch (e) {
      console.error("Error loading cart from storage", e);
    }
  }, []);

  const setShippingType = (type: 'retiro_tienda' | 'despacho') => {
    setShippingTypeState(type);
    try {
      localStorage.setItem("valle_shipping_type", type);
    } catch (e) {
      console.error("Error saving shipping type", e);
    }
  };

  // Guardar en localStorage
  useEffect(() => {
    try {
      localStorage.setItem("valle_lindo_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Error saving cart", e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("valle_lindo_wishlist", JSON.stringify(wishlist));
    } catch (e) {
      console.error("Error saving wishlist", e);
    }
  }, [wishlist]);

  const resolveItemMode = (item: CartItem): PurchaseMode =>
    item.purchaseMode || getDefaultPurchaseMode(item.product);

  // Recalcula unitPrice y originalPrice de todos los ítems de un producto según kilos/unidades totales en carro
  const recalculateProductItems = (items: CartItem[], productId: string): CartItem[] => {
    const totalEffectiveQty = items
      .filter((i) => i.product.id === productId)
      .reduce((sum, i) => sum + getEffectiveTierQty(i.product, i.quantity, resolveItemMode(i)), 0);

    return items.map((item) => {
      if (item.product.id !== productId) return item;
      const mode = resolveItemMode(item);
      const { unitPrice, originalPrice } = calculateModePricing(
        item.product,
        totalEffectiveQty,
        mode
      );
      return { ...item, purchaseMode: mode, unitPrice, originalPrice };
    });
  };

  const addToCart = (product: Product, quantity?: number, mode?: PurchaseMode) => {
    const targetMode = mode || getDefaultPurchaseMode(product);
    const initialQty = quantity !== undefined ? quantity : targetMode === "kg" ? 1 : 1;
    const cleanQty = normalizeQuantity(initialQty, targetMode);

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && resolveItemMode(item) === targetMode
      );

      let nextCart: CartItem[];
      if (existing) {
        const newQty = normalizeQuantity(existing.quantity + cleanQty, targetMode);
        nextCart = prev.map((item) =>
          item.product.id === product.id && resolveItemMode(item) === targetMode
            ? { ...item, quantity: newQty, purchaseMode: targetMode }
            : item
        );
      } else {
        const { unitPrice, originalPrice } = calculateModePricing(product, cleanQty, targetMode);
        nextCart = [
          ...prev,
          {
            product,
            quantity: cleanQty,
            purchaseMode: targetMode,
            unitPrice,
            originalPrice,
          },
        ];
      }
      return recalculateProductItems(nextCart, product.id);
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number, mode?: PurchaseMode) => {
    if (quantity <= 0) {
      removeFromCart(productId, mode);
      return;
    }

    setCart((prev) => {
      const nextCart = prev.map((item) => {
        const itemMode = resolveItemMode(item);
        const matchesMode = mode ? itemMode === mode : true;
        if (item.product.id === productId && matchesMode) {
          const cleanQty = normalizeQuantity(quantity, itemMode);
          return { ...item, quantity: cleanQty, purchaseMode: itemMode };
        }
        return item;
      });
      return recalculateProductItems(nextCart, productId);
    });
  };

  const removeFromCart = (productId: string, mode?: PurchaseMode) => {
    setCart((prev) => {
      const filtered = prev.filter((item) => {
        if (item.product.id !== productId) return true;
        if (!mode) return false;
        return resolveItemMode(item) !== mode;
      });
      return recalculateProductItems(filtered, productId);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === "BIENVENIDO10") {
      setCouponCode(clean);
      setDiscountRate(0.10);
      return { success: true, message: "¡Cupón del 10% aplicado con éxito!" };
    }
    if (clean === "MAYORISTAPRO") {
      setCouponCode(clean);
      setDiscountRate(0.15);
      return { success: true, message: "¡Cupón Mayorista 15% aplicado!" };
    }
    if (clean === "PIZZA5") {
      setCouponCode(clean);
      setDiscountRate(0.05);
      return { success: true, message: "¡Cupón 5% aplicado!" };
    }
    return { success: false, message: "Cupón no válido o vencido." };
  };

  const removeCoupon = () => {
    setCouponCode("");
    setDiscountRate(0);
  };

  const cartCount = cart.reduce((sum, item) => {
    const mode = resolveItemMode(item);
    return sum + (mode === "kg" ? 1 : Math.round(item.quantity));
  }, 0);

  const rawSubtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const discountAmount = rawSubtotal * discountRate;
  const subtotal = Math.max(0, rawSubtotal - discountAmount);

  const rawOriginalTotal = cart.reduce(
    (sum, item) => sum + item.originalPrice * item.quantity,
    0
  );
  const savingsTotal = Math.max(0, rawOriginalTotal - subtotal);

  const freeShippingThreshold = 299990;
  const minOrderAmount = 30000;
  const isStorePickup = shippingType === 'retiro_tienda';

  let shippingCost = 0;
  if (subtotal === 0 || isStorePickup) {
    shippingCost = 0;
  } else if (subtotal > freeShippingThreshold) {
    shippingCost = 0;
  } else {
    shippingCost = 3990;
  }

  const total = subtotal + shippingCost;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        savingsTotal,
        shippingCost,
        freeShippingThreshold,
        minOrderAmount,
        shippingType,
        isStorePickup,
        setShippingType,
        total,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        couponCode,
        discountRate,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
