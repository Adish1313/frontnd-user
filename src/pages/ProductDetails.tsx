import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  ArrowLeft,
  Minus,
  Plus,
  Star,
  Truck,
  Shield,
} from "lucide-react";
import { productService } from "../services/productService";
import { cartService } from "../services/cartService";

import { formatCurrency, getImageUrl } from "../utils/helpers";
import {
  useAuthStore,
  useCartStore,
  useWishlistStore,
  useUIStore,
} from "../store";
import { toast } from "react-toastify";
import { ROUTES } from "../constants/constants";
import ProductGrid from "../components/common/ProductGrid";
import type { Product } from "../types";

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { setCart } = useCartStore();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlistStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productService.getProductById(id!);
      setProduct(response.data);

      // Fetch related products
      const relatedResponse = await productService.getProducts({
        category: response.data.category,
        limit: 4,
      });
      setRelatedProducts(
        relatedResponse.data.products.filter((p) => p.id !== id)
      );
    } catch (error: any) {
      toast.error("Failed to load product");
      navigate(ROUTES.PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to add items to cart");
      navigate(ROUTES.LOGIN);
      return;
    }

    setAddingToCart(true);
    try {
      const response = await cartService.addToCart({
        productId: product!.id,
        quantity,
      });
      setCart(response.data);
      useUIStore.getState().toggleCartDrawer();
      toast.success("Added to cart!");
    } catch (error: any) {
      toast.error(error.message || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleWishlistToggle = () => {
    if (!isAuthenticated) {
      toast.error("Please login to add to wishlist");
      return;
    }

    const isInWishlist = wishlist.some((p) => p.id === product!.id);
    if (isInWishlist) {
      removeFromWishlist(product!.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(product!);
      toast.success("Added to wishlist");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) return null;

  const inStock = (product.inventory?.quantity || 0) > 0;
  const isInWishlist = wishlist.some((p) => p.id === product.id);
  const images = product.images?.length
    ? product.images.map((img) => ({
        ...img,
        imageUrl: getImageUrl(img.imageUrl),
      }))
    : [{ imageUrl: "/placeholder.svg" }];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link to={ROUTES.HOME} className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link to={ROUTES.PRODUCTS} className="hover:text-blue-600">
            Products
          </Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg mb-4">
              <img
                src={images[selectedImage]?.imageUrl}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`rounded-xl overflow-hidden border-2 ${
                      selectedImage === idx
                        ? "border-blue-600"
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={img.imageUrl}
                      alt=""
                      className="w-full aspect-square object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
                {product.brand}
              </p>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-gray-500">(4.8 / 5)</span>
              </div>

              <div className="flex items-baseline gap-4 mb-6">
                <p className="text-4xl font-bold text-gray-900">
                  {formatCurrency(product.price)}
                </p>
                {inStock ? (
                  <span className="text-green-600 font-semibold">In Stock</span>
                ) : (
                  <span className="text-red-600 font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Quantity */}
              {inStock && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border-2 border-gray-200 rounded-xl">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:bg-gray-50"
                      >
                        <Minus size={20} />
                      </button>
                      <span className="px-6 font-semibold">{quantity}</span>
                      <button
                        onClick={() =>
                          setQuantity(
                            Math.min(product.inventory!.quantity, quantity + 1)
                          )
                        }
                        className="p-3 hover:bg-gray-50"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      {product.inventory!.quantity} available
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={!inStock || addingToCart}
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingToCart ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart size={20} />
                      Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={handleWishlistToggle}
                  className="p-4 border-2 border-gray-200 rounded-xl hover:border-red-500 hover:bg-red-50 transition-all"
                >
                  <Heart
                    size={24}
                    className={
                      isInWishlist
                        ? "fill-red-500 text-red-500"
                        : "text-gray-600"
                    }
                  />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <Truck className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold text-sm">Free Delivery</p>
                    <p className="text-xs text-gray-500">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-blue-600" size={24} />
                  <div>
                    <p className="font-semibold text-sm">Secure Payment</p>
                    <p className="text-xs text-gray-500">100% protected</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Related Products
            </h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
