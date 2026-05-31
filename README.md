# Campaign Performance Dashboard

MVP web app for reviewing advertising campaign performance from a CSV.

## Assessment Notes

- Part 3 is answered in [3. BUG_FINDER.md](./3.%20BUG_FINDER.md).
- Part 4 is answered in [4. SYSTEM_DESIGN.md](./4.%20SYSTEM_DESIGN.md).

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

The React app is served by Vite and proxies `/api` to the Express server on `http://localhost:3001`.

## OpenAI Insights

Create a local `.env` file or export these variables before running the server:

```bash
OPENAI_API_KEY=sk-your-api-key-here
OPENAI_MODEL=gpt-5.2
```

`OPENAI_MODEL` is optional. The Campaign Insights feature calls the server route `POST /api/insights`, keeping the API key out of the browser.

Restart `npm run dev` after changing `.env`; Vite may reload the browser app, but the Express server needs a fresh process to read new environment variables.

## Build

```bash
npm run build
npm run server
```

After building, Express serves both the API and the compiled frontend at `http://localhost:3001`.

## Structure

- `server/` contains the Express API, CSV parsing, and metric calculations.
- `shared/` contains data contracts used by both the API and React app.
- `src/components/` contains focused React UI components.
- `src/hooks/` contains dashboard data loading and animation hooks.
- `src/utils/` contains formatting and platform display helpers.
- `src/styles/` contains SCSS partials grouped by base, layout, components, and tokens.

## Features

- Express API reads `data.csv` and returns campaign rows plus summary totals.
- ROAS and CPA are calculated with divide-by-zero protection.
- Summary bar shows total spend, total revenue, and overall ROAS.
- Campaign table includes green, yellow, and red ROAS status styling.
- Minimum ROAS filter supports Apply and Reset actions.
- Campaign table supports page navigation and selectable page size.
- Revenue chart follows the current page and caps at 10 bars to stay readable with large CSV uploads.
- Upload CSV lets reviewers replace the sample data and recompute all metrics.
- Campaign Insights uses the OpenAI API to generate a short plain-English performance summary.
- Revenue by campaign bar chart is included as the optional bonus.
