import React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import { products as initialProducts } from "../data/products";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Math.max(...products.map((p) => p.id)) + 1,
    };
    setProducts([...products, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map((product) => (product.id === parseInt(id) ? { ...product, ...updatedProduct } : product)));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== parseInt(id)));
  };

  const getProductById = (id) => {
    return products.find((product) => product.id === parseInt(id));
  };

  const getFeaturedProducts = () => {
    return products.filter((product) => product.isFeatured);
  };

  const getNewArrivals = () => {
    return products.filter((product) => product.isNewArrival);
  };

  const getBestSellers = () => {
    return products.filter((product) => product.isBestSeller);
  };

  const getDeals = () => {
    return products.filter((product) => product.isDeal);
  };

  const getProductsByCategory = (category) => {
    if (category === "All Category") return products;
    return products.filter((product) => product.category === category);
  };

  const searchProducts = (query) => {
    return products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase()) || product.category.toLowerCase().includes(query.toLowerCase()));
  };

  const filterProducts = (filters) => {
    let filtered = [...products];

    if (filters.category && filters.category !== "All Category") {
      filtered = filtered.filter((product) => product.category === filters.category);
    }

    if (filters.minPrice) {
      filtered = filtered.filter((product) => product.price >= filters.minPrice);
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((product) => product.price <= filters.maxPrice);
    }

    if (filters.search) {
      filtered = filtered.filter((product) => product.name.toLowerCase().includes(filters.search.toLowerCase()) || product.description.toLowerCase().includes(filters.search.toLowerCase()));
    }

    return filtered;
  };

  const value = {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getFeaturedProducts,
    getNewArrivals,
    getBestSellers,
    getDeals,
    getProductsByCategory,
    searchProducts,
    filterProducts,
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
