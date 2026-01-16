import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, Cart, Product } from "../types";
import { TOKEN_KEY, USER_KEY } from "../constants/constants";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<User>) => void;
}

interface CartState {
  cart: Cart | null;
  itemCount: number;
  totalPrice: number;
  setCart: (cart: Cart) => void;
  clearCart: () => void;
  updateItemCount: () => void;
}

interface UIState {
  isLoading: boolean;
  isSidebarOpen: boolean;
  isCartDrawerOpen: boolean;
  setLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  toggleCartDrawer: () => void;
  closeCartDrawer: () => void;
}

interface WishlistState {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

// Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        set({ user, token, isAuthenticated: true });
      },
      clearAuth: () => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        set({ user: null, token: null, isAuthenticated: false });
      },
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: "auth-storage",
    }
  )
);

// Cart Store
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: null,
      itemCount: 0,
      totalPrice: 0,
      setCart: (cart) => {
        const itemCount =
          cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
        const totalPrice =
          cart.items?.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          ) || 0;
        set({ cart, itemCount, totalPrice });
      },
      clearCart: () => set({ cart: null, itemCount: 0, totalPrice: 0 }),
      updateItemCount: () => {
        const { cart } = get();
        if (cart) {
          const itemCount =
            cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
          const totalPrice =
            cart.items?.reduce(
              (sum, item) => sum + item.price * item.quantity,
              0
            ) || 0;
          set({ itemCount, totalPrice });
        }
      },
    }),
    {
      name: "cart-storage",
    }
  )
);

// UI Store
export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  isSidebarOpen: false,
  isCartDrawerOpen: false,
  setLoading: (loading) => set({ isLoading: loading }),
  toggleSidebar: () =>
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleCartDrawer: () =>
    set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),
  closeCartDrawer: () => set({ isCartDrawerOpen: false }),
}));

// Wishlist Store
export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlist: [],
      addToWishlist: (product) =>
        set((state) => ({
          wishlist: [...state.wishlist, product],
        })),
      removeFromWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.filter((p) => p.id !== productId),
        })),
      isInWishlist: (productId) => {
        const { wishlist } = get();
        return wishlist.some((p) => p.id === productId);
      },
      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: "wishlist-storage",
    }
  )
);
