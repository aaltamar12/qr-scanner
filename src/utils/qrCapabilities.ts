export interface QrCapabilities {
  cameraAvailable: boolean;
  multipleCameras: boolean;
  nativeBarcodeDetector: boolean;
  facingModeSupported: boolean;
  torchSupported: boolean;
}

export async function detectQrCapabilities(): Promise<QrCapabilities> {
  if (typeof navigator === "undefined" || !("mediaDevices" in navigator)) {
    return {
      cameraAvailable: false,
      multipleCameras: false,
      nativeBarcodeDetector: false,
      facingModeSupported: false,
      torchSupported: false,
    };
  }

  let videoDevices: MediaDeviceInfo[] = [];
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    videoDevices = devices.filter((d) => d.kind === "videoinput");
  } catch {
    // enumerateDevices may throw before permission is granted
  }

  return {
    cameraAvailable: videoDevices.length > 0,
    multipleCameras: videoDevices.length > 1,
    nativeBarcodeDetector: "BarcodeDetector" in window,
    facingModeSupported: videoDevices.length > 0,
    torchSupported: typeof window !== "undefined" && "ImageCapture" in window,
  };
}
