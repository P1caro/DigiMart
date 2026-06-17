import React from "react";
import { Link } from "react-router-dom";
import { categories } from "../data/products";
import { useProducts } from "../context/ProductContext";

const Categories = () => {
  const { getProductsByCategory } = useProducts();

  const categoryImages = {
    Smartphones: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=500",
    Laptops: "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500",
    Tablets: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=500",
    Audio: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500",
    Wearables: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500",
    Accessories: "https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg?auto=compress&cs=tinysrgb&w=500",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Categories</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Explore our wide range of digital products and electronics organized by category</p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => {
          const categoryProducts = getProductsByCategory(category.name);
          const featuredProduct = categoryProducts.find((p) => p.isFeatured) || categoryProducts[0];

          return (
            <Link key={category.id} to={`/products?category=${encodeURIComponent(category.name)}`} className="group">
              <div className="card overflow-hidden group-hover:shadow-xl transition-all duration-300">
                {/* Category Image */}
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  <img src={categoryImages[category.name] || categoryImages["Accessories"]} alt={category.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>

                {/* Category Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{category.name}</h3>
                  <p className="text-gray-600 mb-4">
                    {category.count} product{category.count !== 1 ? "s" : ""} available
                  </p>

                  {/* Featured Product Preview */}
                  {featuredProduct && (
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-500 mb-2">Featured:</p>
                      <div className="flex items-center space-x-3">
                        <img src={featuredProduct.image} alt={featuredProduct.name} className="w-12 h-12 object-cover rounded" />
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{featuredProduct.name}</p>
                          <p className="text-primary-600 font-semibold text-sm">Rp {featuredProduct.price.toLocaleString("id-ID")}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CTA */}
                  <div className="mt-4 flex items-center text-primary-600 font-medium group-hover:text-primary-700">
                    <span className="text-sm">Shop {category.name}</span>
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* All Products CTA */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-r from-neutral-300 to-stone-400 rounded-xl p-8 text-black">
          <h2 className="text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
          <p className="text-lg opacity-90 mb-6">Browse our complete collection of products</p>
          <Link to="/products" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center">
            View All Products
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Category Stats */}
      {/* <div className="mt-16 bg-gray-50 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Shop by Category?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Easy Navigation</h4>
            <p className="text-gray-600">Quickly find exactly what you need with organized categories.</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Compare Products</h4>
            <p className="text-gray-600">View similar products side by side to make informed decisions.</p>
          </div>
          <div className="text-center">
            <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Specialized Offers</h4>
            <p className="text-gray-600">Access category-specific deals and promotions.</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Categories;
