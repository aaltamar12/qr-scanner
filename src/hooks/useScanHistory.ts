"use client";
const STORAGE_KEY = "qr_scan_history";
const MAX_ENTRIES = 50;

export function useScanHistory() {
  function load(): string[] {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"); } catch { return []; }
  }

  function push(result: string): string[] {
    const history = load().filter((h) => h !== result); // dedup
    const updated = [...history, result].slice(-MAX_ENTRIES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }

  function clear(): void { localStorage.removeItem(STORAGE_KEY); }

  return { load, push, clear };
}
