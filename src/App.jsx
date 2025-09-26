import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Welcome from "./pages/Welcome";
import TestPage from "./pages/TestPage";
import OnboardingSurvey from "./components/OnboardingSurvey";
import LoadingSpinner from "./components/LoadingSpinner";

// App content component that uses auth context
const AppContent = () => {
  const { isAuthenticated, user, userType, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState("welcome");
  const [showTestPage, setShowTestPage] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Check if user needs onboarding
  useEffect(() => {
    if (isAuthenticated && user && !user.hasCompletedOnboarding) {
      setShowOnboarding(true);
    }
  }, [isAuthenticated, user]);

  // For testing: show onboarding for any authenticated user
  const showOnboardingForTesting = isAuthenticated && user;

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="xl" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show onboarding survey for new users (or for testing)
  if (showOnboarding || showOnboardingForTesting) {
    return (
      <OnboardingSurvey
        onComplete={() => {
          setShowOnboarding(false);
          // Mark onboarding as completed
          // This would typically be saved to the backend
        }}
      />
    );
  }

  // Show test page if enabled
  if (showTestPage) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b p-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-semibold">Test Page</h1>
            <button
              onClick={() => setShowTestPage(false)}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              Back to App
            </button>
          </div>
        </div>
        <TestPage />
      </div>
    );
  }

  // Show welcome page if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b p-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-semibold">Sustainability Rewards</h1>
            <div className="flex gap-2">
              <button
                onClick={() => setShowOnboarding(true)}
                className="px-4 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm"
              >
                Onboarding
              </button>
              <button
                onClick={() => setShowTestPage(true)}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
              >
                Test Page
              </button>
            </div>
          </div>
        </div>
        <Welcome />
      </div>
    );
  }

  // Show appropriate dashboard based on user type
  if (userType === "vendor") {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b p-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-semibold">Vendor Dashboard</h1>
            <button
              onClick={() => setShowTestPage(true)}
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
            >
              Test Page
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Vendor Dashboard
            </h1>
            <p className="text-gray-600 mb-4">Welcome, Store Owner!</p>
            <p className="text-sm text-gray-500">
              Vendor dashboard coming soon...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // User dashboard
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-semibold">User Dashboard</h1>
          <button
            onClick={() => setShowTestPage(true)}
            className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
          >
            Test Page
          </button>
        </div>
      </div>
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            User Dashboard
          </h1>
          <p className="text-gray-600 mb-4">Welcome, Customer!</p>
          <p className="text-sm text-gray-500">User dashboard coming soon...</p>
        </div>
      </div>
    </div>
  );
};

// Main App component with AuthProvider
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
