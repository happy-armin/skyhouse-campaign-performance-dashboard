import { useMemo, useRef, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { CampaignInsights } from "./components/CampaignInsights";
import { CampaignTable } from "./components/CampaignTable";
import { HelpTooltip } from "./components/HelpTooltip";
import { RevenueChart } from "./components/RevenueChart";
import { SummaryCards } from "./components/SummaryCards";
import { useCampaignData } from "./hooks/useCampaignData";
import { useCampaignInsights } from "./hooks/useCampaignInsights";

const defaultMinimumRoas = 1.5;

export function App() {
  const [filterDraft, setFilterDraft] = useState(String(defaultMinimumRoas));
  const [minimumRoas, setMinimumRoas] = useState(defaultMinimumRoas);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { campaigns, summary, error, isLoading, loadCsv } = useCampaignData(() => setCurrentPage(1));
  const insights = useCampaignInsights();

  const filteredCampaigns = useMemo(
    () => campaigns.filter((campaign) => campaign.roas >= minimumRoas),
    [campaigns, minimumRoas]
  );

  const totalPages = Math.max(1, Math.ceil(filteredCampaigns.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const pageStart = filteredCampaigns.length === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;
  const pageEnd = Math.min(safeCurrentPage * pageSize, filteredCampaigns.length);
  const paginatedCampaigns = filteredCampaigns.slice(pageStart ? pageStart - 1 : 0, pageEnd);
  const pageRangeLabel =
    filteredCampaigns.length === 0
      ? "No campaigns"
      : `Showing ${pageStart}-${pageEnd} of ${filteredCampaigns.length}`;

  // Commit the draft filter only when the user clicks Apply.
  function applyFilter(): void {
    const threshold = Number(filterDraft);
    setMinimumRoas(Number.isFinite(threshold) && filterDraft !== "" ? threshold : 0);
    setCurrentPage(1);
  }

  // Resetting means "show everything", so the minimum threshold becomes zero.
  function resetFilter(): void {
    setFilterDraft("");
    setMinimumRoas(0);
    setCurrentPage(1);
  }

  // The backend previews uploaded CSV data without replacing the checked-in sample file.
  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      await loadCsv(await file.text());
      setFilterDraft(String(defaultMinimumRoas));
      setMinimumRoas(defaultMinimumRoas);
    } finally {
      event.target.value = "";
    }
  }

  return (
    <>
      <AppHeader onUploadClick={() => fileInputRef.current?.click()} />
      <input
        ref={fileInputRef}
        className="visually-hidden"
        type="file"
        accept=".csv,text/csv"
        onChange={handleUpload}
      />

      <main>
        <section className="intro-row">
          <div>
            <h2>Campaign Performance Dashboard</h2>
            <p>Track and analyze the performance of your advertising campaigns.</p>
          </div>
          <div className="filter-controls">
            <label className="filter-label" htmlFor="minimum-roas">
              Minimum ROAS
              <HelpTooltip label="Minimum ROAS help">
                Only campaigns with ROAS at or above this value stay visible after you apply the filter.
              </HelpTooltip>
            </label>
            <input
              id="minimum-roas"
              min="0"
              step="0.1"
              type="number"
              value={filterDraft}
              onChange={(event) => setFilterDraft(event.target.value)}
            />
            <button className="primary-button" type="button" onClick={applyFilter}>
              Apply
            </button>
            <button className="secondary-button" type="button" onClick={resetFilter}>
              Reset
            </button>
          </div>
        </section>

        {error && <div className="alert">{error}</div>}
        {isLoading && <div className="loading">Loading campaign data...</div>}

        {!isLoading && !error && (
          <>
            <SummaryCards campaignCount={campaigns.length} summary={summary} />
            <CampaignInsights
              campaigns={campaigns}
              error={insights.error}
              isLoading={insights.isLoading}
              summary={insights.summary}
              onGenerate={insights.generateInsights}
            />
            <CampaignTable
              campaigns={paginatedCampaigns}
              currentPage={safeCurrentPage}
              pageRangeLabel={pageRangeLabel}
              pageSize={pageSize}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              onPageSizeChange={(newPageSize) => {
                setPageSize(newPageSize);
                setCurrentPage(1);
              }}
            />
            <RevenueChart campaigns={paginatedCampaigns} rangeLabel={pageRangeLabel} />
          </>
        )}
      </main>
    </>
  );
}
