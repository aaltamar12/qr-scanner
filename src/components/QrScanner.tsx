"use client";
import { useState, useCallback } from "react";
import { useQrScanner, type QrResult } from "@/hooks/useQrScanner";

export default function QrScanner() {
  const [results, setResults] = useState<QrResult[]>([]);
  const [lastScan, setLastScan] = useState<string | null>(null);

  const handleScan = useCallback((result: QrResult) => {
    if (result.text === lastScan) return; // debounce duplicate scans
    setLastScan(result.text);
    setResults((prev) => [result, ...prev.slice(0, 9)]);
    setTimeout(() => setLastScan(null), 2000);
  }, [lastScan]);

  const { isScanning, error, start, stop } = useQrScanner("qr-reader", handleScan);

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      <h1 className="text-xl font-bold">QR Scanner</h1>
      <div id="qr-reader" className="w-full rounded-xl overflow-hidden border" />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="flex gap-2">
        <button onClick={start} disabled={isScanning} className="flex-1 bg-indigo-600 text-white py-2 rounded disabled:opacity-50">
          {isScanning ? "Scanning…" : "Start"}
        </button>
        <button onClick={stop} disabled={!isScanning} className="flex-1 bg-gray-200 py-2 rounded disabled:opacity-50">Stop</button>
      </div>
      <ul className="space-y-2">
        {results.map((r, i) => (
          <li key={i} className="p-2 bg-gray-50 rounded text-sm">
            <span className="font-mono break-all">{r.text}</span>
            <span className="text-xs text-gray-400 ml-2">{r.format}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
