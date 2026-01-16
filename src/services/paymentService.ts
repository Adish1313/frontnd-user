import { apiCallPost } from "../api/axios";
import { API_URLS } from "../constants/constants";
import type { ApiResponse } from "../types";

export const paymentService = {
  createPaymentIntent: async (
    amount: number
  ): Promise<ApiResponse<{ clientSecret: string }>> => {
    return await apiCallPost(API_URLS.CREATE_PAYMENT_INTENT, { amount });
  },
};
