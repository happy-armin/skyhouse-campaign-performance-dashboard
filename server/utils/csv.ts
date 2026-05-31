import type { CsvCampaignRow } from "../../shared/campaign";

// This parser intentionally stays small because the input format is simple and controlled.
export function parseCsv(content: string): CsvCampaignRow[] {
  const trimmed = content.trim();
  if (!trimmed) {
    return [];
  }

  const [headerLine, ...lines] = trimmed.split(/\r?\n/);
  const headers = (headerLine ?? "").split(",").map((header) => header.trim());

  return lines.filter(Boolean).map((line) => {
    const values = line.split(",");

    return headers.reduce<CsvCampaignRow>((row, header, index) => {
      row[header] = values[index]?.trim() ?? "";
      return row;
    }, {});
  });
}
