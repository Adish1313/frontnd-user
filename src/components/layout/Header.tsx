import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Search,
  Menu,
  X,
  Heart,
  LogOut,
  Package,
  Settings,
} from "lucide-react";
import { useAuthStore, useCartStore, useUIStore } from "../../store";
import { ROUTES, APP_NAME } from "../../constants/constants";
import { authService } from "../../services/authService";
import { cartService } from "../../services/cartService";
import { toast } from "react-toastify";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, clearAuth } = useAuthStore();
  const { itemCount, setCart } = useCartStore();
  const { isSidebarOpen, toggleSidebar, toggleCartDrawer } = useUIStore();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  const isAuthPage =
    location.pathname === ROUTES.LOGIN || location.pathname === ROUTES.REGISTER;

  React.useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      const response = await cartService.getCart();
      setCart(response.data);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
      clearAuth();
      toast.success("Logged out successfully");
      navigate(ROUTES.LOGIN);
    } catch (error) {
      console.error("Logout error:", error);
      clearAuth();
      navigate(ROUTES.LOGIN);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(
        `${ROUTES.PRODUCTS}?search=${encodeURIComponent(searchQuery.trim())}`
      );
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          {!isAuthPage && (
            <button
              onClick={toggleSidebar}
              className="md:hidden btn-icon"
              aria-label="Toggle menu"
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}

          {/* Logo */}
          <Link
            to={ROUTES.HOME}
            className="text-2xl font-bold text-gradient flex items-center gap-2"
          >
            <ShoppingCart className="text-blue-600" size={28} />
            <span className="hidden sm:inline">{APP_NAME}</span>
          </Link>

          {/* Search Bar - Desktop */}
          {!isAuthPage && (
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-2xl mx-8"
            >
              <div className="relative w-full">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoComplete="off"
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-transparent rounded-xl outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </div>
            </form>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Wishlist */}
            {isAuthenticated && !isAuthPage && (
              <Link to="/wishlist" className="btn-icon relative">
                <Heart size={24} />
              </Link>
            )}

            {/* Cart */}
            {!isAuthPage && (
              <button
                onClick={toggleCartDrawer}
                className="btn-icon relative"
                aria-label="Shopping cart"
              >
                <ShoppingCart size={24} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount > 9 ? "9+" : itemCount}
                  </span>
                )}
              </button>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="btn-icon"
                  aria-label="User menu"
                >
                  <User size={24} />
                </button>

                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-20 animate-scale-in">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">
                          {user?.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {user?.email}
                        </p>
                      </div>

                      <Link
                        to={ROUTES.PROFILE}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Settings size={18} className="text-gray-600" />
                        <span className="text-sm font-medium">Profile</span>
                      </Link>

                      <Link
                        to={ROUTES.ORDERS}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Package size={18} className="text-gray-600" />
                        <span className="text-sm font-medium">My Orders</span>
                      </Link>

                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-red-600"
                      >
                        <LogOut size={18} />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              !isAuthPage && (
                <Link
                  to={ROUTES.LOGIN}
                  className="hidden md:inline-flex btn-primary"
                >
                  Login
                </Link>
              )
            )}
          </div>
        </div>

        {/* Search Bar - Mobile */}
        {!isAuthPage && (
          <form onSubmit={handleSearch} className="md:hidden pb-4">
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoComplete="off"
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border-2 border-transparent rounded-xl outline-none transition-all focus:bg-white focus:border-blue-500"
              />
            </div>
          </form>
        )}
      </div>
    </header>
  );
};

export default Header;
