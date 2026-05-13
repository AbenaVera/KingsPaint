'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  productId: string
  productName: string
  colorName: string
  colorHex: string
  volume: number
  price: number
  quantity: number
  image: string
}

type CartStore = {
  items: CartItem[]
  isOpen: boolean
  promoCode: string | null
  discount: number
  addItem: (item: CartItem) => void
  removeItem: (productId: string, volume: number, colorName: string) => void
  updateQuantity: (productId: string, volume: number, colorName: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  applyPromo: (code: string) => boolean
  removePromo: () => void
  getSubtotal: () => number
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      promoCode: null,
      discount: 0,

      addItem: (item) =>
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) =>
              i.productId === item.productId &&
              i.volume === item.volume &&
              i.colorName === item.colorName
          )

          if (existingIndex > -1) {
            const newItems = [...state.items]
            newItems[existingIndex].quantity += item.quantity
            return { items: newItems }
          }

          return { items: [...state.items, item] }
        }),

      removeItem: (productId, volume, colorName) =>
        set((state) => ({
          items: state.items.filter(
            (i) =>
              !(i.productId === productId && i.volume === volume && i.colorName === colorName)
          ),
        })),

      updateQuantity: (productId, volume, colorName, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (i) =>
                  !(i.productId === productId && i.volume === volume && i.colorName === colorName)
              ),
            }
          }

          return {
            items: state.items.map((i) =>
              i.productId === productId && i.volume === volume && i.colorName === colorName
                ? { ...i, quantity }
                : i
            ),
          }
        }),

      clearCart: () => set({ items: [], promoCode: null, discount: 0 }),

      openCart: () => set({ isOpen: true }),

      closeCart: () => set({ isOpen: false }),

      applyPromo: (code) => {
        const validCodes: Record<string, number> = {
          KINGS10: 10,
          WELCOME15: 15,
          VIP20: 20,
        }

        const upperCode = code.toUpperCase()
        if (validCodes[upperCode]) {
          set({ promoCode: upperCode, discount: validCodes[upperCode] })
          return true
        }
        return false
      },

      removePromo: () => set({ promoCode: null, discount: 0 }),

      getSubtotal: () => {
        const { items } = get()
        return items.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      getTotal: () => {
        const { discount } = get()
        const subtotal = get().getSubtotal()
        const shipping = subtotal > 200 ? 0 : 15
        const discountAmount = (subtotal * discount) / 100
        return subtotal - discountAmount + shipping
      },

      getItemCount: () => {
        const { items } = get()
        return items.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'kings-paint-cart',
      partialize: (state) => ({
        items: state.items,
        promoCode: state.promoCode,
        discount: state.discount,
      }),
    }
  )
)
