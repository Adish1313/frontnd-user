import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  TrendingUp,
  Zap,
  Shield,
  Truck,
} from "lucide-react";
import { productService } from "../services/productService";

import ProductGrid from "../components/common/ProductGrid";
import { ROUTES, CATEGORIES } from "../constants/constants";
import { toast } from "react-toastify";
import type { Product } from "../types";

import { useAuthStore } from "../store";

const Home: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await productService.getProducts({ limit: 8, page: 1 });
      setFeaturedProducts(response.data.products);
    } catch (error: any) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNnpNNiA0NGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

        <div className="container-custom relative z-10 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Zap size={16} className="text-yellow-300" />
                <span className="text-sm font-semibold">
                  Limited Time Offers
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Shop Smarter,
                <br />
                <span className="text-yellow-300">Live Better</span>
              </h1>

              <p className="text-lg md:text-xl text-blue-100 max-w-lg">
                Discover amazing products at unbeatable prices. Your one-stop
                destination for quality shopping.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to={ROUTES.PRODUCTS}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-xl hover:-translate-y-0.5"
                >
                  <ShoppingBag size={20} />
                  Shop Now
                  <ArrowRight size={20} />
                </Link>

                <Link
                  to={ROUTES.PRODUCTS}
                  className="px-8 py-4 border-2 border-white/30 backdrop-blur-sm rounded-xl font-bold hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  Explore Deals
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <p className="text-3xl font-bold">10K+</p>
                  <p className="text-blue-200 text-sm">Products</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">50K+</p>
                  <p className="text-blue-200 text-sm">Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">4.8★</p>
                  <p className="text-blue-200 text-sm">Rating</p>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative hidden md:block">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=600&fit=crop"
                  alt="Shopping"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute top-10 -right-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: Truck,
                title: "Free Shipping",
                desc: "On orders over $50",
              },
              { icon: Shield, title: "Secure Payment", desc: "100% protected" },
              {
                icon: TrendingUp,
                title: "Best Prices",
                desc: "Guaranteed deals",
              },
              { icon: Zap, title: "Fast Delivery", desc: "2-3 business days" },
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-4">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="text-blue-600" size={28} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Shop by Category
              </h2>
              <p className="text-gray-500">
                Explore our wide range of products
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                to={`${ROUTES.PRODUCTS}?category=${category}`}
                className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="text-blue-600" size={28} />
                </div>
                <p className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">
                  {category}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Featured Products
              </h2>
              <p className="text-gray-500">Handpicked items just for you</p>
            </div>
            <Link
              to={ROUTES.PRODUCTS}
              className="hidden md:inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
            >
              View All
              <ArrowRight size={20} />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} loading={loading} />

          <div className="text-center mt-12">
            <Link
              to={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Explore All Products
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers and discover amazing deals today!
          </p>
          {!isAuthenticated && (
            <Link
              to={ROUTES.REGISTER}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-xl"
            >
              Create Account
              <ArrowRight size={20} />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
