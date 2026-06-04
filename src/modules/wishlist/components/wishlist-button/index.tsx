"use client"

import { useWishlist } from "@lib/context/wishlist-context"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"

type WishlistButtonProps = {
  product: HttpTypes.StoreProduct
  className?: string
  size?: "sm" | "md"
}

export default function WishlistButton({
  product,
  className,
  size = "md",
}: WishlistButtonProps) {
  const { addItem, removeItem, isInWishlist } = useWishlist()
  const inWishlist = isInWishlist(product.id!)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeItem(product.id!)
    } else {
      addItem(product)
    }
  }

  return (
    <button
      onClick={handleClick}
      aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      data-testid="wishlist-button"
      className={clx(
        "flex items-center justify-center rounded-full transition-all duration-200",
        "hover:scale-110 active:scale-95",
        size === "sm" ? "w-7 h-7" : "w-9 h-9",
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className={clx(
          "transition-all duration-200",
          size === "sm" ? "w-4 h-4" : "w-5 h-5",
          inWishlist
            ? "fill-red-500 stroke-red-500"
            : "fill-none stroke-gray-400 hover:stroke-red-400"
        )}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}
