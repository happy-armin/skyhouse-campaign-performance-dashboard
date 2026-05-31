export type CampaignStatus = "good" | "warning" | "poor";

export type CsvCampaignRow = Record<string, string>;

export interface Campaign {
  id: string;
  name: string;
  platform: string;
  spend: number;
  revenue: number;
  conversions: number;
  roas: number;
  cpa: number;
  status: CampaignStatus;
  hasDataIssue: boolean;
}

export interface CampaignSummary {
  spend: number;
  revenue: number;
  conversions: number;
  roas: number;
}

export interface CampaignPayload {
  campaigns: Campaign[];
  summary: CampaignSummary;
}
