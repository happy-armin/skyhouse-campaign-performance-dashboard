import { readFile } from "node:fs/promises";
import type { CampaignPayload } from "../../shared/campaign";
import { DATA_PATH } from "../config/paths";
import { parseCsv } from "../utils/csv";
import { summarizeCampaigns, toCampaign } from "./campaignMetrics";

// Build the API response from any CSV string, whether it came from disk or an upload.
export function buildCampaignPayload(csv: string): CampaignPayload {
  const campaigns = parseCsv(csv).map(toCampaign);
  return {
    campaigns,
    summary: summarizeCampaigns(campaigns)
  };
}

// Keep the file read in one place so routes do not know where sample data lives.
export async function loadSampleCampaigns(): Promise<CampaignPayload> {
  const csv = await readFile(DATA_PATH, "utf8");
  return buildCampaignPayload(csv);
}
