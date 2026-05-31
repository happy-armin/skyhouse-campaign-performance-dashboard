import { useEffect, useState } from "react";
import type { CampaignPayload } from "../../shared/campaign";

const emptyPayload: CampaignPayload = {
  campaigns: [],
  summary: { spend: 0, revenue: 0, conversions: 0, roas: 0 }
};

interface CampaignDataState extends CampaignPayload {
  error: string;
  isLoading: boolean;
  loadCsv: (csv: string) => Promise<void>;
}

// Own all server traffic here so components can stay focused on rendering and interaction.
export function useCampaignData(onDataChange: () => void): CampaignDataState {
  const [payload, setPayload] = useState<CampaignPayload>(emptyPayload);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function applyPayload(response: Response): Promise<void> {
    if (!response.ok) {
      const details = await response.json().catch(() => ({}));
      throw new Error(details.message || "The campaign API returned an error.");
    }

    setPayload(await response.json());
    onDataChange();
  }

  useEffect(() => {
    async function loadSampleData(): Promise<void> {
      try {
        await applyPayload(await fetch("/api/campaigns"));
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to load campaign data.");
      } finally {
        setIsLoading(false);
      }
    }

    loadSampleData();
  }, []);

  async function loadCsv(csv: string): Promise<void> {
    setError("");
    await applyPayload(
      await fetch("/api/campaigns/preview", {
        method: "POST",
        headers: { "Content-Type": "text/csv" },
        body: csv
      })
    );
  }

  return { ...payload, error, isLoading, loadCsv };
}
