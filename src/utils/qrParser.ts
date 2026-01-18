export type QrPayloadType = "url" | "email" | "phone" | "wifi" | "vcard" | "text";
export function detectPayloadType(raw: string): QrPayloadType {
  if (/^https?:\/\//i.test(raw)) return "url";
  if (/^mailto:/i.test(raw)) return "email";
  if (/^tel:/i.test(raw)) return "phone";
  if (/^WIFI:/i.test(raw)) return "wifi";
  if (/^BEGIN:VCARD/i.test(raw)) return "vcard";
  return "text";
}
export function parseWifi(raw: string): { ssid: string; password: string; auth: string } | null {
  const ssid = raw.match(/S:([^;]+)/)?.[1];
  const password = raw.match(/P:([^;]+)/)?.[1];
  const auth = raw.match(/T:([^;]+)/)?.[1] ?? "WPA";
  return ssid ? { ssid, password: password ?? "", auth } : null;
}
