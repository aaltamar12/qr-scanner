export interface BarcodeDetectorInfo {
  nativeSupported: boolean;
  supportedFormats: string[];
}

export async function getBarcodeDetectorInfo(): Promise<BarcodeDetectorInfo> {
  if (typeof window === "undefined" || !("BarcodeDetector" in window)) {
    return { nativeSupported: false, supportedFormats: [] };
  }

  try {
    // @ts-expect-error BarcodeDetector not yet in all TS lib.dom versions
    const formats: string[] = await BarcodeDetector.getSupportedFormats();
    return { nativeSupported: true, supportedFormats: formats };
  } catch {
    return { nativeSupported: false, supportedFormats: [] };
  }
}

export function isCameraAvailable(): boolean {
  return (
    typeof navigator !== "undefined" &&
    "mediaDevices" in navigator &&
    typeof navigator.mediaDevices.getUserMedia === "function"
  );
}
