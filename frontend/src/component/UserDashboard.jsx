import React from "react";
import { useAuth } from "../hooks/useAuth";

function UserDashboard() {
  const { state } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {state.user?.name || "User"}!
          </h1>
          <p className="text-gray-600 mt-2">
            Your shopping destination for quality eyeglasses
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Shopping Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Shop Products</p>
                <h3 className="text-2xl font-bold text-gray-900">Browse</h3>
              </div>
              <span className="text-4xl">🛍️</span>
            </div>
            <a
              href="/products"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800"
            >
              View Products →
            </a>
          </div>

          {/* Cart Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">My Cart</p>
                <h3 className="text-2xl font-bold text-gray-900">Items</h3>
              </div>
              <span className="text-4xl">🛒</span>
            </div>
            <a
              href="/cart"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800"
            >
              View Cart →
            </a>
          </div>

          {/* Orders Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">My Orders</p>
                <h3 className="text-2xl font-bold text-gray-900">Track</h3>
              </div>
              <span className="text-4xl">📦</span>
            </div>
            <a
              href="/orders"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800"
            >
              View Orders →
            </a>
          </div>

          {/* Wishlist Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Wishlist</p>
                <h3 className="text-2xl font-bold text-gray-900">Saved</h3>
              </div>
              <span className="text-4xl">❤️</span>
            </div>
            <a
              href="/wishlist"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800"
            >
              View Wishlist →
            </a>
          </div>
        </div>

        {/* User Info Section */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Account Info
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <p className="text-gray-900">{state.user?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <p className="text-gray-900">{state.user?.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              <p className="text-gray-900">
                {state.user?.mobile || "Not provided"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Type
              </label>
              <p className="text-gray-900 capitalize">{state.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
