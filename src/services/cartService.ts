import {
  apiCallGet,
  apiCallPost,
  apiCallPatch,
  apiCallDelete,
} from "../api/axios";
import { API_URLS } from "../constants/constants";
import type {
  AddToCartDto,
  ApiResponse,
  Cart,
  UpdateCartItemDto,
} from "../types";

// Helper to unwrap backend response
const transformCartResponse = (
  response: ApiResponse<any>
): ApiResponse<Cart> => {
  if (response.data && response.data.cart) {
    response.data = {
      ...response.data.cart,
      totalItems: response.data.totalItems,
      totalPrice: response.data.totalAmount,
    };
  }
  return response;
};

export const cartService = {
  getCart: async (): Promise<ApiResponse<Cart>> => {
    const response = await apiCallGet(API_URLS.CART);
    return transformCartResponse(response);
  },

  addToCart: async (data: AddToCartDto): Promise<ApiResponse<Cart>> => {
    const response = await apiCallPost(API_URLS.CART_ITEMS, data);
    return transformCartResponse(response);
  },

  updateCartItem: async (
    itemId: string,
    data: UpdateCartItemDto
  ): Promise<ApiResponse<Cart>> => {
    const response = await apiCallPatch(API_URLS.CART_ITEM(itemId), data);
    return transformCartResponse(response);
  },

  removeCartItem: async (itemId: string): Promise<ApiResponse<Cart>> => {
    const response = await apiCallDelete(API_URLS.CART_ITEM(itemId));
    return transformCartResponse(response);
  },

  clearCart: async (): Promise<ApiResponse<null>> => {
    return await apiCallDelete(API_URLS.CART);
  },
};
