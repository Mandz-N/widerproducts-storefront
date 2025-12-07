import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Cart } from "../types/cart";
import { addToCart, getCart, updateCart, checkoutCart } from "../api/client";

type CartContextValue = {
  cart: Cart | null;
  isLoading: boolean;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  updateItem: (productId: string, quantity: number) => Promise<void>;
  checkout: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const data = await getCart();
        setCart(data);
      } catch (err) {
        console.error("Failed to load cart", err);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const addItem = async (productId: string, quantity = 1) => {
    try {
      const updated = await addToCart(productId, quantity);
      setCart(updated);
    } catch (err) {
      console.error("Failed to add item to cart", err);
    }
  };

  const updateItem = async (productId: string, quantity: number) => {
    try {
      const updated = await updateCart(productId, quantity);
      setCart(updated);
    } catch (err) {
      console.error("Failed to update cart item", err);
    }
  };

  const checkout = async () => {
    try {
      const updated = await checkoutCart();
      setCart(updated);
    } catch (err) {
      console.error("Failed to checkout", err);
    }
  };

  return (
    <CartContext.Provider
      value={{ cart, isLoading, addItem, updateItem, checkout }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
