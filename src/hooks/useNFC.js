import { useState, useEffect, useCallback } from "react";
import { useConfetti } from "./useConfetti";

const useNFC = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [lastScanData, setLastScanData] = useState(null);
  const [error, setError] = useState(null);
  const { triggerCelebration, triggerPointsEarned } = useConfetti();

  // Check if NFC is supported
  useEffect(() => {
    const checkNFCSupport = () => {
      if ("NDEFReader" in window) {
        setIsSupported(true);
        setError(null);
      } else {
        setIsSupported(false);
        setError("NFC is not supported on this device or browser");
      }
    };

    checkNFCSupport();
  }, []);

  // Mock scan function for development/testing
  const mockScan = useCallback(
    async (vendorId, vendorName) => {
      setIsScanning(true);
      setError(null);

      // Simulate scanning delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockScanData = {
        vendorId,
        vendorName,
        scanId: `mock_${Date.now()}`,
        timestamp: new Date().toISOString(),
        points: 5, // Points for scanning
        isMock: true,
      };

      setLastScanData(mockScanData);
      setIsScanning(false);

      // Trigger confetti for successful scan
      triggerCelebration();

      return mockScanData;
    },
    [triggerCelebration]
  );

  // Real NFC scan function
  const realScan = useCallback(async () => {
    if (!isSupported) {
      throw new Error("NFC is not supported on this device");
    }

    setIsScanning(true);
    setError(null);

    try {
      const reader = new NDEFReader();

      // Start scanning
      await reader.scan();

      // Listen for NFC messages
      reader.onreading = (event) => {
        const message = event.message;
        const records = message.records;

        let scanData = null;

        // Process NDEF records
        for (const record of records) {
          if (record.recordType === "text") {
            const textDecoder = new TextDecoder();
            const text = textDecoder.decode(record.data);

            try {
              // Try to parse as JSON (expected format)
              const data = JSON.parse(text);
              scanData = {
                ...data,
                scanId: `nfc_${Date.now()}`,
                timestamp: new Date().toISOString(),
                points: 5, // Points for scanning
                isMock: false,
              };
            } catch (parseError) {
              // If not JSON, treat as plain text
              scanData = {
                vendorId: text,
                vendorName: "Unknown Store",
                scanId: `nfc_${Date.now()}`,
                timestamp: new Date().toISOString(),
                points: 5,
                isMock: false,
                rawData: text,
              };
            }
            break;
          }
        }

        if (scanData) {
          setLastScanData(scanData);
          triggerCelebration();
        } else {
          setError("No valid scan data found");
        }
      };

      reader.onerror = (error) => {
        setError(`NFC scan error: ${error.message}`);
        setIsScanning(false);
      };

      // Stop scanning after 30 seconds
      setTimeout(() => {
        reader.stop();
        setIsScanning(false);
      }, 30000);
    } catch (error) {
      setError(`Failed to start NFC scan: ${error.message}`);
      setIsScanning(false);
    }
  }, [isSupported, triggerCelebration]);

  // Stop scanning
  const stopScan = useCallback(() => {
    setIsScanning(false);
    setError(null);
  }, []);

  // Clear last scan data
  const clearLastScan = useCallback(() => {
    setLastScanData(null);
  }, []);

  return {
    isSupported,
    isScanning,
    lastScanData,
    error,
    mockScan,
    realScan,
    stopScan,
    clearLastScan,
  };
};

export default useNFC;
