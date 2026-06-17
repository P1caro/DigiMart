import React from "react";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";
import { categories } from "../../data/products";

const AddEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addProduct, updateProduct, getProductById } = useProducts();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    originalPrice: "",
    description: "",
    category: "",
    image: "",
    inStock: true,
    isFeatured: false,
    isDeal: false,
    isNewArrival: false,
    isBestSeller: false,
    rating: "",
    reviews: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const product = getProductById(id);
      if (product) {
        setFormData({
          name: product.name,
          price: product.price.toString(),
          originalPrice: product.originalPrice ? product.originalPrice.toString() : "",
          description: product.description,
          category: product.category,
          image: product.image,
          inStock: product.inStock,
          isFeatured: product.isFeatured,
          isDeal: product.isDeal,
          isNewArrival: product.isNewArrival,
          isBestSeller: product.isBestSeller,
          rating: product.rating ? product.rating.toString() : "",
          reviews: product.reviews ? product.reviews.toString() : "",
        });
      } else {
        navigate("/admin/products");
      }
    }
  }, [id, isEditing, getProductById, navigate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.price || isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = "Valid price is required";
    }

    if (formData.originalPrice && (isNaN(formData.originalPrice) || parseFloat(formData.originalPrice) <= 0)) {
      newErrors.originalPrice = "Original price must be a valid number";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Product description is required";
    }

    if (!formData.category) {
      newErrors.category = "Category is required";
    }

    if (!formData.image.trim()) {
      newErrors.image = "Product image URL is required";
    }

    if (formData.rating && (isNaN(formData.rating) || parseFloat(formData.rating) < 0 || parseFloat(formData.rating) > 5)) {
      newErrors.rating = "Rating must be between 0 and 5";
    }

    if (formData.reviews && (isNaN(formData.reviews) || parseInt(formData.reviews) < 0)) {
      newErrors.reviews = "Reviews count must be a positive number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const productData = {
        name: formData.name.trim(),
        price: parseInt(formData.price),
        originalPrice: formData.originalPrice ? parseInt(formData.originalPrice) : null,
        description: formData.description.trim(),
        category: formData.category,
        image: formData.image.trim(),
        inStock: formData.inStock,
        isFeatured: formData.isFeatured,
        isDeal: formData.isDeal,
        isNewArrival: formData.isNewArrival,
        isBestSeller: formData.isBestSeller,
        rating: formData.rating ? parseFloat(formData.rating) : null,
        reviews: formData.reviews ? parseInt(formData.reviews) : null,
      };

      if (isEditing) {
        updateProduct(id, productData);
      } else {
        addProduct(productData);
      }

      navigate("/admin/products");
    } catch (error) {
      console.error("Error saving product:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{isEditing ? "Edit Product" : "Add New Product"}</h1>
        <p className="text-gray-600">{isEditing ? "Update product information" : "Create a new product listing"}</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={`input-field ${errors.name ? "border-red-500" : ""}`} placeholder="Enter product name" />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
              <select name="category" value={formData.category} onChange={handleInputChange} className={`input-field ${errors.category ? "border-red-500" : ""}`}>
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price (IDR) *</label>
              <input type="number" name="price" value={formData.price} onChange={handleInputChange} className={`input-field ${errors.price ? "border-red-500" : ""}`} placeholder="0" min="0" />
              {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Original Price (IDR)</label>
              <input type="number" name="originalPrice" value={formData.originalPrice} onChange={handleInputChange} className={`input-field ${errors.originalPrice ? "border-red-500" : ""}`} placeholder="0" min="0" />
              {errors.originalPrice && <p className="mt-1 text-sm text-red-600">{errors.originalPrice}</p>}
              <p className="mt-1 text-sm text-gray-500">Leave empty if no discount</p>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Description *</label>
              <textarea name="description" value={formData.description} onChange={handleInputChange} rows={4} className={`input-field ${errors.description ? "border-red-500" : ""}`} placeholder="Enter product description" />
              {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL *</label>
              <input type="url" name="image" value={formData.image} onChange={handleInputChange} className={`input-field ${errors.image ? "border-red-500" : ""}`} placeholder="https://example.com/image.jpg" />
              {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image}</p>}
              {formData.image && (
                <div className="mt-2">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Settings */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Product Settings</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rating (0-5)</label>
              <input type="number" name="rating" value={formData.rating} onChange={handleInputChange} className={`input-field ${errors.rating ? "border-red-500" : ""}`} placeholder="4.5" min="0" max="5" step="0.1" />
              {errors.rating && <p className="mt-1 text-sm text-red-600">{errors.rating}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Number of Reviews</label>
              <input type="number" name="reviews" value={formData.reviews} onChange={handleInputChange} className={`input-field ${errors.reviews ? "border-red-500" : ""}`} placeholder="0" min="0" />
              {errors.reviews && <p className="mt-1 text-sm text-red-600">{errors.reviews}</p>}
            </div>
          </div>

          {/* Checkboxes */}
          <div className="mt-6 space-y-4">
            <div className="flex items-center">
              <input type="checkbox" name="inStock" checked={formData.inStock} onChange={handleInputChange} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-700">In Stock</label>
            </div>

            <div className="flex items-center">
              <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleInputChange} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-700">Featured Product</label>
            </div>

            <div className="flex items-center">
              <input type="checkbox" name="isDeal" checked={formData.isDeal} onChange={handleInputChange} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-700">Deal/Sale Product</label>
            </div>

            <div className="flex items-center">
              <input type="checkbox" name="isNewArrival" checked={formData.isNewArrival} onChange={handleInputChange} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-700">New Arrival</label>
            </div>

            <div className="flex items-center">
              <input type="checkbox" name="isBestSeller" checked={formData.isBestSeller} onChange={handleInputChange} className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-700">Best Seller</label>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <button type="button" onClick={() => navigate("/admin/products")} className="bg-red-500 text-white px-2 rounded-2xl">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="bg-blue-500 text-white px-2 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditProduct;
