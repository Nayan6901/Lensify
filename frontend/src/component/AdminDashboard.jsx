import React from "react";
import { useAuth } from "../hooks/useAuth";

function AdminDashboard() {
  const { state } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome, {state.user?.name}! Manage your store here.
          </p>
        </div>

        {/* Admin Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Products Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Products</p>
                <h3 className="text-3xl font-bold text-gray-900">--</h3>
              </div>
              <span className="text-4xl">📦</span>
            </div>
            <a
              href="/admin/products"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
            >
              Manage Products →
            </a>
          </div>

          {/* Orders Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Orders</p>
                <h3 className="text-3xl font-bold text-gray-900">--</h3>
              </div>
              <span className="text-4xl">🛒</span>
            </div>
            <a
              href="/admin/orders"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
            >
              View Orders →
            </a>
          </div>

          {/* Users Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <h3 className="text-3xl font-bold text-gray-900">--</h3>
              </div>
              <span className="text-4xl">👥</span>
            </div>
            <a
              href="/admin/users"
              className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium"
            >
              Manage Users →
            </a>
          </div>

          {/* Revenue Card */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Revenue</p>
                <h3 className="text-3xl font-bold text-gray-900">$--</h3>
              </div>
              <span className="text-4xl">💰</span>
            </div>
            <p className="mt-4 text-gray-600 text-sm">This Month</p>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition">
              ➕ Add New Product
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition">
              📊 View Analytics
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition">
              📧 Send Email
            </button>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white font-medium py-3 px-6 rounded-lg transition">
              🏷️ Manage Categories
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-lg transition">
              ⚙️ Settings
            </button>
            <button className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-lg transition">
              📄 Reports
            </button>
          </div>
        </div>

        {/* Admin Info */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Admin Account
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Name
              </label>
              <p className="text-gray-900">{state.user?.name}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <p className="text-gray-900">{state.user?.email}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Type
              </label>
              <p className="capitalize font-semibold text-green-600">
                {state.role}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <p className="text-gray-900">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Active
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
