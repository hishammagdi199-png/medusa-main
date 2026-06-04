"use client"

import { HttpTypes } from "@medusajs/types"
import React, { createContext, useContext, useEffect, useState } from "react"

export type WishlistItem = {
  productId: string
  productHandle: string
  productTitle: string
  thumbnail: string | null
  addedAt: string
}

type WishlistContextType = {
  items: WishlistItem[]
  addItem: (product: HttpTypes.StoreProduct) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
  count: number
}

const WishlistContext = createContext<WishlistContextType | null>(null)

const WISHLIST_KEY = "medusa_wishlist"

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(WISHLIST_KEY)
      if (stored) {
        setItems(JSON.parse(stored))
      }
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  // Persist to localStorage whenever items change (after hydration)
  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(items))
    } catch {
      // ignore
    }
  }, [items, hydrated])

  const addItem = (product: HttpTypes.StoreProduct) => {
    setItems((prev) => {
      if (prev.some((i) => i.productId === product.id)) return prev
      return [
        ...prev,
        {
          productId: product.id!,
          productHandle: product.handle!,
          productTitle: product.title!,
          thumbnail: product.thumbnail ?? null,
          addedAt: new Date().toISOString(),
        },
      ]
    })
  }

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId))
  }

  const isInWishlist = (productId: string) =>
    items.some((i) => i.productId === productId)

  const clearWishlist = () => setItems([])

  return (
    <WishlistContext.Provider
      value={{ items, addItem, removeItem, isInWishlist, clearWishlist, count: items.length }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider")
  return ctx
}
