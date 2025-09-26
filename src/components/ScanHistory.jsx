import React, { useState, useEffect } from "react";
import api from "../services/api";
import LoadingSpinner from "./LoadingSpinner";
import { Clock, MapPin, Award, RefreshCw } from "lucide-react";

const ScanHistory = ({ vendorId }) => {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchScans();
  }, [vendorId]);

  const fetchScans = async () => {
    try {
      setLoading(true);
      const response = await api.get("/scans/user");
      const userScans = response.data || [];

      // Filter scans for this vendor if vendorId is provided
      const filteredScans = vendorId
        ? userScans.filter((scan) => scan.vendorId === vendorId)
        : userScans;

      setScans(filteredScans);
    } catch (err) {
      console.error("Error fetching scans:", err);
      setError("Failed to load scan history");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-center">
          <LoadingSpinner size="md" />
          <span className="ml-2 text-gray-600">Loading scan history...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <RefreshCw className="w-6 h-6 text-red-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Error Loading Scans
          </h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchScans}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Scan History</h3>
        <button
          onClick={fetchScans}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          title="Refresh"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {scans.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-6 h-6 text-gray-400" />
          </div>
          <h4 className="text-gray-900 font-medium mb-1">No scans yet</h4>
          <p className="text-gray-600 text-sm">
            {vendorId
              ? "Scan this store's NFC tag to see your history here"
              : "Complete your first scan to see your history here"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {scans.map((scan, index) => (
            <div
              key={scan.id || index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {scan.vendorName || "Store Scan"}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{formatDate(scan.timestamp || scan.createdAt)}</span>
                    {scan.location && (
                      <>
                        <MapPin className="w-3 h-3" />
                        <span>{scan.location}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-primary-600">
                  +{scan.points || 5} pts
                </p>
                {scan.isMock && <p className="text-xs text-gray-400">Mock</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      {scans.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Total Scans:</span>
            <span className="font-medium text-gray-900">{scans.length}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Points Earned:</span>
            <span className="font-medium text-primary-600">
              +{scans.reduce((total, scan) => total + (scan.points || 5), 0)}{" "}
              pts
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScanHistory;
