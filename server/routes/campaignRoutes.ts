import { Router } from "express";
import { buildCampaignPayload, loadSampleCampaigns } from "../services/campaignService";

export const campaignRouter = Router();

campaignRouter.get("/", async (_req, res) => {
  try {
    res.json(await loadSampleCampaigns());
  } catch (error) {
    res.status(500).json({
      message: "Unable to load campaign data",
      detail: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

campaignRouter.post("/preview", (req, res) => {
  try {
    const csv = typeof req.body === "string" ? req.body : "";

    if (!csv.trim()) {
      res.status(400).json({ message: "Uploaded CSV is empty." });
      return;
    }

    res.json(buildCampaignPayload(csv));
  } catch (error) {
    res.status(400).json({
      message: "Unable to parse uploaded CSV",
      detail: error instanceof Error ? error.message : "Unknown error"
    });
  }
});
