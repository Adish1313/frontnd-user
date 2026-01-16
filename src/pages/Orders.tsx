import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Package,
  ChevronRight,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  ArrowLeft,
} from "lucide-react";
import { orderService } from "../services/orderService";

import {
  formatCurrency,
  formatDate,
  getOrderStatusColor,
  getPaymentStatusColor,
  getImageUrl,
} from "../utils/helpers";
import { ROUTES } from "../constants/constants";
import { toast } from "react-toastify";
import { useAuthStore } from "../store";
import type { Order } from "../types";

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return;
    }
    fetchOrders();
  }, [isAuthenticated, page]);

  const fetchOrders = async () => {
    try {
      const response = await orderService.getOrders(page);
      setOrders(response.data.orders);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error: any) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "DELIVERED":
        return <CheckCircle size={18} />;
      case "CANCELLED":
        return <XCircle size={18} />;
      case "SHIPPED":
        return <Truck size={18} />;
      default:
        return <Clock size={18} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <button
              onClick={() => navigate(ROUTES.PRODUCTS)}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-semibold transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Shopping
            </button>
          </div>
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package size={64} className="text-gray-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            No Orders Yet
          </h2>
          <p className="text-gray-500 mb-8">
            Start shopping to see your orders here!
          </p>
          <Link
            to={ROUTES.PRODUCTS}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
          >
            Start Shopping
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
            onClick={() => navigate(ROUTES.HOME)}
            className="p-2 hover:bg-white rounded-full transition-colors text-gray-600 hover:text-blue-600 shadow-sm"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={ROUTES.ORDER_DETAILS(order.id)}
              className="block bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* Order Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-lg text-gray-900">
                      #{order.orderNumber}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${getOrderStatusColor(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${getPaymentStatusColor(
                        order.paymentStatus
                      )}`}
                    >
                      {order.paymentStatus === "PAID" ? (
                        <CheckCircle size={14} />
                      ) : (
                        <Clock size={14} />
                      )}
                      {order.paymentStatus}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Placed on {formatDate(order.createdAt)}
                  </p>
                </div>

                {/* Items Preview */}
                <div className="flex -space-x-3">
                  {order.items.slice(0, 4).map((item, idx) => (
                    <img
                      key={idx}
                      src={getImageUrl(item.product?.images?.[0]?.imageUrl)}
                      alt=""
                      className="w-12 h-12 rounded-full border-2 border-white object-cover bg-gray-100"
                    />
                  ))}
                  {order.items.length > 4 && (
                    <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>

                {/* Total & Action */}
                <div className="flex items-center justify-between md:justify-end gap-6 min-w-[200px]">
                  <div>
                    <p className="text-sm text-gray-500">Total Amount</p>
                    <p className="text-xl font-bold text-gray-900">
                      {formatCurrency(order.totalAmount)}
                    </p>
                  </div>
                  <ChevronRight className="text-gray-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl font-semibold disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2 font-semibold text-gray-600">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl font-semibold disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
