import type { ReactNode } from "react";
import { Info } from "lucide-react";

interface HelpTooltipProps {
  label: string;
  children: ReactNode;
}

// A custom tooltip keeps the UI consistent and avoids browser-default title bubbles.
export function HelpTooltip({ label, children }: HelpTooltipProps) {
  return (
    <span className="help-tooltip">
      <button className="help-trigger" type="button" aria-label={label}>
        <Info size={16} />
      </button>
      <span className="tooltip-panel" role="tooltip">
        {children}
      </span>
    </span>
  );
}
