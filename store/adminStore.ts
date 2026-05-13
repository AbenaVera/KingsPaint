'use client'

import { create } from 'zustand'
import { products as initialProducts, type Product } from '@/lib/mock/products'
import { orders as initialOrders, type Order } from '@/lib/mock/orders'

type AdminStore = {
  products: Product[]
  orders: Order[]
  initialized: boolean
  initialize: () => void
  setProducts: (products: Product[]) => void
  setOrders: (orders: Order[]) => void
  updateProduct: (id: string, updates: Partial<Product>) => void
  addProduct: (product: Product) => void
  deleteProduct: (id: string) => void
  updateOrderStatus: (id: string, status: Order['status']) => void
}

export const useAdminStore = create<AdminStore>((set, get) => ({
  products: [],
  orders: [],
  initialized: false,

  initialize: () => {
    if (!get().initialized) {
      set({
        products: initialProducts,
        orders: initialOrders,
        initialized: true,
      })
    }
  },

  setProducts: (products) => set({ products }),

  setOrders: (orders) => set({ orders }),

  updateProduct: (id, updates) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    })),

  addProduct: (product) =>
    set((state) => ({
      products: [product, ...state.products],
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  updateOrderStatus: (id, status) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o
      ),
    })),
}))
