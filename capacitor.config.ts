import type { CapacitorConfig } from "@capacitor/cli";
const config: CapacitorConfig = {
  appId: "id.islamicstreak.app",
  appName: "Islamic Streak",
  webDir: "dist",
  bundledWebRuntime: false,
  android: { allowMixedContent: false }
};
export default config;
