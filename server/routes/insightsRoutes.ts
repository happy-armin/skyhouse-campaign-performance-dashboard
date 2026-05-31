import { Router } from "express";
import type { CampaignInsightsRequest } from "../../shared/insights";
import { generateCampaignInsights } from "../services/insightsService";

export const insightsRouter = Router();

insightsRouter.post("/", async (req, res) => {
  try {
    const { campaigns } = req.body as CampaignInsightsRequest;

    if (!Array.isArray(campaigns) || campaigns.length === 0) {
      res.status(400).json({ message: "Campaign data is required for insights." });
      return;
    }

    const summary = await generateCampaignInsights(campaigns);
    res.json({ summary });
  } catch (error) {
    const status = getErrorStatus(error);
    res.status(status).json({
      message: getErrorMessage(error),
      detail: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

function getErrorStatus(error: unknown): number {
  if (error instanceof Error && error.message.includes("OPENAI_API_KEY")) return 401;

  const status = typeof error === "object" && error !== null && "status" in error ? Number(error.status) : 500;
  if (status === 429) return 429;
  if (status >= 400 && status < 500) return 400;
  return 500;
}

function getErrorMessage(error: unknown): string {
  const status = typeof error === "object" && error !== null && "status" in error ? Number(error.status) : 0;

  if (error instanceof Error && error.message.includes("OPENAI_API_KEY")) {
    return "OpenAI API key is not configured.";
  }

  if (status === 429) {
    return "OpenAI rate limit reached. Please wait a moment and try again.";
  }

  return "Unable to generate campaign insights right now.";
}
