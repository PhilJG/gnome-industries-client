import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import LoadingSpinner from "../components/LoadingSpinner";
import { Leaf, Store, Users, Award } from "lucide-react";

const Welcome = () => {
  const {
    loginUser,
    loginVendor,
    registerUser,
    registerVendor,
    loginAsGuest,
    loading,
    error,
    clearError,
  } = useAuth();
  const [activeTab, setActiveTab] = useState("login");
  const [userType, setUserType] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    storeName: "",
    storeDescription: "",
    storeAddress: "",
    storeHours: "",
  });
  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
    clearError();
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (activeTab === "register") {
      if (!formData.name) {
        errors.name = "Name is required";
      }

      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }

      if (userType === "vendor" && !formData.storeName) {
        errors.storeName = "Store name is required";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (activeTab === "login") {
      if (userType === "user") {
        await loginUser({
          email: formData.email,
          password: formData.password,
        });
      } else {
        await loginVendor({
          email: formData.email,
          password: formData.password,
        });
      }
    } else {
      if (userType === "user") {
        await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
      } else {
        await registerVendor({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          storeName: formData.storeName,
          storeDescription: formData.storeDescription,
          storeAddress: formData.storeAddress,
          storeHours: formData.storeHours,
        });
      }
    }
  };

  const handleGuestLogin = async () => {
    await loginAsGuest();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      storeName: "",
      storeDescription: "",
      storeAddress: "",
      storeHours: "",
    });
    setFormErrors({});
    clearError();
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    resetForm();
  };

  const switchUserType = (type) => {
    setUserType(type);
    resetForm();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary-100 rounded-full">
              <Leaf className="w-8 h-8 text-primary-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Sustainability Rewards
          </h1>
          <p className="text-gray-600">
            Earn points for sustainable buying decisions
          </p>
        </div>

        {/* User Type Selection */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            onClick={() => switchUserType("user")}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              userType === "user"
                ? "bg-white text-primary-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Users className="w-4 h-4 mr-2" />
            Customer
          </button>
          <button
            onClick={() => switchUserType("vendor")}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              userType === "vendor"
                ? "bg-white text-primary-600 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Store className="w-4 h-4 mr-2" />
            Store Owner
          </button>
        </div>

        {/* Auth Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          {/* Tab Navigation */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              onClick={() => switchTab("login")}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === "login"
                  ? "bg-white text-primary-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => switchTab("register")}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === "register"
                  ? "bg-white text-primary-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === "register" && (
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={formErrors.name}
                required
              />
            )}

            <Input
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              error={formErrors.email}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              error={formErrors.password}
              required
            />

            {activeTab === "register" && (
              <>
                <Input
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  error={formErrors.confirmPassword}
                  required
                />

                {userType === "vendor" && (
                  <>
                    <Input
                      label="Store Name"
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleInputChange}
                      error={formErrors.storeName}
                      required
                    />

                    <Input
                      label="Store Description"
                      name="storeDescription"
                      value={formData.storeDescription}
                      onChange={handleInputChange}
                      placeholder="Brief description of your store"
                    />

                    <Input
                      label="Store Address"
                      name="storeAddress"
                      value={formData.storeAddress}
                      onChange={handleInputChange}
                      placeholder="123 Main St, City, State 12345"
                    />

                    <Input
                      label="Store Hours"
                      name="storeHours"
                      value={formData.storeHours}
                      onChange={handleInputChange}
                      placeholder="Mon-Fri 9AM-6PM, Sat 10AM-4PM"
                    />
                  </>
                )}
              </>
            )}

            <Button
              type="submit"
              className="w-full"
              loading={loading}
              disabled={loading}
            >
              {loading ? (
                <LoadingSpinner size="sm" />
              ) : activeTab === "login" ? (
                "Sign In"
              ) : (
                "Sign Up"
              )}
            </Button>
          </form>

          {/* Guest Login */}
          {userType === "user" && (
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or</span>
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-4"
                onClick={handleGuestLogin}
                disabled={loading}
              >
                Continue as Guest
              </Button>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-2 gap-4 text-center">
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <Award className="w-6 h-6 text-primary-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-gray-900">Earn Points</h3>
            <p className="text-xs text-gray-600">Complete surveys & scans</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <Leaf className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <h3 className="text-sm font-medium text-gray-900">Go Green</h3>
            <p className="text-xs text-gray-600">Support sustainability</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
