"use client"

import { useWishlist, WishlistItem as WishlistItemType } from "@lib/context/wishlist-context"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

type WishlistItemProps = {
  item: WishlistItemType
}

export default function WishlistItem({ item }: WishlistItemProps) {
  const { removeItem } = useWishlist()

  return (
    <div
      className="flex items-center gap-x-4 py-4 border-b border-gray-200 last:border-0"
      data-testid="wishlist-item"
    >
      <LocalizedClientLink
        href={`/products/${item.productHandle}`}
        className="flex-shrink-0 w-16 h-16 relative rounded overflow-hidden bg-gray-50"
      >
        {item.thumbnail ? (
          <Image
            src={item.thumbnail}
            alt={item.productTitle}
            fill
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </LocalizedClientLink>

      <div className="flex-1 min-w-0">
        <LocalizedClientLink href={`/products/${item.productHandle}`}>
          <p className="text-sm font-medium text-gray-900 truncate hover:underline">
            {item.productTitle}
          </p>
        </LocalizedClientLink>
        <p className="text-xs text-gray-400 mt-1">
          Added {new Date(item.addedAt).toLocaleDateString()}
        </p>
      </div>

      <div className="flex items-center gap-x-3 flex-shrink-0">
        <LocalizedClientLink
          href={`/products/${item.productHandle}`}
          className="text-xs text-ui-fg-base border border-gray-200 px-3 py-1.5 rounded hover:bg-gray-50 transition-colors"
        >
          View
        </LocalizedClientLink>
        <button
          onClick={() => removeItem(item.productId)}
          aria-label="Remove from wishlist"
          className="text-gray-400 hover:text-red-500 transition-colors"
          data-testid="remove-wishlist-item"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
          </svg>
        </button>
      </div>
    </div>
  )
}
