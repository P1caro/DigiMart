import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext"; // <-- Import useCart

const Home = () => {
  const { getFeaturedProducts, getNewArrivals, getBestSellers } = useProducts();
  const { addToCart } = useCart(); // <-- Destructure addToCart

  const featuredProducts = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const bestSellers = getBestSellers();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-neutral-300 to-stone-400 text-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-bounce">Welcome to Digimart</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">Discover the latest tech gadgets and digital products at unbeatable prices.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="border-2 border-white text-black px-8 py-3 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 hover:bg-white hover:text-blue-600">
              Shop Now
            </Link>
            <Link to="/deals" className="border-2 border-white text-black px-8 py-3 rounded-lg font-semibold transition-transform duration-300 hover:scale-105 hover:bg-white hover:text-blue-600">
              View Deals
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Featured Product</h2>
            <Link to="/products?featured=true" className="text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((product) => (
              <div key={product.id} className="card group">
                <div className="relative overflow-hidden">
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Featured</span>
                  </div>
                  <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">Rp {product.price.toLocaleString("id-ID")}</span>
                    {product.originalPrice && <span className="text-sm text-gray-500 line-through ml-2">Rp {product.originalPrice.toLocaleString("id-ID")}</span>}
                  </div>
                  <button
                    className="w-full rounded-2xl btn-outline"
                    onClick={() => addToCart(product)} // <-- Add onClick here
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">New Arrivals</h2>
            <Link to="/products?new=true" className="text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product) => (
              <div key={product.id} className="card group">
                <div className="relative overflow-hidden">
                  {product.isFeatured && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Featured</span>
                    </div>
                  )}
                  <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">Rp {product.price.toLocaleString("id-ID")}</span>
                    {product.originalPrice && <span className="text-sm text-gray-500 line-through ml-2">Rp {product.originalPrice.toLocaleString("id-ID")}</span>}
                  </div>
                  <button
                    className="w-full rounded-2xl btn-outline"
                    onClick={() => addToCart(product)} // <-- Add onClick here
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Best Sellers</h2>
            <Link to="/products?bestseller=true" className="text-primary-600 hover:text-primary-700 font-medium">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.slice(0, 4).map((product) => (
              <div key={product.id} className="card group">
                <div className="relative overflow-hidden">
                  {product.isFeatured && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Featured</span>
                    </div>
                  )}
                  <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">Rp {product.price.toLocaleString("id-ID")}</span>
                    {product.originalPrice && <span className="text-sm text-gray-500 line-through ml-2">Rp {product.originalPrice.toLocaleString("id-ID")}</span>}
                  </div>
                  <button className="w-full rounded-2xl btn-outline" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
