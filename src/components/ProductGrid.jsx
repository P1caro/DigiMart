import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, title, showAll = false, maxItems = 4 }) => {
  const displayProducts = showAll ? products : products.slice(0, maxItems);

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No products found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {title && (
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          {!showAll && products.length > maxItems && <button className="text-primary-600 hover:text-primary-700 font-medium">View All</button>}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
