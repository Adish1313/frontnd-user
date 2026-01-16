// API Constants
export const API_URLS = {
  // Auth
  REGISTER: "auth/register",
  LOGIN: "auth/login",
  LOGOUT: "auth/logout",
  VERIFY_OTP: "auth/verify-otp",
  SEND_OTP: "auth/send-otp",
  RESEND_OTP: "auth/resend-otp",
  CHANGE_PASSWORD: "auth/change-password",

  // Payments
  CREATE_PAYMENT_INTENT: "payments/create-payment-intent",

  // Products
  PRODUCTS: "products",
  PRODUCT_DETAILS: (id: string) => `products/${id}`,

  // Cart
  CART: "cart",
  CART_ITEMS: "cart/items",
  CART_ITEM: (id: string) => `cart/items/${id}`,

  // Orders
  ORDERS: "orders",
  ORDER_DETAILS: (id: string) => `orders/${id}`,
  CANCEL_ORDER: (id: string) => `orders/${id}/cancel`,

  // User
  USER_PROFILE: "auth/profile",
  UPDATE_PROFILE: "auth/profile",
};

// App Constants
export const APP_NAME = "ShopHub";
export const ITEMS_PER_PAGE = 12;
export const CART_STORAGE_KEY = "cart_items";
export const TOKEN_KEY = "auth_token";
export const USER_KEY = "user_data";
export const STRIPE_PUBLISHABLE_KEY =
  "pk_test_51Sq9cbAGzCUg7Z1zzy5uqcdP2lCvzNj2ipe7eV1km7LN6lr4HLB3GOMZLBhJK4PoP7jXum7NoK7BnvHA9yrLVNj700z7BJNutd";

// Product Categories
export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home",
  "Beauty",
  "Sports",
  "Books",
  "Toys",
  "Automotive",
] as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
} as const;

// Messages
export const MESSAGES = {
  // Success
  LOGIN_SUCCESS: "Login successful!",
  REGISTER_SUCCESS: "Registration successful! Please login.",
  LOGOUT_SUCCESS: "Logged out successfully",
  CART_ADDED: "Item added to cart",
  CART_UPDATED: "Cart updated",
  CART_REMOVED: "Item removed from cart",
  ORDER_PLACED: "Order placed successfully!",
  PROFILE_UPDATED: "Profile updated successfully",

  // Error
  LOGIN_FAILED: "Invalid credentials",
  REGISTER_FAILED: "Registration failed",
  NETWORK_ERROR: "Network error. Please try again.",
  UNAUTHORIZED: "Please login to continue",
  CART_ERROR: "Failed to update cart",
  ORDER_ERROR: "Failed to place order",

  // Validation
  REQUIRED_FIELD: "This field is required",
  INVALID_EMAIL: "Invalid email address",
  PASSWORD_MIN_LENGTH: "Password must be at least 6 characters",
  PASSWORD_MISMATCH: "Passwords do not match",
};

// Routes
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  PRODUCTS: "/products",
  PRODUCT_DETAILS: (id: string) => `/products/${id}`,
  CART: "/cart",
  CHECKOUT: "/checkout",
  ORDERS: "/orders",
  ORDER_DETAILS: (id: string) => `/orders/${id}`,
  PROFILE: "/profile",
  CHANGE_PASSWORD: "/change-password",
};

// Price Range Filters
export const PRICE_RANGES = [
  { label: "Under $50", min: 0, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $500", min: 200, max: 500 },
  { label: "Above $500", min: 500, max: 999999 },
];

// Regex Patterns
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[0-9]{10}$/,
};
