import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Campaign } from "../../shared/campaign";
import { formatCurrency, formatRoas } from "../utils/formatters";

interface RevenueChartProps {
  campaigns: Campaign[];
  rangeLabel: string;
}

const chartWindowSize = 10;
const tickCount = 7;

// Keep the chart readable by paging large table pages into groups of ten bars.
export function RevenueChart({ campaigns, rangeLabel }: RevenueChartProps) {
  const [chartPage, setChartPage] = useState(1);
  const chartPageCount = Math.max(1, Math.ceil(campaigns.length / chartWindowSize));
  const safeChartPage = Math.min(chartPage, chartPageCount);
  const chartStart = (safeChartPage - 1) * chartWindowSize;
  const chartEnd = Math.min(chartStart + chartWindowSize, campaigns.length);
  const chartCampaigns = campaigns.slice(chartStart, chartEnd);
  const maxRevenue = Math.max(...chartCampaigns.map((campaign) => campaign.revenue), 30000);
  const topTick = Math.ceil(maxRevenue / 5000) * 5000;
  const step = topTick / (tickCount - 1);
  const ticks = Array.from({ length: tickCount }, (_value, index) => Math.round(topTick - step * index));
  const chartRangeLabel =
    campaigns.length === 0
      ? "No campaigns"
      : campaigns.length > chartWindowSize
        ? `${rangeLabel} / chart ${chartStart + 1}-${chartEnd}`
        : rangeLabel;

  useEffect(() => {
    setChartPage(1);
  }, [campaigns.length, rangeLabel]);

  return (
    <section className="chart-card" aria-label="Revenue by campaign">
      <div className="chart-header">
        <strong>Revenue by Campaign</strong>
        <div className="chart-actions">
          <span>{chartRangeLabel}</span>
          {campaigns.length > chartWindowSize && (
            <div className="chart-pager" aria-label="Chart pagination">
              <button
                className="icon-button"
                type="button"
                disabled={safeChartPage === 1}
                onClick={() => setChartPage((page) => Math.max(1, page - 1))}
              >
                <ChevronLeft size={16} />
              </button>
              <span>
                {safeChartPage}/{chartPageCount}
              </span>
              <button
                className="icon-button"
                type="button"
                disabled={safeChartPage === chartPageCount}
                onClick={() => setChartPage((page) => Math.min(chartPageCount, page + 1))}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="chart-wrap">
        <div className="chart-axis">
          {ticks.map((tick, index) => (
            <span key={tick} style={{ top: `${(index / (ticks.length - 1)) * 100}%` }}>
              {tick === 0 ? "$0" : `$${Math.round(tick / 1000)}K`}
            </span>
          ))}
        </div>
        <div className="chart-plot">
          {ticks.map((tick, index) => (
            <div className="grid-line" key={tick} style={{ top: `${(index / (ticks.length - 1)) * 100}%` }} />
          ))}
          <div
            className="bars"
            style={{ gridTemplateColumns: `repeat(${Math.max(chartCampaigns.length, 1)}, minmax(86px, 1fr))` }}
          >
            {chartCampaigns.map((campaign) => (
              <div
                className="bar-column"
                key={campaign.id}
                style={{ "--bar-height": `${topTick ? (campaign.revenue / topTick) * 100 : 0}%` } as CSSProperties}
              >
                <span className="bar-amount">{formatCurrency(campaign.revenue)}</span>
                <div className="bar" />
                <span className="bar-name">{campaign.name}</span>
                <span className="chart-tooltip" role="tooltip">
                  <strong>{campaign.name}</strong>
                  <span>
                    {campaign.id} / {campaign.platform}
                  </span>
                  <span>Spend: {formatCurrency(campaign.spend)}</span>
                  <span>Revenue: {formatCurrency(campaign.revenue)}</span>
                  <span>Conversions: {campaign.conversions.toLocaleString()}</span>
                  <span>
                    ROAS: {formatRoas(campaign.roas)} / CPA: {formatCurrency(campaign.cpa)}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {campaigns.length > chartWindowSize && (
        <p className="chart-note">Chart is paged in groups of 10 from the current table page.</p>
      )}
    </section>
  );
}
