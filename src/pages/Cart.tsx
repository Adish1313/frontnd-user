import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { cartService } from "../services/cartService";
import { useCartStore, useAuthStore } from "../store";
import { formatCurrency, getImageUrl } from "../utils/helpers";
import { ROUTES } from "../constants/constants";
import { toast } from "react-toastify";

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { cart, setCart, itemCount, totalPrice } = useCartStore();
  const [loading, setLoading] = useState(true);
  const [updatingItems, setUpdatingItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return;
    }
    fetchCart();
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      const response = await cartService.getCart();
      setCart(response.data);
    } catch (error: any) {
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    // Check if we have the item in cart to check stock
    const item = cart?.items?.find((i) => i.id === itemId);
    if (item?.product?.inventory) {
      if (newQuantity > item.product.inventory.quantity) {
        toast.error(
          `Only ${item.product.inventory.quantity} items available in stock`
        );
        return;
      }
    }

    setUpdatingItems((prev) => new Set(prev).add(itemId));
    try {
      const response = await cartService.updateCartItem(itemId, {
        quantity: newQuantity,
      });
      setCart(response.data);
    } catch (error: any) {
      // Handle the specific error from backend if it comes through
      if (
        error.message === "Insufficient stock available" ||
        error.status === 400
      ) {
        toast.error("Insufficient stock available. Updating cart...");
        // Refetch cart to get latest inventory data
        const res = await cartService.getCart();
        setCart(res.data);
      } else {
        toast.error("Failed to update quantity");
      }
    } finally {
      setUpdatingItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }
  };

  const handleRemoveItem = async (itemId: string) => {
    try {
      const response = await cartService.removeCartItem(itemId);
      setCart(response.data);
      toast.success("Item removed from cart");
    } catch (error: any) {
      toast.error("Failed to remove item");
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm("Are you sure you want to clear your cart?")) return;

    try {
      await cartService.clearCart();
      setCart({ id: "", userId: "", items: [], createdAt: "", updatedAt: "" });
      toast.success("Cart cleared");
    } catch (error: any) {
      toast.error("Failed to clear cart");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={64} className="text-gray-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mb-8">
            Add some products to get started!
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
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white rounded-full transition-colors text-gray-600 hover:text-blue-600 shadow-sm"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Shopping Cart
              </h1>
              <p className="text-gray-500">{itemCount} items in your cart</p>
            </div>
          </div>
          <button
            onClick={handleClearCart}
            className="text-red-600 hover:text-red-700 font-semibold"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => {
              const product = item.product;
              if (!product) return null;

              const imageUrl = getImageUrl(product.images?.[0]?.imageUrl);
              const isUpdating = updatingItems.has(item.id);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex gap-6">
                    {/* Image */}
                    <Link
                      to={ROUTES.PRODUCT_DETAILS(product.id)}
                      className="flex-shrink-0"
                    >
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1">
                      <Link
                        to={ROUTES.PRODUCT_DETAILS(product.id)}
                        className="font-bold text-gray-900 hover:text-blue-600 mb-1 block"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm text-gray-500 mb-3">
                        {product.brand}
                      </p>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center border-2 border-gray-200 rounded-xl">
                          <button
                            onClick={() =>
                              handleUpdateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={isUpdating || item.quantity <= 1}
                            className="p-2 hover:bg-gray-50 disabled:opacity-50"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleUpdateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={isUpdating}
                            className="p-2 hover:bg-gray-50 disabled:opacity-50"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-xl font-bold text-gray-900">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatCurrency(item.price)} each
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-semibold">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span className="font-semibold">
                    {formatCurrency(totalPrice * 0.1)}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-blue-600">
                      {formatCurrency(totalPrice * 1.1)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to={ROUTES.CHECKOUT}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
              >
                Proceed to Checkout
                <ArrowRight size={20} />
              </Link>

              <Link
                to={ROUTES.PRODUCTS}
                className="block text-center text-blue-600 hover:text-blue-700 font-semibold mt-4"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
