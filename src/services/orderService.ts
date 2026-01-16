import { apiCallGet, apiCallPost } from "../api/axios";
import { API_URLS } from "../constants/constants";
import type {
  ApiResponse,
  Order,
  OrdersResponse,
  PlaceOrderDto,
} from "../types";

export const orderService = {
  placeOrder: async (data: PlaceOrderDto): Promise<ApiResponse<Order>> => {
    return await apiCallPost(API_URLS.ORDERS, data);
  },

  getOrders: async (
    page?: number,
    limit?: number
  ): Promise<ApiResponse<OrdersResponse>> => {
    return await apiCallGet(API_URLS.ORDERS, { page, limit });
  },

  getOrderById: async (id: string): Promise<ApiResponse<Order>> => {
    return await apiCallGet(API_URLS.ORDER_DETAILS(id));
  },
  cancelOrder: async (
    id: string,
    reason?: string
  ): Promise<ApiResponse<Order>> => {
    return await apiCallPost(API_URLS.CANCEL_ORDER(id), { reason });
  },
};
