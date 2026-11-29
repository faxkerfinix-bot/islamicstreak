import { describe, it, expect } from "vitest";
import { dailyProgress, netBalance, safeHttpUrl, type PrayerLog, type Transaction } from "./domain";
describe("domain helpers", () => {
  it("counts completed prayers", () => {
    const logs: PrayerLog = { "2026-01-01": { Subuh: true, Zuhur: true, Asar: false } };
    expect(dailyProgress(logs, "2026-01-01")).toBe(2);
  });
  it("calculates recorded net balance", () => {
    const tx: Transaction[] = [
      { id:"1", type:"income", amount:100, category:"", date:"", note:"" },
      { id:"2", type:"expense", amount:30, category:"", date:"", note:"" }
    ];
    expect(netBalance(tx)).toBe(70);
  });
  it("accepts HTTPS only", () => {
    expect(safeHttpUrl("https://example.com")).toContain("https://");
    expect(safeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpUrl("http://example.com")).toBeNull();
  });
});
