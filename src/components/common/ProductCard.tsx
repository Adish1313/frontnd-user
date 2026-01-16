import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Eye } from "lucide-react";

import { formatCurrency, getImageUrl } from "../../utils/helpers";
import {
  useCartStore,
  useWishlistStore,
  useAuthStore,
  useUIStore,
} from "../../store";
import { cartService } from "../../services/cartService";
import { toast } from "react-toastify";
import { ROUTES } from "../../constants/constants";
import type { Product } from "../../types";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isAuthenticated } = useAuthStore();
  const { setCart } = useCartStore();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlistStore();
  const [isAddingToCart, setIsAddingToCart] = React.useState(false);

  const isInWishlist = wishlist.some((p) => p.id === product.id);
  const imageUrl =
    getImageUrl(product.images?.[0]?.imageUrl) || "/placeholder.svg";
  const inStock = (product.inventory?.quantity || 0) > 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      return;
    }

    setIsAddingToCart(true);
    try {
      const response = await cartService.addToCart({
        productId: product.id,
        quantity: 1,
      });
      setCart(response.data);
      useUIStore.getState().toggleCartDrawer();
      toast.success("Added to cart!");
    } catch (error: any) {
      toast.error(error.message || "Failed to add to cart");
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.error("Please login to add to wishlist");
      return;
    }

    if (isInWishlist) {
      removeFromWishlist(product.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist");
    }
  };

  return (
    <Link
      to={ROUTES.PRODUCT_DETAILS(product.id)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={handleWishlistToggle}
            className="p-3 bg-white rounded-full hover:bg-red-50 transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart
              size={20}
              className={
                isInWishlist ? "fill-red-500 text-red-500" : "text-gray-700"
              }
            />
          </button>
          <button
            className="p-3 bg-white rounded-full hover:bg-blue-50 transition-colors"
            aria-label="Quick view"
          >
            <Eye size={20} className="text-gray-700" />
          </button>
        </div>

        {/* Stock Badge */}
        {!inStock && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            Out of Stock
          </div>
        )}

        {/* Discount Badge */}
        {product.status === "ACTIVE" && inStock && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            New
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Brand */}
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          {product.brand}
        </p>

        {/* Name */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>

        {/* Category */}
        <p className="text-xs text-gray-500 mb-3">{product.category}</p>

        {/* Price & Cart */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {formatCurrency(product.price)}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!inStock || isAddingToCart}
            className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/20"
            aria-label="Add to cart"
          >
            {isAddingToCart ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <ShoppingCart size={20} />
            )}
          </button>
        </div>

        {/* Stock Info */}
        {inStock && (
          <p className="text-xs text-green-600 mt-2">
            {product.inventory!.quantity} items available
          </p>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
