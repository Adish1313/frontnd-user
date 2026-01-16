import React, { useEffect, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Filter, X, ChevronDown, ArrowLeft } from "lucide-react";
import { productService } from "../services/productService";

import ProductGrid from "../components/common/ProductGrid";
import {
  CATEGORIES,
  PRICE_RANGES,
  ITEMS_PER_PAGE,
  ROUTES,
} from "../constants/constants";
import { toast } from "react-toastify";
import type { Product, ProductFilters } from "../types";

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState<ProductFilters>({
    category: searchParams.get("category") || undefined,
    search: searchParams.get("search") || undefined,
    minPrice: undefined,
    maxPrice: undefined,
    page: 1,
    limit: ITEMS_PER_PAGE,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const categories = searchParams.getAll("category");
    setFilters((prev) => ({
      ...prev,
      category: categories.length > 0 ? categories : undefined,
      search: searchParams.get("search") || undefined,
      page: 1, // Reset to page 1 on new search/filter
    }));
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getProducts(filters);
      setProducts(response.data.products);
      setTotalPages(response.data.pagination.totalPages);
      setCurrentPage(response.data.pagination.page);
    } catch (error: any) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category: string) => {
    const currentCategories = filters.category
      ? Array.isArray(filters.category)
        ? filters.category
        : [filters.category]
      : [];

    let newCategories: string[];

    if (currentCategories.includes(category)) {
      newCategories = currentCategories.filter((c) => c !== category);
    } else {
      newCategories = [...currentCategories, category];
    }

    const categoryValue = newCategories.length > 0 ? newCategories : undefined;

    setFilters({ ...filters, category: categoryValue, page: 1 });

    // Update URL params
    searchParams.delete("category");
    if (newCategories.length > 0) {
      newCategories.forEach((c) => searchParams.append("category", c));
    }
    setSearchParams(searchParams);
  };

  const handlePriceRangeChange = (min?: number, max?: number) => {
    setFilters({ ...filters, minPrice: min, maxPrice: max, page: 1 });
  };

  const clearFilters = () => {
    setFilters({ page: 1, limit: ITEMS_PER_PAGE });
    setSearchParams({});
  };

  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeFiltersCount = [
    filters.category,
    filters.minPrice,
    filters.maxPrice,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link
            to={ROUTES.HOME}
            className="hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">All Products</span>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white rounded-full transition-colors text-gray-600 hover:text-blue-600 shadow-sm"
              aria-label="Go back"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                All Products
              </h1>
              <p className="text-gray-500">
                {loading ? "Loading..." : `${products.length} products found`}
              </p>
            </div>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl font-semibold"
          >
            <Filter size={20} />
            Filters
            {activeFiltersCount > 0 && (
              <span className="bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div
            className={`${
              showFilters
                ? "fixed inset-0 z-50 bg-white p-6 overflow-y-auto"
                : "hidden"
            } md:block md:relative md:col-span-1`}
          >
            {/* Mobile Close Button */}
            <div className="flex items-center justify-between mb-6 md:hidden">
              <h2 className="text-xl font-bold">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="p-2">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-colors"
                >
                  Clear All Filters
                </button>
              )}

              {/* Categories */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                  Categories
                  <ChevronDown size={20} />
                </h3>
                <div className="space-y-2">
                  {CATEGORIES.map((category) => (
                    <label
                      key={category}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={
                          Array.isArray(filters.category)
                            ? filters.category.includes(category)
                            : filters.category === category
                        }
                        onChange={() => handleCategoryChange(category)}
                        className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                  Price Range
                  <ChevronDown size={20} />
                </h3>
                <div className="space-y-2">
                  {PRICE_RANGES.map((range, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="priceRange"
                        checked={
                          filters.minPrice === range.min &&
                          filters.maxPrice === range.max
                        }
                        onChange={() =>
                          handlePriceRangeChange(range.min, range.max)
                        }
                        className="w-5 h-5 border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                        {range.label}
                      </span>
                    </label>
                  ))}
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={!filters.minPrice && !filters.maxPrice}
                      onChange={() =>
                        handlePriceRangeChange(undefined, undefined)
                      }
                      className="w-5 h-5 border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                      All Prices
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Mobile Apply Button */}
            <button
              onClick={() => setShowFilters(false)}
              className="w-full mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold md:hidden"
            >
              Apply Filters
            </button>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            <ProductGrid products={products} loading={loading} />

            {/* Pagination */}
            {totalPages > 1 && !loading && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, idx) => {
                  const page = idx + 1;
                  if (
                    page === 1 ||
                    page === totalPages ||
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`px-4 py-2 rounded-xl font-semibold transition-colors ${
                          currentPage === page
                            ? "bg-blue-600 text-white"
                            : "bg-white border border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  } else if (
                    page === currentPage - 2 ||
                    page === currentPage + 2
                  ) {
                    return <span key={page}>...</span>;
                  }
                  return null;
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
