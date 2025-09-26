import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          const { accessToken, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", newRefreshToken);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        window.location.href = "/";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  // User auth
  registerUser: (userData) => api.post("/auth/register/user", userData),
  loginUser: (credentials) => api.post("/auth/login/user", credentials),

  // Vendor auth
  registerVendor: (vendorData) => api.post("/auth/register/vendor", vendorData),
  loginVendor: (credentials) => api.post("/auth/login/vendor", credentials),

  // Token refresh
  refreshToken: (refreshToken) => api.post("/auth/refresh", { refreshToken }),
};

// Survey API
export const surveyAPI = {
  submitRatingSurvey: (data) => api.post("/surveys/rating", data),
  submitWrittenSurvey: (data) => api.post("/surveys/written", data),
  getUserSurveys: () => api.get("/surveys/user"),
  getVendorSurveys: () => api.get("/surveys/vendor"),
};

// Scan API
export const scanAPI = {
  recordScan: (data) => api.post("/scans", data),
  getUserScans: () => api.get("/scans/user"),
  getVendorScans: () => api.get("/scans/vendor"),
};

// User API
export const userAPI = {
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.put("/users/profile", data),
  getPoints: () => api.get("/users/points"),
  getMilestones: () => api.get("/users/milestones"),
};

// Vendor API
export const vendorAPI = {
  getProfile: () => api.get("/vendors/profile"),
  updateProfile: (data) => api.put("/vendors/profile", data),
  getAnalytics: () => api.get("/vendors/analytics"),
};

// Product API
export const productAPI = {
  getProductsByVendor: (vendorId) => api.get(`/products/vendor/${vendorId}`),
  createProduct: (data) => api.post("/products", data),
  updateProduct: (productId, data) => api.put(`/products/${productId}`, data),
  deleteProduct: (productId) => api.delete(`/products/${productId}`),
};

// Review API
export const reviewAPI = {
  submitReview: (data) => api.post("/reviews", data),
  getReviewsByVendor: (vendorId) => api.get(`/reviews/vendor/${vendorId}`),
  voteOnReview: (reviewId, data) => api.post(`/reviews/${reviewId}/vote`, data),
  getUserReviews: () => api.get("/reviews/user"),
};

// Rewards API
export const rewardsAPI = {
  getAvailableRewards: () => api.get("/rewards"),
  redeemReward: (data) => api.post("/rewards/redeem", data),
  getUserRewards: () => api.get("/rewards/user"),
};

export default api;
