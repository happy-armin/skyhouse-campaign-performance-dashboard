import { getPlatformDetails } from "../utils/platform";

interface PlatformBadgeProps {
  platform: string;
}

// Platform badges keep the table scan-friendly without depending on external logo assets.
export function PlatformBadge({ platform }: PlatformBadgeProps) {
  const details = getPlatformDetails(platform);

  return (
    <span className={`platform platform-${details.label.toLowerCase()}`}>
      <span className="platform-mark">{details.mark}</span>
      <strong>{details.label}</strong>
    </span>
  );
}
