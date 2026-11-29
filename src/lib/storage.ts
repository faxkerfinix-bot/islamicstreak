const PREFIX = "islamic_streak:";
export function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as { schemaVersion?: number; data?: T };
    if (parsed.schemaVersion !== 1 || !("data" in parsed)) return fallback;
    return parsed.data as T;
  } catch {
    return fallback;
  }
}
export function writeStore<T>(key: string, data: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ schemaVersion: 1, data }));
  } catch {
    throw new Error("Penyimpanan perangkat penuh atau tidak tersedia. Ekspor/cadangkan data lalu coba lagi.");
  }
}
export function removeStore(key: string): void { localStorage.removeItem(PREFIX + key); }
