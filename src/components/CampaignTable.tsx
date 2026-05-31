import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Campaign } from "../../shared/campaign";
import { formatCurrency, formatRoas } from "../utils/formatters";
import { HelpTooltip } from "./HelpTooltip";
import { PlatformBadge } from "./PlatformBadge";

interface CampaignTableProps {
  campaigns: Campaign[];
  currentPage: number;
  pageRangeLabel: string;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const pageSizeOptions = [5, 10, 25, 50, 100];

// Table rendering is intentionally dumb: App decides which page of campaigns to pass in.
export function CampaignTable({
  campaigns,
  currentPage,
  pageRangeLabel,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange
}: CampaignTableProps) {
  return (
    <section className="table-card" aria-label="Campaign performance table">
      <div className="table-toolbar">
        <div>
          <strong>Campaigns</strong>
          <span>{pageRangeLabel}</span>
        </div>
        <label>
          Show
          <select value={pageSize} onChange={(event) => onPageSizeChange(Number(event.target.value))}>
            {pageSizeOptions.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Platform</th>
            <th>Spend</th>
            <th>Revenue</th>
            <th>Conversions</th>
            <th>
              ROAS
              <HelpTooltip label="ROAS help">Return on ad spend. Calculated as revenue divided by spend.</HelpTooltip>
            </th>
            <th>
              CPA
              <HelpTooltip label="CPA help">Cost per acquisition. Calculated as spend divided by conversions.</HelpTooltip>
            </th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr className={`status-${campaign.status}`} key={campaign.id}>
              <td>{campaign.id}</td>
              <td>{campaign.name}</td>
              <td>
                <PlatformBadge platform={campaign.platform} />
              </td>
              <td>{formatCurrency(campaign.spend)}</td>
              <td>{formatCurrency(campaign.revenue)}</td>
              <td>{campaign.conversions.toLocaleString()}</td>
              <td className={`roas roas-${campaign.status}`}>{formatRoas(campaign.roas)}</td>
              <td>{formatCurrency(campaign.cpa)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {campaigns.length === 0 && <div className="empty-state">No campaigns meet that ROAS threshold.</div>}

      <nav className="pagination" aria-label="Campaign table pagination">
        <button
          className="page-button"
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        >
          <ChevronLeft size={17} />
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="page-button"
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        >
          Next
          <ChevronRight size={17} />
        </button>
      </nav>
    </section>
  );
}
