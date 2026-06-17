import React from "react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

const AllProducts = () => {
  const [searchParams] = useSearchParams();
  const { products, filterProducts } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filters, setFilters] = useState({
    category: "All Category",
    search: "",
    minPrice: "",
    maxPrice: "",
    sortBy: "featured",
  });

  useEffect(() => {
    // Initialize filters from URL params
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "All Category";
    const featured = searchParams.get("featured");
    const newArrivals = searchParams.get("new");
    const bestSeller = searchParams.get("bestseller");

    setFilters((prev) => ({
      ...prev,
      search,
      category,
    }));

    // Apply filters
    let filtered = filterProducts({
      category: category !== "All Category" ? category : null,
      search,
      minPrice: filters.minPrice ? parseInt(filters.minPrice) : null,
      maxPrice: filters.maxPrice ? parseInt(filters.maxPrice) : null,
    });

    // Apply special filters
    if (featured) {
      filtered = filtered.filter((product) => product.isFeatured);
    }
    if (newArrivals) {
      filtered = filtered.filter((product) => product.isNewArrival);
    }
    if (bestSeller) {
      filtered = filtered.filter((product) => product.isBestSeller);
    }

    // Apply sorting
    filtered = sortProducts(filtered, filters.sortBy);
    setFilteredProducts(filtered);
  }, [searchParams, products, filters.minPrice, filters.maxPrice, filters.sortBy]);

  const sortProducts = (products, sortBy) => {
    switch (sortBy) {
      case "price-low":
        return [...products].sort((a, b) => a.price - b.price);
      case "price-high":
        return [...products].sort((a, b) => b.price - a.price);
      case "name":
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
      case "rating":
        return [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return products;
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    // Apply filters immediately for local filters
    if (key === "minPrice" || key === "maxPrice" || key === "sortBy") {
      let filtered = filterProducts({
        category: newFilters.category !== "All Category" ? newFilters.category : null,
        search: newFilters.search,
        minPrice: newFilters.minPrice ? parseInt(newFilters.minPrice) : null,
        maxPrice: newFilters.maxPrice ? parseInt(newFilters.maxPrice) : null,
      });

      filtered = sortProducts(filtered, newFilters.sortBy);
      setFilteredProducts(filtered);
    }
  };

  const applyFilters = () => {
    let filtered = filterProducts({
      category: filters.category !== "All Category" ? filters.category : null,
      search: filters.search,
      minPrice: filters.minPrice ? parseInt(filters.minPrice) : null,
      maxPrice: filters.maxPrice ? parseInt(filters.maxPrice) : null,
    });

    filtered = sortProducts(filtered, filters.sortBy);
    setFilteredProducts(filtered);
  };

  const resetFilters = () => {
    setFilters({
      category: "All Category",
      search: "",
      minPrice: "",
      maxPrice: "",
      sortBy: "featured",
    });
    setFilteredProducts(products);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Products</h1>
        <p className="text-gray-600">Browse Our Complete Selection Of Products</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="lg:w-64 space-y-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search products..."
              value={filters.search}
              onChange={(e) => handleFilterChange("search", e.target.value)}
              className="input-field pl-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Categories */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Categories</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="radio" name="category" value="All Category" checked={filters.category === "All Category"} onChange={(e) => handleFilterChange("category", e.target.value)} className="text-primary-600" />
                <span className="ml-2 text-sm">All Category</span>
              </label>
              {categories.map((category) => (
                <label key={category.id} className="flex items-center">
                  <input type="radio" name="category" value={category.name} checked={filters.category === category.name} onChange={(e) => handleFilterChange("category", e.target.value)} className="text-primary-600" />
                  <span className="ml-2 text-sm">{category.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Price Range</label>
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-gray-500 mb-1">From</label>
                <input
                  type="number"
                  placeholder="Min price"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                  className="input-field pl-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">To</label>
                <input
                  type="number"
                  placeholder="Max price"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                  className="input-field pl-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button onClick={applyFilters} className="w-full btn-primary rounded-sm">
              Apply Filters
            </button>
            <button onClick={resetFilters} className="w-full btn-secondary rounded-sm">
              Reset Filters
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <p className="text-gray-600 mb-4 sm:mb-0">Showing {filteredProducts.length} Products</p>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Sort by:</label>
              <select value={filters.sortBy} onChange={(e) => handleFilterChange("sortBy", e.target.value)} className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m0 0V9a2 2 0 012-2h2m0 0V6a2 2 0 012-2h2m0 0V4" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
              <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
              <button onClick={resetFilters} className="mt-4 btn-primary">
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;
