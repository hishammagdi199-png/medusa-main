"use client"

import { useWishlist } from "@lib/context/wishlist-context"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import WishlistItem from "@modules/wishlist/components/wishlist-item"

export default function WishlistTemplate() {
  const { items, clearWishlist } = useWishlist()

  return (
    <div className="w-full" data-testid="wishlist-page-wrapper">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl-semi">Wishlist</h1>
          <p className="text-base-regular text-ui-fg-subtle mt-1">
            {items.length} {items.length === 1 ? "item" : "items"} saved
          </p>
        </div>
        {items.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-sm text-gray-400 hover:text-red-500 transition-colors underline"
          >
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-y-4 text-center">
          <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-8 h-8 text-gray-300"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <div>
            <p className="text-base-semi text-ui-fg-base">Your wishlist is empty</p>
            <p className="text-sm text-ui-fg-subtle mt-1">
              Save items you love by clicking the heart icon on any product.
            </p>
          </div>
          <LocalizedClientLink
            href="/store"
            className="mt-2 text-sm border border-gray-200 px-6 py-2 rounded hover:bg-gray-50 transition-colors"
          >
            Browse products
          </LocalizedClientLink>
        </div>
      ) : (
        <div>
          {items.map((item) => (
            <WishlistItem key={item.productId} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}
