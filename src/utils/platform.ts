interface PlatformDetails {
  label: string;
  mark: string;
}

const knownPlatforms: Record<string, PlatformDetails> = {
  facebook: { label: "Facebook", mark: "f" },
  instagram: { label: "Instagram", mark: "IG" },
  google: { label: "Google", mark: "G" },
  tiktok: { label: "TikTok", mark: "TT" }
};

// Keep platform display logic out of the table so new channels are easy to add.
export function getPlatformDetails(platform: string): PlatformDetails {
  const key = platform.toLowerCase();
  return knownPlatforms[key] ?? { label: platform || "Unknown", mark: (platform || "?").charAt(0) };
}
