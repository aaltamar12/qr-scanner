# qr-scanner

Demonstrates QR code scanning via html5-qrcode (wraps the BarcodeDetector / MediaDevices APIs), code generation, and scan history with deduplication.

## Web APIs Used

| API | Chrome | Firefox | Safari | Edge |
|-----|--------|---------|--------|------|
| BarcodeDetector | 83+ | ❌ (polyfilled) | 17+ | 83+ |
| MediaDevices.getUserMedia | 53+ | 36+ | 11+ | 12+ |
| Canvas API (QR gen) | All | All | All | All |
| localStorage | All | All | All | All |

## How to Run

```bash
npm install
npm run dev   # http://localhost:3000
```

Grant camera permission. Point at any QR code. Generated codes can be downloaded as PNG.
