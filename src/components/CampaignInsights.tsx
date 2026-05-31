import { AlertTriangle, Lightbulb, Sparkles, TrendingUp } from "lucide-react";
import type { Campaign } from "../../shared/campaign";

interface CampaignInsightsProps {
  campaigns: Campaign[];
  error: string;
  isLoading: boolean;
  summary: string;
  onGenerate: (campaigns: Campaign[]) => void;
}

interface InsightSection {
  title: string;
  text: string;
  tone: "good" | "warning" | "action";
  icon: typeof TrendingUp;
}

function splitSummarySentences(summary: string): string[] {
  const normalized = summary.replace(/\s+/g, " ").trim();
  const sentencePattern = /.+?(?:[.!?](?=\s+[A-Z])|[.!?]$|$)/g;
  return (normalized.match(sentencePattern) ?? [normalized]).map((sentence) => sentence.trim()).filter(Boolean);
}

// The prompt asks for a short prose summary, so the UI maps full sentences to the three cards.
function buildInsightSections(summary: string): InsightSection[] {
  const sentences = splitSummarySentences(summary);
  const topPerformers = sentences[0] ?? summary;
  const underperformers = sentences[1] ?? sentences[0] ?? summary;
  const action = sentences.at(-1) ?? summary;

  return [
    {
      title: "Top Performers",
      text: topPerformers || "Review the generated summary for the strongest campaigns and channels.",
      tone: "good",
      icon: TrendingUp
    },
    {
      title: "Needs Attention",
      text: underperformers || "Review campaigns with low ROAS or high CPA before increasing spend.",
      tone: "warning",
      icon: AlertTriangle
    },
    {
      title: "Suggested Action",
      text: action || summary,
      tone: "action",
      icon: Lightbulb
    }
  ];
}

// This panel is intentionally compact; the API does the heavy lifting and returns plain English.
export function CampaignInsights({ campaigns, error, isLoading, summary, onGenerate }: CampaignInsightsProps) {
  const sections = summary ? buildInsightSections(summary) : [];

  return (
    <section className="insights-card" aria-label="Campaign insights">
      <div>
        <h2>Campaign Insights</h2>
        <p>Generate a concise OpenAI summary across the loaded campaign data.</p>
      </div>
      <button
        className="insights-button"
        type="button"
        disabled={isLoading || campaigns.length === 0}
        onClick={() => onGenerate(campaigns)}
      >
        <Sparkles size={17} />
        {isLoading ? "Generating..." : "Campaign Insights"}
      </button>
      {(summary || error || isLoading) && (
        <div className={`insights-result ${error ? "error" : ""}`}>
          {isLoading && "Asking OpenAI to review performance..."}
          {!isLoading && error && error}
          {!isLoading && !error && summary && (
            <>
              <div className="insights-grid">
                {sections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <article className={`insight-tile ${section.tone}`} key={section.title}>
                      <span className="insight-icon">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3>{section.title}</h3>
                        <p>{section.text}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
              <details className="insights-raw">
                <summary>Full OpenAI summary</summary>
                <p>{summary}</p>
              </details>
            </>
          )}
        </div>
      )}
    </section>
  );
}
