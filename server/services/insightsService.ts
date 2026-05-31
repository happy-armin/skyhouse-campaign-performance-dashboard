import type { Campaign } from "../../shared/campaign";
import { getOpenAIClient } from "./openaiClient";

const insightsModel = process.env.OPENAI_MODEL || "gpt-5.2";

interface CampaignSnapshot {
  id: string;
  name: string;
  platform: string;
  spend: number;
  revenue: number;
  conversions: number;
  roas: number;
  cpa: number;
  status: string;
}

function rankByRoas(campaigns: Campaign[], direction: "best" | "worst"): Campaign[] {
  return [...campaigns].sort((a, b) => (direction === "best" ? b.roas - a.roas : a.roas - b.roas));
}

// Keep the prompt compact. Sending all 100 rows is unnecessary for a short executive summary.
function buildCampaignSnapshot(campaigns: Campaign[]): CampaignSnapshot[] {
  const notable = new Map<string, Campaign>();

  for (const campaign of rankByRoas(campaigns, "best").slice(0, 6)) {
    notable.set(campaign.id, campaign);
  }

  for (const campaign of rankByRoas(campaigns, "worst").slice(0, 6)) {
    notable.set(campaign.id, campaign);
  }

  for (const campaign of [...campaigns].sort((a, b) => b.spend - a.spend).slice(0, 4)) {
    notable.set(campaign.id, campaign);
  }

  return [...notable.values()].map((campaign) => ({
    id: campaign.id,
    name: campaign.name,
    platform: campaign.platform,
    spend: Number(campaign.spend.toFixed(2)),
    revenue: Number(campaign.revenue.toFixed(2)),
    conversions: campaign.conversions,
    roas: Number(campaign.roas.toFixed(2)),
    cpa: Number(campaign.cpa.toFixed(2)),
    status: campaign.status
  }));
}

function buildInsightsPrompt(campaigns: Campaign[]): string {
  const snapshot = buildCampaignSnapshot(campaigns);

  return JSON.stringify(
    {
      instruction: "Summarize campaign performance in 2-3 plain-English sentences.",
      rules: [
        "Mention campaigns or platforms that are performing well.",
        "Mention campaigns that are underperforming.",
        "Include one practical suggested action.",
        "Do not use markdown bullets.",
        "Be concise and specific."
      ],
      totalCampaigns: campaigns.length,
      campaigns: snapshot
    },
    null,
    2
  );
}

// Call OpenAI from the server only, so the browser never receives the API key.
export async function generateCampaignInsights(campaigns: Campaign[]): Promise<string> {
  if (campaigns.length === 0) {
    throw new Error("No campaign data was provided.");
  }

  const client = getOpenAIClient();
  const response = await client.responses.create({
    model: insightsModel,
    instructions:
      "You are a performance marketing analyst. Return only a 2-3 sentence summary with one suggested action.",
    input: buildInsightsPrompt(campaigns),
    max_output_tokens: 180
  });

  return response.output_text.trim();
}
