import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  ArrowRight,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import { useWishlistStore, useCartStore, useAuthStore } from "../store";
import { formatCurrency, getImageUrl } from "../utils/helpers";
import { ROUTES } from "../constants/constants";
import { toast } from "react-toastify";
import { cartService } from "../services/cartService";

const Wishlist: React.FC = () => {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist } = useWishlistStore();
  const { setCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  const handleAddToCart = async (product: any) => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      return;
    }

    try {
      const response = await cartService.addToCart({
        productId: product.id,
        quantity: 1,
      });
      setCart(response.data);
      removeFromWishlist(product.id); // Remove from wishlist after adding to cart
      toast.success("Added to cart and removed from wishlist!");
    } catch (error: any) {
      toast.error(error.message || "Failed to add to cart");
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={64} className="text-gray-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Your Wishlist is Empty
          </h2>
          <p className="text-gray-500 mb-8">
            Save items you love to buy later!
          </p>
          <Link
            to={ROUTES.PRODUCTS}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            Start Shopping
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-full transition-colors text-gray-600 hover:text-blue-600 shadow-sm"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="relative aspect-square">
                <img
                  src={getImageUrl(product.images?.[0]?.imageUrl)}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="p-4">
                <p className="text-xs font-semibold text-blue-600 mb-1">
                  {product.brand}
                </p>
                <Link
                  to={ROUTES.PRODUCT_DETAILS(product.id)}
                  className="block font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-1"
                >
                  {product.name}
                </Link>
                <p className="text-lg font-bold text-gray-900 mb-4">
                  {formatCurrency(product.price)}
                </p>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
