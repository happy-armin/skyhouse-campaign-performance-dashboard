import type { Campaign } from "./campaign";

export interface CampaignInsightsRequest {
  campaigns: Campaign[];
}

export interface CampaignInsightsResponse {
  summary: string;
}
