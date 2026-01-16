import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCartStore, useUIStore } from "../../store";
import { cartService } from "../../services/cartService";
import { formatCurrency, getImageUrl } from "../../utils/helpers";
import { ROUTES } from "../../constants/constants";
import { toast } from "react-toastify";

const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const { isCartDrawerOpen, closeCartDrawer } = useUIStore();
  const { cart, setCart, itemCount, totalPrice } = useCartStore();
  const [updatingItems, setUpdatingItems] = React.useState<Set<string>>(
    new Set()
  );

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
      toast.success("Item removed");
    } catch (error: any) {
      toast.error("Failed to remove item");
    }
  };

  const handleCheckout = () => {
    closeCartDrawer();
    navigate(ROUTES.CHECKOUT);
  };

  if (!isCartDrawerOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={closeCartDrawer}
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-blue-600" size={24} />
            <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
            <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-1 rounded-full">
              {itemCount} items
            </span>
          </div>
          <button
            onClick={closeCartDrawer}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!cart || !cart.items || cart.items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={40} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Your cart is empty
              </h3>
              <p className="text-gray-500 mb-6">
                Looks like you haven't added anything yet.
              </p>
              <button
                onClick={() => {
                  closeCartDrawer();
                  navigate(ROUTES.PRODUCTS);
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.items.map((item) => {
              if (!item.product) return null;
              return (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={getImageUrl(item.product.images?.[0]?.imageUrl)}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover bg-gray-50"
                  />
                  <div className="flex-1">
                    <Link
                      to={ROUTES.PRODUCT_DETAILS(item.product.id)}
                      onClick={closeCartDrawer}
                      className="font-semibold text-gray-900 hover:text-blue-600 line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-gray-500 mb-2">
                      {item.product?.brand}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={
                            updatingItems.has(item.id) || item.quantity <= 1
                          }
                          className="p-1 hover:bg-gray-50 disabled:opacity-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3 text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.quantity + 1)
                          }
                          disabled={updatingItems.has(item.id)}
                          className="p-1 hover:bg-gray-50 disabled:opacity-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <p className="font-bold text-gray-900">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg h-fit transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart && cart.items && cart.items.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-xl font-bold text-gray-900">
                {formatCurrency(totalPrice)}
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-4 text-center">
              Shipping and taxes calculated at checkout
            </p>
            <div className="space-y-3">
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
              >
                Checkout
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => {
                  closeCartDrawer();
                  navigate(ROUTES.CART);
                }}
                className="w-full px-6 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors"
              >
                View Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
