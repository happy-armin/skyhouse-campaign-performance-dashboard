import type { Campaign, CampaignStatus, CampaignSummary, CsvCampaignRow } from "../../shared/campaign";

// Bad numbers should not break the dashboard. Treat them as zero and flag issues downstream.
export function parseNumber(value: string | undefined): number {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

// The row color rules are part of the product requirements.
export function getCampaignStatus(roas: number): CampaignStatus {
  if (roas >= 3) return "good";
  if (roas >= 1.5) return "warning";
  return "poor";
}

// Convert one raw CSV row into the shape the UI can render directly.
export function toCampaign(row: CsvCampaignRow): Campaign {
  const spend = parseNumber(row.spend);
  const revenue = parseNumber(row.revenue);
  const conversions = parseNumber(row.conversions);
  const roas = spend > 0 ? revenue / spend : 0;
  const cpa = conversions > 0 ? spend / conversions : 0;

  return {
    id: row.campaign_id || "Unknown",
    name: row.campaign_name || "Unnamed campaign",
    platform: row.platform || "Unknown",
    spend,
    revenue,
    conversions,
    roas,
    cpa,
    status: getCampaignStatus(roas),
    hasDataIssue: spend <= 0 || conversions <= 0
  };
}

// Overall ROAS uses total revenue divided by total spend, not the average of row ROAS values.
export function summarizeCampaigns(campaigns: Campaign[]): CampaignSummary {
  const totals = campaigns.reduce(
    (sum, campaign) => ({
      spend: sum.spend + campaign.spend,
      revenue: sum.revenue + campaign.revenue,
      conversions: sum.conversions + campaign.conversions
    }),
    { spend: 0, revenue: 0, conversions: 0 }
  );

  return {
    ...totals,
    roas: totals.spend > 0 ? totals.revenue / totals.spend : 0
  };
}
