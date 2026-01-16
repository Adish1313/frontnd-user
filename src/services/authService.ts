import { apiCallPost, apiCallGet } from "../api/axios";
import { API_URLS } from "../constants/constants";
import type {
  ApiResponse,
  AuthResponse,
  ChangePasswordDto,
  LoginDto,
  RegisterDto,
  User,
} from "../types";

export const authService = {
  register: async (data: RegisterDto): Promise<ApiResponse<AuthResponse>> => {
    return await apiCallPost(API_URLS.REGISTER, data);
  },

  login: async (data: LoginDto): Promise<ApiResponse<AuthResponse>> => {
    return await apiCallPost(API_URLS.LOGIN, data);
  },

  logout: async (): Promise<ApiResponse<null>> => {
    return await apiCallPost(API_URLS.LOGOUT);
  },

  changePassword: async (
    data: ChangePasswordDto
  ): Promise<ApiResponse<null>> => {
    return await apiCallPost(API_URLS.CHANGE_PASSWORD, data);
  },

  getProfile: async (): Promise<ApiResponse<User>> => {
    return await apiCallGet(API_URLS.USER_PROFILE);
  },
  updateProfile: async (data: {
    name?: string;
    phone?: string;
    address?: string;
  }): Promise<ApiResponse<User>> => {
    return await apiCallPost(API_URLS.UPDATE_PROFILE, data);
  },

  verifyOtp: async (data: {
    email: string;
    otp: string;
    type: string;
  }): Promise<ApiResponse<AuthResponse>> => {
    return await apiCallPost(API_URLS.VERIFY_OTP, data);
  },

  sendOtp: async (data: {
    email: string;
    type: string;
  }): Promise<ApiResponse<any>> => {
    return await apiCallPost(API_URLS.SEND_OTP, data);
  },

  resendOtp: async (data: {
    email: string;
    type: string;
  }): Promise<ApiResponse<any>> => {
    return await apiCallPost(API_URLS.RESEND_OTP, data);
  },
};
