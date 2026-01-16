"use client";
import { useState, useEffect } from "react";
import QRCode from "qrcode";

export default function QrGenerator({ value }: { value: string }) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    QRCode.toDataURL(value, { width: 256, margin: 2, color: { dark: "#1f2937", light: "#ffffff" } })
      .then(setDataUrl);
  }, [value]);

  if (!dataUrl) return null;
  return (
    <div className="inline-flex flex-col items-center gap-2">
      <img src={dataUrl} alt="QR Code" className="rounded border" />
      <a href={dataUrl} download="qr.png" className="text-sm text-indigo-600 hover:underline">Download PNG</a>
    </div>
  );
}
