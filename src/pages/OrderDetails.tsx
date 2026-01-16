import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  AlertCircle,
  X,
} from "lucide-react";
import { orderService } from "../services/orderService";

import {
  formatCurrency,
  formatDateTime,
  getOrderStatusColor,
  getPaymentStatusColor,
  getImageUrl,
} from "../utils/helpers";
import { ROUTES } from "../constants/constants";
import { toast } from "react-toastify";
import type { Order } from "../types";

const OrderDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    if (id) {
      fetchOrderDetails();
    }
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      const response = await orderService.getOrderById(id!);
      setOrder(response.data);
    } catch (error: any) {
      toast.error("Failed to load order details");
      navigate(ROUTES.ORDERS);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async () => {
    if (!cancelReason.trim()) {
      toast.error("Please provide a reason for cancellation");
      return;
    }

    try {
      setIsCancelling(true);
      await orderService.cancelOrder(id!, cancelReason);
      toast.success("Order cancelled successfully");
      setShowCancelModal(false);
      setCancelReason("");
      fetchOrderDetails();
    } catch (error: any) {
      toast.error(error.message || "Failed to cancel order");
    } finally {
      setIsCancelling(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return <CheckCircle size={24} />;
      case "CANCELLED":
        return <XCircle size={24} />;
      case "SHIPPED":
        return <Truck size={24} />;
      default:
        return <Clock size={24} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <button
          onClick={() => navigate(ROUTES.ORDERS)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Orders
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-1">
                    Order #{order.orderNumber}
                  </h1>
                  <p className="text-gray-500">
                    Placed on {formatDateTime(order.createdAt)}
                  </p>
                </div>
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold ${getOrderStatusColor(
                    order.status
                  )}`}
                >
                  {getStatusIcon(order.status)}
                  {order.status}
                </div>
              </div>

              {/* Progress Bar (Example logic) */}
              <div className="relative pt-8 pb-4 px-4">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2" />
                <div
                  className="absolute top-1/2 left-0 h-1 bg-green-500 -translate-y-1/2 transition-all duration-1000"
                  style={{
                    width:
                      order.status === "DELIVERED"
                        ? "100%"
                        : order.status === "SHIPPED"
                        ? "50%"
                        : "0%",
                  }}
                />
                <div className="relative flex justify-between">
                  {["PLACED", "SHIPPED", "DELIVERED"].map((step, idx) => {
                    const isCompleted =
                      ["PLACED", "SHIPPED", "DELIVERED"].indexOf(
                        order.status
                      ) >= idx;
                    return (
                      <div
                        key={step}
                        className="flex flex-col items-center gap-2"
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 ${
                            isCompleted
                              ? "bg-green-500 border-green-500"
                              : "bg-white border-gray-300"
                          }`}
                        />
                        <span
                          className={`text-xs font-semibold ${
                            isCompleted ? "text-green-600" : "text-gray-400"
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Items
              </h2>
              <div className="space-y-6">
                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={getImageUrl(item.product?.images?.[0]?.imageUrl)}
                      alt={item.product?.name}
                      className="w-20 h-20 rounded-xl object-cover bg-gray-50"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <Link
                          to={ROUTES.PRODUCT_DETAILS(item.productId)}
                          className="font-bold text-gray-900 hover:text-blue-600"
                        >
                          {item.product?.name}
                        </Link>
                        <p className="font-bold">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        {item.product?.brand}
                      </p>
                      <p className="text-sm text-gray-600">
                        Qty: {item.quantity} × {formatCurrency(item.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-96 space-y-6">
            {/* Shipping Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Shipping Details
              </h2>
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="text-gray-400 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">
                    Delivery Address
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {order.shippingAddress}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Package className="text-gray-400" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">Shipping Method</p>
                  <p className="text-gray-600 text-sm">
                    Standard Delivery (Free)
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Payment Info
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="text-gray-400" size={20} />
                <div>
                  <p className="font-semibold text-gray-900">Payment Method</p>
                  <p className="text-gray-600 text-sm">
                    {order.paymentMethod === "COD"
                      ? "Cash on Delivery"
                      : "Credit/Debit Card"}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm font-semibold text-gray-600">
                  Status
                </span>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded-full ${getPaymentStatusColor(
                    order.paymentStatus
                  )}`}
                >
                  {order.paymentStatus}
                </span>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Order Summary
              </h2>
              <div className="space-y-3 pb-4 border-b border-gray-100">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.totalAmount / 1.1)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>
                    {formatCurrency(
                      order.totalAmount - order.totalAmount / 1.1
                    )}
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold pt-4">
                <span>Total</span>
                <span className="text-blue-600">
                  {formatCurrency(order.totalAmount)}
                </span>
              </div>
            </div>

            {/* Cancel Order Button */}
            {order.status === "PLACED" && (
              <button
                onClick={() => setShowCancelModal(true)}
                className="w-full py-4 bg-white border-2 border-red-100 text-red-600 rounded-2xl font-bold hover:bg-red-50 transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <XCircle size={20} />
                Cancel Order
              </button>
            )}

            {/* Cancellation Reason Display */}
            {order.status === "CANCELLED" && order.cancellationReason && (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-red-600 font-bold mb-2">
                  <AlertCircle size={18} />
                  Cancellation Reason
                </div>
                <p className="text-sm text-red-700 italic">
                  "{order.cancellationReason}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cancellation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">Cancel Order</h3>
              <button
                onClick={() => setShowCancelModal(false)}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-6 flex gap-3">
                <AlertCircle className="text-amber-600 shrink-0" size={20} />
                <p className="text-sm text-amber-700">
                  Are you sure you want to cancel this order? This action cannot
                  be undone and your items will be returned to stock.
                </p>
              </div>

              <label className="block text-sm font-bold text-gray-700 mb-2">
                Reason for Cancellation
              </label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Please tell us why you're cancelling (e.g., Changed my mind, found a better price...)"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-500 rounded-2xl text-sm transition-all outline-none min-h-[120px] resize-none"
              />
            </div>
            <div className="p-6 bg-gray-50/50 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 px-6 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors"
              >
                Go Back
              </button>
              <button
                onClick={handleCancelOrder}
                disabled={isCancelling || !cancelReason.trim()}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
              >
                {isCancelling ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Confirm Cancel"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
