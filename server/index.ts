import "dotenv/config";
import express from "express";
import path from "node:path";
import { CLIENT_DIST_PATH } from "./config/paths";
import { campaignRouter } from "./routes/campaignRoutes";
import { insightsRouter } from "./routes/insightsRoutes";

const app = express();
const port = process.env.PORT || 3001;

// Upload previews post raw CSV text, so Express should not try to parse it as JSON.
app.use(express.text({ type: ["text/*", "application/csv"], limit: "1mb" }));
app.use(express.json({ limit: "1mb" }));

app.use("/api/campaigns", campaignRouter);
app.use("/api/insights", insightsRouter);

// In production mode the same Express process serves the compiled React app.
app.use(express.static(CLIENT_DIST_PATH));
app.get(/^\/(?!api).*/, (_req, res) => {
  res.sendFile(path.join(CLIENT_DIST_PATH, "index.html"));
});

app.listen(port, () => {
  console.log(`Campaign API listening on http://localhost:${port}`);
});
