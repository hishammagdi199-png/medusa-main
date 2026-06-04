import { Metadata } from "next"
import WishlistTemplate from "@modules/wishlist/templates"

export const metadata: Metadata = {
  title: "Wishlist",
  description: "View products you have saved to your wishlist.",
}

export default function WishlistPage() {
  return <WishlistTemplate />
}
