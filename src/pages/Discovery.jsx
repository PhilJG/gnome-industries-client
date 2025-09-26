import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import Button from "../components/Button";

const Discovery = () => {
  const { user } = useAuth();
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await api.get("/vendors");
      setStores(response.data);
    } catch (err) {
      console.error("Error fetching stores:", err);
      setError("Failed to load stores");
    } finally {
      setLoading(false);
    }
  };

  const handleStoreClick = (store) => {
    setSelectedStore(store);
  };

  const handleBackToDiscovery = () => {
    setSelectedStore(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Error Loading Stores
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={fetchStores} variant="primary">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (selectedStore) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b p-4">
          <div className="max-w-4xl mx-auto flex items-center">
            <button
              onClick={handleBackToDiscovery}
              className="mr-4 p-2 hover:bg-gray-100 rounded-full"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h1 className="text-xl font-semibold">
              {selectedStore.businessName}
            </h1>
          </div>
        </div>
        <div className="max-w-4xl mx-auto p-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedStore.businessName}
            </h2>
            <p className="text-gray-600 mb-4">Store details coming soon...</p>
            <p className="text-sm text-gray-500">
              This will show the expanded store view with tabs for Photos,
              Products, Survey, Rewards, and Reviews
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Gnome Industries
            </h1>
            <p className="text-gray-600">Discover sustainable stores</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.firstName?.charAt(0) || "U"}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-700">
                {user?.firstName || "User"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Store Carousel */}
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Featured Stores
        </h2>

        {stores.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              No stores available
            </h3>
            <p className="text-gray-600">
              Check back later for new sustainable stores!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <div
                key={store.id}
                onClick={() => handleStoreClick(store)}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
              >
                {/* Store Logo */}
                <div className="relative h-32 bg-gradient-to-br from-primary-100 to-primary-200">
                  <div className="absolute top-3 right-3">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                      <span className="text-primary-600 font-bold text-lg">
                        {store.businessName?.charAt(0) || "S"}
                      </span>
                    </div>
                  </div>

                  {/* Sustainability Score */}
                  <div className="absolute top-3 left-3">
                    <div className="bg-white rounded-full px-3 py-1 shadow-md">
                      <span className="text-sm font-semibold text-primary-600">
                        {store.sustainabilityScore || "New"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Store Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">
                    {store.businessName}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {store.description ||
                      "Sustainable store committed to environmental responsibility"}
                  </p>

                  {/* Rating and Scan Count */}
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-1">
                      <svg
                        className="w-4 h-4 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-gray-600">
                        {store.averageRating
                          ? store.averageRating.toFixed(1)
                          : "New"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-500">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      <span>0 scans</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Discovery;
