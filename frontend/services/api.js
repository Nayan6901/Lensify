import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
});

// Request interceptor to add auth token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API endpoints
export const authAPI = {
  register: (firstname, lastname, email, password) =>
    API.post("/user/register", { firstname, lastname, email, password }),
  verifyEmail: (code) => API.post("/user/verify-email", { code }),
  login: (email, password) => API.post("/user/login", { email, password }),
  logout: () => API.get("/user/logout"),
  forgotPassword: (email) => API.put("/user/forgot-password", { email }),
  verifyOtp: (email, otp) => API.post("/user/verify-otp", { email, otp }),
  resetPassword: (email, password, token) =>
    API.put("/user/reset-password", { email, password, token }),
  getUserProfile: () => API.get("/user/profile"),
  updateUserProfile: (data) => API.put("/user/update-user", data),
  uploadAvatar: (formData) =>
    API.put("/user/upload-avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// Product API endpoints
export const productAPI = {
  getAllProducts: () => API.get("/products/allproducts"),
  getProductById: (id) => API.get(`/products/${id}`),
  createProduct: (formData) =>
    API.post("/admin/products/add", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateProduct: (id, formData) =>
    API.put(`/admin/products/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteProduct: (id) => API.delete(`/admin/products/${id}`),
};

// Category API endpoints
export const categoryAPI = {
  getAllCategories: () => API.get("/categories"),
  getCategoryById: (id) => API.get(`/categories/${id}`),
  createCategory: (data) => API.post("/categories", data),
  updateCategory: (id, data) => API.put(`/categories/${id}`, data),
  deleteCategory: (id) => API.delete(`/categories/${id}`),
};

// Cart API endpoints
export const cartAPI = {
  addToCart: (user, items) => API.post("/cart/add", { user, items }),
  getCart: (userId) => API.get(`/cart/${userId}`),
  updateCartItem: (userId, productId, quantity) =>
    API.put(`/cart/${userId}/item/${productId}`, { quantity }),
  removeFromCart: (userId, productId) =>
    API.delete(`/cart/${userId}/item/${productId}`),
  clearCart: (userId) => API.delete(`/cart/${userId}`),
};

// Order API endpoints
export const orderAPI = {
  createOrder: (data) => API.post("/orders/create", data),
  getOrders: () => API.get("/orders"),
  getOrderById: (id) => API.get(`/orders/${id}`),
  updateOrderStatus: (id, status) =>
    API.put(`/orders/${id}/status", { status }),
};

// Wishlist API endpoints
export const wishlistAPI = {
  getWishlist: (userId) => API.get(`/wishlist/${userId}`),
  addToWishlist: (userId, productId) =>
    API.post("/wishlist/add", { userId, productId }),
  removeFromWishlist: (userId, productId) =>
    API.delete(`/wishlist/${userId}/item/${productId}`),
};

export default API;
