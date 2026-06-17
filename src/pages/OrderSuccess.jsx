import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h2>
          <Link to="/" className="btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
          <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
        <p className="text-gray-600">Thank you for your purchase. Your order has been confirmed and is being processed.</p>
      </div>

      {/* Order Details */}
      <div className="card p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-4 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Order {order.id}</h2>
            <p className="text-gray-600">Placed on {formatDate(order.date)}</p>
          </div>
          <div className="mt-4 sm:mt-0">
            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">{order.status}</span>
          </div>
        </div>

        {/* Order Items */}
        <div className="space-y-4 mb-6">
          <h3 className="font-semibold text-gray-900">Items Ordered</h3>
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center space-x-4 py-3 border-b last:border-b-0">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{item.name}</h4>
                <p className="text-gray-600">Quantity: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Total */}
        <div className="border-t pt-4">
          <div className="flex justify-between">
            <span className="text-lg font-bold">Total Paid</span>
            <span className="text-lg font-bold text-primary-600">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Shipping Information */}
      <div className="card p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping Information</h3>
        <div className="text-gray-600">
          <p>{order.shippingAddress.address}</p>
          <p>
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
          </p>
          <p>{order.shippingAddress.country}</p>
        </div>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-blue-800 text-sm">
              <strong>Estimated Delivery:</strong> 3-5 business days
            </p>
          </div>
        </div>
      </div>

      {/* Payment Information */}
      <div className="card p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Information</h3>
        <div className="flex items-center">
          <svg className="w-8 h-8 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
          <div>
            <p className="font-medium text-gray-900">Credit Card</p>
            <p className="text-gray-600">{order.paymentMethod}</p>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="card p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Next?</h3>
        <div className="space-y-3">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-primary-600 text-sm font-bold">1</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Order Confirmation</p>
              <p className="text-gray-600 text-sm">You'll receive an email confirmation shortly with your order details.</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-primary-600 text-sm font-bold">2</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Processing</p>
              <p className="text-gray-600 text-sm">We'll prepare your items for shipment within 1-2 business days.</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-primary-600 text-sm font-bold">3</span>
            </div>
            <div>
              <p className="font-medium text-gray-900">Shipping</p>
              <p className="text-gray-600 text-sm">You'll receive tracking information once your order ships.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/orders" className="btn-primary">
          View All Orders
        </Link>
        <Link to="/products" className="btn-secondary">
          Continue Shopping
        </Link>
      </div>

      {/* Support Information */}
      <div className="mt-8 text-center">
        <p className="text-gray-600 mb-2">Need help with your order?</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
            Contact Support
          </a>
          <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
            Track Your Order
          </a>
          <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
            Return Policy
          </a>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
