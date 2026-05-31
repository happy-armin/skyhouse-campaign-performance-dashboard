import { DollarSign, Target, TrendingUp } from "lucide-react";
import type { CampaignSummary } from "../../shared/campaign";
import { formatCurrency, formatRoas } from "../utils/formatters";
import { MetricCard } from "./MetricCard";

interface SummaryCardsProps {
  campaignCount: number;
  summary: CampaignSummary;
}

// Keep the metric card definitions together so the dashboard summary reads as one block.
export function SummaryCards({ campaignCount, summary }: SummaryCardsProps) {
  return (
    <section className="metric-grid" aria-label="Performance summary">
      <MetricCard
        icon={<DollarSign size={38} />}
        note={`Across ${campaignCount} campaigns`}
        title="Total Spend"
        tone="blue"
        value={summary.spend}
        formatter={formatCurrency}
      />
      <MetricCard
        icon={<TrendingUp size={38} />}
        note={`Across ${campaignCount} campaigns`}
        title="Total Revenue"
        tone="green"
        value={summary.revenue}
        formatter={formatCurrency}
      />
      <MetricCard
        icon={<Target size={38} />}
        note="Revenue / Spend"
        title="Overall ROAS"
        tone="purple"
        value={summary.roas}
        formatter={formatRoas}
      />
    </section>
  );
}
