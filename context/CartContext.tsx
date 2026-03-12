"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { getCartService, type CartItem } from "@/lib/cart-service";

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  const refreshCart = useCallback(() => {
    const service = getCartService();
    setCart(service.getCart());
    setCartCount(service.getCartCount());
    setCartTotal(service.getCartTotal());
  }, []);

  useEffect(() => {
    refreshCart();
    const service = getCartService();
    const unsubscribe = service.onCartUpdate(refreshCart);
    return unsubscribe;
  }, [refreshCart]);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      getCartService().addToCart(item);
      refreshCart();
    },
    [refreshCart]
  );

  const removeFromCart = useCallback(
    (id: string) => {
      getCartService().removeFromCart(id);
      refreshCart();
    },
    [refreshCart]
  );

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      getCartService().updateQuantity(id, quantity);
      refreshCart();
    },
    [refreshCart]
  );

  const clearCart = useCallback(() => {
    getCartService().clearCart();
    refreshCart();
  }, [refreshCart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
