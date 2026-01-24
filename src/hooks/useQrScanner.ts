"use client";
import { useEffect, useRef, useCallback, useState } from "react";

export interface QrResult {
  text: string;
  format: string;
  timestamp: Date;
}

export function useQrScanner(elementId: string, onScan: (result: QrResult) => void) {
  const scannerRef = useRef<unknown>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(async () => {
    const { Html5Qrcode } = await import("html5-qrcode");
    try {
      const scanner = new Html5Qrcode(elementId);
      scannerRef.current = scanner;
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText, result) => {
          onScan({ text: decodedText, format: result.result.format?.formatName ?? "unknown", timestamp: new Date() });
        },
        undefined
      );
      setIsScanning(true);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }, [elementId, onScan]);

  const stop = useCallback(async () => {
    const scanner = scannerRef.current as { stop: () => Promise<void> } | null;
    if (scanner) {
      await scanner.stop();
      scannerRef.current = null;
      setIsScanning(false);
    }
  }, []);

  useEffect(() => { return () => { stop(); }; }, [stop]);

  return { isScanning, error, start, stop };
}


/**
 * Android Chrome camera constraint fix:
 * Passing { facingMode: "environment" } as a bare string causes
 * OverconstrainedError on some Android devices with a single camera.
 * Use the ideal/exact object form so the browser degrades gracefully.
 */
export const ANDROID_SAFE_CAMERA_CONSTRAINTS: MediaStreamConstraints = {
  video: {
    facingMode: { ideal: "environment" },
    width: { ideal: 1280 },
    height: { ideal: 720 },
  },
  audio: false,
};
