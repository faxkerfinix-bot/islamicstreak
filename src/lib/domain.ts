export type PrayerName = "Subuh" | "Zuhur" | "Asar" | "Magrib" | "Isya";
export const PRAYERS: PrayerName[] = ["Subuh", "Zuhur", "Asar", "Magrib", "Isya"];
export type PrayerLog = Record<string, Partial<Record<PrayerName, boolean>>>;
export type Transaction = { id: string; type: "income" | "expense"; amount: number; category: string; date: string; note: string };
export function dailyProgress(log: PrayerLog, date: string): number {
  return PRAYERS.filter(p => log[date]?.[p] === true).length;
}
export function netBalance(items: Transaction[]): number {
  return items.reduce((sum, t) => sum + (t.type === "income" ? t.amount : -t.amount), 0);
}
export function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : null;
  } catch { return null; }
}
