import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";
import { UserProvider } from "./context/UserContext";
import Layout from "./components/Layout";

// Pages
import Home from "./pages/Home";
import AllProducts from "./pages/AllProducts";
import Deals from "./pages/Deals";
import Categories from "./pages/Categories";
import Cart from "./pages/Cart";
import Checkout from "./pages/checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import MyProfile from "./pages/MyProfile";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";


// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import AddEditProduct from "./pages/admin/AddEditProduct";

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const user = JSON.parse(localStorage.getItem("digimart-user") || "null");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <UserProvider>
      <ProductProvider>
        <CartProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />

              {/* Main App Routes */}
              <Route
                path="/"
                element={
                  <Layout>
                    <Home />
                  </Layout>
                }
              />
              <Route
                path="/products"
                element={
                  <Layout>
                    <AllProducts />
                  </Layout>
                }
              />
              <Route path="/products/:id" element={
                <Layout>
                  <ProductDetails />
                </Layout>
              
                } />

              <Route
                path="/deals"
                element={
                  <Layout>
                    <Deals />
                  </Layout>
                }
              />
              <Route
                path="/categories"
                element={
                  <Layout>
                    <Categories />
                  </Layout>
                }
              />
              <Route
                path="/cart"
                element={
                  <Layout>
                    <Cart />
                  </Layout>
                }
              />

              {/* Protected User Routes */}
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <Checkout />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/order-success"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <OrderSuccess />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/orders"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <MyOrders />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <MyProfile />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <Layout>
                      <AdminDashboard />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/products"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <Layout>
                      <ManageProducts />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/products/new"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <Layout>
                      <AddEditProduct />
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/products/:id/edit"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <Layout>
                      <AddEditProduct />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              {/* Catch all route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </CartProvider>
      </ProductProvider>
    </UserProvider>
  );
}

export default App;