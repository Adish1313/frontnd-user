import { apiCallGet } from "../api/axios";
import { API_URLS } from "../constants/constants";
import type { ApiResponse, Product, ProductFilters, ProductsResponse } from "../types";


export const productService = {
  getProducts: async (
    filters?: ProductFilters
  ): Promise<ApiResponse<ProductsResponse>> => {
    return await apiCallGet(API_URLS.PRODUCTS, filters);
  },

  getProductById: async (id: string): Promise<ApiResponse<Product>> => {
    return await apiCallGet(API_URLS.PRODUCT_DETAILS(id));
  },

  searchProducts: async (
    search: string,
    filters?: ProductFilters
  ): Promise<ApiResponse<ProductsResponse>> => {
    return await apiCallGet(API_URLS.PRODUCTS, { ...filters, search });
  },
};
