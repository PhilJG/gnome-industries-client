import React, { useState } from "react";
import useNFC from "../hooks/useNFC";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import Button from "./Button";
import LoadingSpinner from "./LoadingSpinner";
import {
  Smartphone,
  Wifi,
  WifiOff,
  CheckCircle,
  AlertCircle,
  Zap,
  Award,
  Clock,
} from "lucide-react";

const NFCScanner = ({ vendorId, vendorName, onScanComplete }) => {
  const { user, updateUser } = useAuth();
  const {
    isSupported,
    isScanning,
    lastScanData,
    error,
    mockScan,
    realScan,
    stopScan,
    clearLastScan,
  } = useNFC();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const [scanMode, setScanMode] = useState("auto"); // 'auto', 'mock', 'real'

  // Determine which scan mode to use
  const shouldUseMock =
    scanMode === "mock" || (!isSupported && scanMode === "auto");

  const handleScan = async () => {
    try {
      let scanData;

      if (shouldUseMock) {
        scanData = await mockScan(vendorId, vendorName);
      } else {
        await realScan();
        return; // Real scan is async, will be handled by the hook
      }

      if (scanData) {
        await submitScan(scanData);
      }
    } catch (err) {
      console.error("Scan error:", err);
    }
  };

  const submitScan = async (scanData) => {
    setIsSubmitting(true);

    try {
      // Submit scan to backend
      const response = await api.post("/scans", {
        vendorId: scanData.vendorId,
        scanId: scanData.scanId,
        timestamp: scanData.timestamp,
        points: scanData.points,
      });

      // Update user points
      const newPoints = (user?.points || 0) + scanData.points;
      updateUser({ points: newPoints });

      setScanSuccess(true);

      // Call completion callback
      if (onScanComplete) {
        onScanComplete({
          ...scanData,
          backendResponse: response.data,
        });
      }

      // Clear success state after 3 seconds
      setTimeout(() => {
        setScanSuccess(false);
        clearLastScan();
      }, 3000);
    } catch (err) {
      console.error("Failed to submit scan:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle real scan completion
  React.useEffect(() => {
    if (lastScanData && !shouldUseMock) {
      submitScan(lastScanData);
    }
  }, [lastScanData, shouldUseMock]);

  const getScanButtonText = () => {
    if (isSubmitting) return "Processing...";
    if (scanSuccess) return "Scan Successful!";
    if (isScanning) return "Scanning...";
    if (shouldUseMock) return "Mock Scan";
    return "Start NFC Scan";
  };

  const getScanButtonIcon = () => {
    if (isSubmitting) return <LoadingSpinner size="sm" />;
    if (scanSuccess) return <CheckCircle className="w-4 h-4" />;
    if (isScanning) return <Clock className="w-4 h-4" />;
    if (shouldUseMock) return <Zap className="w-4 h-4" />;
    return <Smartphone className="w-4 h-4" />;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="text-center mb-6">
        <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
          <Smartphone className="w-8 h-8 text-primary-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">NFC Scan</h3>
        <p className="text-gray-600">
          {shouldUseMock
            ? "Mock scan for testing (simulates NFC tap)"
            : "Tap your phone to the NFC tag to earn points"}
        </p>
      </div>

      {/* NFC Support Status */}
      <div className="mb-6">
        <div className="flex items-center justify-center space-x-2 mb-2">
          {isSupported ? (
            <>
              <Wifi className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-green-700">
                NFC Supported
              </span>
            </>
          ) : (
            <>
              <WifiOff className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-orange-700">
                Using Mock Mode
              </span>
            </>
          )}
        </div>

        {/* Mode Toggle (only show if NFC is supported) */}
        {isSupported && (
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => setScanMode("real")}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                scanMode === "real"
                  ? "bg-primary-100 text-primary-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Real NFC
            </button>
            <button
              onClick={() => setScanMode("mock")}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                scanMode === "mock"
                  ? "bg-primary-100 text-primary-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Mock Scan
            </button>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
            <span className="text-sm text-red-700">{error}</span>
          </div>
        </div>
      )}

      {/* Success Display */}
      {scanSuccess && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-center">
            <Award className="w-4 h-4 text-green-500 mr-2" />
            <span className="text-sm font-medium text-green-700">
              +5 Points Earned!
            </span>
          </div>
        </div>
      )}

      {/* Scan Button */}
      <div className="space-y-4">
        <Button
          onClick={handleScan}
          disabled={isScanning || isSubmitting || scanSuccess}
          loading={isScanning || isSubmitting}
          className="w-full flex items-center justify-center space-x-2"
          size="lg"
        >
          {getScanButtonIcon()}
          <span>{getScanButtonText()}</span>
        </Button>

        {/* Stop Scan Button (only for real NFC) */}
        {isScanning && !shouldUseMock && (
          <Button onClick={stopScan} variant="outline" className="w-full">
            Stop Scanning
          </Button>
        )}

        {/* Instructions */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            {shouldUseMock
              ? "Mock scan simulates a real NFC tap for testing"
              : "Hold your phone close to the NFC tag until you feel a vibration"}
          </p>
        </div>
      </div>

      {/* Last Scan Data (for debugging) */}
      {lastScanData && process.env.NODE_ENV === "development" && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Last Scan Data:
          </h4>
          <pre className="text-xs text-gray-600 overflow-auto">
            {JSON.stringify(lastScanData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default NFCScanner;
