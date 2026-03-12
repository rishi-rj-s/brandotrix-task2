export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const CART_STORAGE_KEY = "greenergy-cart";
const CART_UPDATE_EVENT = "cart-updated";
export const MAX_QUANTITY_PER_ITEM = 10;

class CartService {
  private cart: CartItem[] = [];

  constructor() {
    this.loadFromStorage();
  }

  /** Load cart data from localStorage */
  private loadFromStorage(): void {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        this.cart = JSON.parse(stored);
      }
    } catch {
      this.cart = [];
    }
  }

  /** Persist cart data to localStorage and emit update event */
  private saveToStorage(): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cart));
      window.dispatchEvent(new CustomEvent(CART_UPDATE_EVENT));
    } catch {
      // Storage full or unavailable — silently fail
    }
  }

  /** Get all cart items */
  getCart(): CartItem[] {
    return [...this.cart];
  }

  /** Get total number of items in the cart */
  getCartCount(): number {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  /** Get total price of all items */
  getCartTotal(): number {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  /** Add a product to the cart (or increment if already present) */
  addToCart(item: Omit<CartItem, "quantity">): void {
    const existing = this.cart.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + 1, MAX_QUANTITY_PER_ITEM);
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
    this.saveToStorage();
  }

  /** Remove an item from the cart entirely */
  removeFromCart(id: string): void {
    this.cart = this.cart.filter((item) => item.id !== id);
    this.saveToStorage();
  }

  /** Update the quantity of a specific item */
  updateQuantity(id: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(id);
      return;
    }
    const item = this.cart.find((i) => i.id === id);
    if (item) {
      item.quantity = Math.min(quantity, MAX_QUANTITY_PER_ITEM);
      this.saveToStorage();
    }
  }

  /** Clear the entire cart */
  clearCart(): void {
    this.cart = [];
    this.saveToStorage();
  }

  /** Subscribe to cart update events — returns an unsubscribe function */
  onCartUpdate(callback: () => void): () => void {
    if (typeof window === "undefined") return () => {};
    const handler = () => callback();
    window.addEventListener(CART_UPDATE_EVENT, handler);
    return () => window.removeEventListener(CART_UPDATE_EVENT, handler);
  }
}

// Singleton instance
let cartServiceInstance: CartService | null = null;

export function getCartService(): CartService {
  if (!cartServiceInstance) {
    cartServiceInstance = new CartService();
  }
  return cartServiceInstance;
}
