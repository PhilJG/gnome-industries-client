import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import NFCScanner from "../components/NFCScanner";
import ScanHistory from "../components/ScanHistory";
import Button from "../components/Button";
import {
  Smartphone,
  Zap,
  History,
  Settings,
  Info,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

const NFCTestPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("scanner");
  const [selectedVendor, setSelectedVendor] = useState({
    id: "vendor_1",
    name: "EcoMart Green Store",
  });

  // Mock vendors for testing
  const mockVendors = [
    { id: "vendor_1", name: "EcoMart Green Store" },
    { id: "vendor_2", name: "Sustainable Living Co." },
    { id: "vendor_3", name: "Green Earth Market" },
    { id: "vendor_4", name: "Eco-Friendly Boutique" },
  ];

  const handleScanComplete = (scanData) => {
    console.log("Scan completed:", scanData);
    // Switch to history tab to show the new scan
    setActiveTab("history");
  };

  const tabs = [
    { id: "scanner", label: "NFC Scanner", icon: Smartphone },
    { id: "history", label: "Scan History", icon: History },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "info", label: "Info", icon: Info },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              NFC Test Center
            </h1>
            <p className="text-gray-600">Test NFC scanning functionality</p>
          </div>
          <div className="flex items-center space-x-3">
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

      <div className="max-w-4xl mx-auto p-6">
        {/* Vendor Selection */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Select Test Vendor
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {mockVendors.map((vendor) => (
              <button
                key={vendor.id}
                onClick={() => setSelectedVendor(vendor)}
                className={`p-3 text-sm rounded-lg border transition-colors ${
                  selectedVendor.id === vendor.id
                    ? "border-primary-500 bg-primary-50 text-primary-700"
                    : "border-gray-300 hover:border-gray-400 text-gray-700"
                }`}
              >
                {vendor.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "text-primary-600 border-b-2 border-primary-600 bg-primary-50"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "scanner" && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    NFC Scanner
                  </h2>
                  <p className="text-gray-600">
                    Test NFC scanning with {selectedVendor.name}
                  </p>
                </div>

                <NFCScanner
                  vendorId={selectedVendor.id}
                  vendorName={selectedVendor.name}
                  onScanComplete={handleScanComplete}
                />

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    onClick={() => setActiveTab("history")}
                    variant="outline"
                    className="flex items-center justify-center space-x-2"
                  >
                    <History className="w-4 h-4" />
                    <span>View Scan History</span>
                  </Button>
                  <Button
                    onClick={() => setActiveTab("info")}
                    variant="outline"
                    className="flex items-center justify-center space-x-2"
                  >
                    <Info className="w-4 h-4" />
                    <span>NFC Information</span>
                  </Button>
                </div>
              </div>
            )}

            {activeTab === "history" && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Scan History
                  </h2>
                  <p className="text-gray-600">View all your past NFC scans</p>
                </div>

                <ScanHistory vendorId={selectedVendor.id} />
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    NFC Settings
                  </h2>
                  <p className="text-gray-600">
                    Configure your NFC scanning preferences
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <Info className="w-5 h-5 text-blue-500 mr-3 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-blue-900 mb-1">
                          NFC Configuration
                        </h3>
                        <p className="text-sm text-blue-700">
                          NFC settings are automatically detected based on your
                          device capabilities. Mock mode is used when NFC is not
                          available.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
                      <div>
                        <h3 className="font-medium text-green-900 mb-1">
                          Current Status
                        </h3>
                        <p className="text-sm text-green-700">
                          Your device is ready for NFC scanning. All scans are
                          automatically submitted to the backend and points are
                          awarded instantly.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "info" && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    NFC Information
                  </h2>
                  <p className="text-gray-600">
                    Learn about NFC scanning and how it works
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      How NFC Scanning Works
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Hold your phone close to the NFC tag</li>
                      <li>• Wait for the vibration or notification</li>
                      <li>• Points are automatically awarded</li>
                      <li>• Scan history is saved for tracking</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Mock Mode
                    </h3>
                    <p className="text-sm text-gray-600">
                      When NFC is not supported on your device, the app
                      automatically switches to mock mode for testing purposes.
                      Mock scans simulate real NFC taps and award the same
                      points.
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      Points System
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Each scan awards 5 points</li>
                      <li>• Points are added to your total immediately</li>
                      <li>• Use points to redeem rewards</li>
                      <li>• Track your progress in the scan history</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFCTestPage;
