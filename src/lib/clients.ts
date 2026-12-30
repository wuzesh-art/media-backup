const desktop = "https://github.com/wuzesh-art/DownloadxAI_Releases/releases";
const android = "https://github.com/wuzesh-art/DownloadxAI_Android_Releases/releases";

export const latestDesktop = desktop + "/latest";
export const latestAndroid = android + "/latest";

const desktopVersion = "1.6.12";
const androidVersion = "1.5.0";

const packages = [
  {
    platform: "Windows",
    system: "Windows 10+",
    architecture: "64-bit (x64)",
    file: `downloadxAI-Setup-${desktopVersion}.exe`,
    bytes: 87369560,
    sha256: "011087ad5d543223701d02bf9d6a72068d1693caf6ed6264f0ef6be01b8998c7",
  },
  {
    platform: "macOS",
    system: "macOS 10.15+",
    architecture: "Apple Silicon (ARM64)",
    file: `downloadxAI-${desktopVersion}-arm64.dmg`,
    bytes: 110818315,
    sha256: "8425bdbb8440b5b08262cd3cb46135231bee4b84cca9dec2e5c9f37e1b7a42da",
  },
  {
    platform: "macOS",
    system: "macOS 10.15+",
    architecture: "Intel (x64)",
    file: `downloadxAI-${desktopVersion}-x64.dmg`,
    bytes: 115440099,
    sha256: "c93673d1ed25b8140a685588bc92076d4251aed5c5763e646836d4dea4982b9c",
  },
  {
    platform: "Android",
    system: "Android 8.0+",
    architecture: "ARM64 (arm64-v8a)",
    file: `downloadxAI-${androidVersion}-arm64-v8a.apk`,
    bytes: 52413569,
    sha256: "8efe055cbeb1a5825f22c640b6eae04262369a77b0d0bc6ca29a25ea333df2a9",
  },
  {
    platform: "Android",
    system: "Android 8.0+",
    architecture: "ARMv7 (armeabi-v7a)",
    file: `downloadxAI-${androidVersion}-armeabi-v7a.apk`,
    bytes: 29338537,
    sha256: "d32deaf21a1cac5aee65b867a82a7fdacb1f71c9fa81c9c288e27d3d03cc74ea",
  },
] as const;

export const clients = packages.map(pkg => {
  const mobile = pkg.platform === "Android";
  const version = mobile ? androidVersion : desktopVersion;
  const releases = mobile ? android : desktop;
  return {
    ...pkg,
    version,
    versionCode: mobile ? 12 : undefined,
    url: `${releases}/download/v${version}/${pkg.file}`,
  };
});

export const platforms = clients.filter((client, index) =>
  clients.findIndex(item => item.platform === client.platform) === index
);
