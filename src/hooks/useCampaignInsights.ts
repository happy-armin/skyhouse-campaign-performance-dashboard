import { useState } from "react";
import type { Campaign } from "../../shared/campaign";
import type { CampaignInsightsResponse } from "../../shared/insights";

interface CampaignInsightsState {
  error: string;
  isLoading: boolean;
  summary: string;
  generateInsights: (campaigns: Campaign[]) => Promise<void>;
}

// Own the insights request here so the panel stays a simple UI component.
export function useCampaignInsights(): CampaignInsightsState {
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function generateInsights(campaigns: Campaign[]): Promise<void> {
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaigns })
      });

      const data = (await response.json().catch(() => ({}))) as Partial<CampaignInsightsResponse> & {
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.message || "Unable to generate insights.");
      }

      setSummary(data.summary || "");
    } catch (insightsError) {
      setError(insightsError instanceof Error ? insightsError.message : "Unable to generate insights.");
    } finally {
      setIsLoading(false);
    }
  }

  return { error, generateInsights, isLoading, summary };
}
