import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  CartItem,
  Product,
  ProductVariant,
  CartItemCustomization,
} from "@/types";

interface CartStore {
  items: CartItem[];
  isOpen: boolean;

  // Actions
  addItem: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number,
    customizations?: CartItemCustomization[],
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  // Computed
  getItemsCount: () => number;
  getSubtotal: () => number;
  getCustomizationsTotal: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, variant, quantity = 1, customizations = []) => {
        const items = get().items;
        const itemId = `${product.id}-${variant?.id || "default"}-${JSON.stringify(customizations)}`;

        const existingItem = items.find((item) => item.id === itemId);

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === itemId
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                id: itemId,
                product,
                variant,
                quantity,
                customizations,
              },
            ],
          });
        }

        set({ isOpen: true });
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter((item) => item.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        set({
          items: get().items.map((item) =>
            item.id === itemId ? { ...item, quantity } : item,
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),

      getItemsCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.variant?.price || item.product.price;
          return total + price * item.quantity;
        }, 0);
      },

      getCustomizationsTotal: () => {
        return get().items.reduce((total, item) => {
          const customizationsPrice =
            item.customizations?.reduce((acc, c) => acc + c.price, 0) || 0;
          return total + customizationsPrice * item.quantity;
        }, 0);
      },

      getTotal: () => {
        return get().getSubtotal() + get().getCustomizationsTotal();
      },
    }),
    {
      name: "jnfutshirt-cart",
    },
  ),
);
