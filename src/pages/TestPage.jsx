import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { authAPI, surveyAPI, scanAPI, userAPI } from "../services/api";
import Button from "../components/Button";
import Input from "../components/Input";

const TestPage = () => {
  const {
    isAuthenticated,
    user,
    userType,
    loading,
    error,
    loginUser,
    loginVendor,
    registerUser,
    registerVendor,
    loginAsGuest,
    logout,
    clearError,
  } = useAuth();

  const [testResults, setTestResults] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    storeName: "",
  });

  const addResult = (message, type = "info") => {
    setTestResults((prev) => [
      ...prev,
      {
        id: Date.now(),
        message,
        type,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const clearResults = () => setTestResults([]);

  // Test API Service Layer
  const testAPIConnection = async () => {
    try {
      addResult("Testing API connection...", "info");
      const response = await authAPI.refreshToken("test-token");
      addResult("API connection successful!", "success");
    } catch (error) {
      addResult(`API connection failed: ${error.message}`, "error");
    }
  };

  const testSurveyAPI = async () => {
    try {
      addResult("Testing Survey API...", "info");
      const response = await surveyAPI.getUserSurveys();
      addResult("Survey API working!", "success");
    } catch (error) {
      addResult(
        `Survey API error: ${error.response?.data?.message || error.message}`,
        "error"
      );
    }
  };

  const testScanAPI = async () => {
    try {
      addResult("Testing Scan API...", "info");
      const response = await scanAPI.getUserScans();
      addResult("Scan API working!", "success");
    } catch (error) {
      addResult(
        `Scan API error: ${error.response?.data?.message || error.message}`,
        "error"
      );
    }
  };

  // Test Auth Context
  const testUserLogin = async () => {
    const result = await loginUser({
      email: formData.email || "test@example.com",
      password: formData.password || "password123",
    });

    if (result.success) {
      addResult("User login successful!", "success");
    } else {
      addResult(`User login failed: ${result.error}`, "error");
    }
  };

  const testVendorLogin = async () => {
    const result = await loginVendor({
      email: formData.email || "vendor@example.com",
      password: formData.password || "password123",
    });

    if (result.success) {
      addResult("Vendor login successful!", "success");
    } else {
      addResult(`Vendor login failed: ${result.error}`, "error");
    }
  };

  const testUserRegistration = async () => {
    const result = await registerUser({
      name: formData.name || "Test User",
      email: formData.email || `test${Date.now()}@example.com`,
      password: formData.password || "password123",
    });

    if (result.success) {
      addResult("User registration successful!", "success");
    } else {
      addResult(`User registration failed: ${result.error}`, "error");
    }
  };

  const testVendorRegistration = async () => {
    const result = await registerVendor({
      name: formData.name || "Test Vendor",
      email: formData.email || `vendor${Date.now()}@example.com`,
      password: formData.password || "password123",
      storeName: formData.storeName || "Test Store",
      storeDescription: "Test store description",
      storeAddress: "123 Test St",
      storeHours: "9AM-5PM",
    });

    if (result.success) {
      addResult("Vendor registration successful!", "success");
    } else {
      addResult(`Vendor registration failed: ${result.error}`, "error");
    }
  };

  const testGuestLogin = async () => {
    const result = await loginAsGuest();

    if (result.success) {
      addResult("Guest login successful!", "success");
    } else {
      addResult(`Guest login failed: ${result.error}`, "error");
    }
  };

  const testLogout = () => {
    logout();
    addResult("Logout successful!", "success");
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          API Service & Auth Context Test Page
        </h1>

        {/* Auth Status */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Authentication Status</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p>
                <strong>Authenticated:</strong> {isAuthenticated ? "Yes" : "No"}
              </p>
              <p>
                <strong>User Type:</strong> {userType || "None"}
              </p>
              <p>
                <strong>Loading:</strong> {loading ? "Yes" : "No"}
              </p>
            </div>
            <div>
              <p>
                <strong>User:</strong> {user ? user.name : "None"}
              </p>
              <p>
                <strong>Email:</strong> {user ? user.email : "None"}
              </p>
              <p>
                <strong>Points:</strong> {user ? user.points : "N/A"}
              </p>
            </div>
          </div>
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
              <p className="text-red-600">
                <strong>Error:</strong> {error}
              </p>
            </div>
          )}
        </div>

        {/* Test Form */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Form Data</h2>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Test User"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="test@example.com"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="password123"
            />
            <Input
              label="Store Name"
              name="storeName"
              value={formData.storeName}
              onChange={handleInputChange}
              placeholder="Test Store"
            />
          </div>
        </div>

        {/* API Tests */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">API Service Tests</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button onClick={testAPIConnection} variant="outline">
              Test API Connection
            </Button>
            <Button onClick={testSurveyAPI} variant="outline">
              Test Survey API
            </Button>
            <Button onClick={testScanAPI} variant="outline">
              Test Scan API
            </Button>
            <Button onClick={clearResults} variant="secondary">
              Clear Results
            </Button>
          </div>
        </div>

        {/* Auth Tests */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Authentication Tests</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Button onClick={testUserLogin} variant="primary">
              Test User Login
            </Button>
            <Button onClick={testVendorLogin} variant="primary">
              Test Vendor Login
            </Button>
            <Button onClick={testUserRegistration} variant="success">
              Test User Registration
            </Button>
            <Button onClick={testVendorRegistration} variant="success">
              Test Vendor Registration
            </Button>
            <Button onClick={testGuestLogin} variant="outline">
              Test Guest Login
            </Button>
            <Button onClick={testLogout} variant="danger">
              Test Logout
            </Button>
          </div>
        </div>

        {/* Test Results */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Test Results</h2>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {testResults.length === 0 ? (
              <p className="text-gray-500">
                No test results yet. Run some tests above!
              </p>
            ) : (
              testResults.map((result) => (
                <div
                  key={result.id}
                  className={`p-3 rounded border-l-4 ${
                    result.type === "success"
                      ? "bg-green-50 border-green-400 text-green-800"
                      : result.type === "error"
                      ? "bg-red-50 border-red-400 text-red-800"
                      : "bg-blue-50 border-blue-400 text-blue-800"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <p className="text-sm">{result.message}</p>
                    <span className="text-xs opacity-75">
                      {result.timestamp}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
