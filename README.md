# Nonprofit Executive Dashboard

A config-driven, single-page dashboard for any nonprofit: leadership and board see key metrics, charts, and data-driven insights. Supply your own data via `window.DashboardConfig`; the dashboard renders only the categories and charts you provide.

## How to run

1. **Open in browser**  
   Open `index.html`. If charts do not load (e.g. due to `file://` restrictions), use a local server.

2. **Local server (recommended)**  
   From this folder:
   ```bash
   npx serve .
   ```
   Open the URL shown (e.g. http://localhost:3000).

## Using your own data

Set `window.DashboardConfig` before the dashboard script runs. Either:

- **Edit `js/config.js`** — Replace the example with your organization and categories.
- **Load your own JSON** — Fetch or inline a config and assign it to `window.DashboardConfig`, then load `dashboard.js`.

### Config schema

```js
{
  organization: {
    name: "Your Org Name",
    mission: "One-line mission statement.",
    meta: ["Budget: $X", "Staff · Volunteers", "Geography or context"]
  },
  categories: {
    donations: { ... },
    expenses: { ... },
    programs: { ... },
    cashflow: { ... },
    engagement: { ... }
  }
}
```

- **Organization** — `name`, `mission`, and `meta` (array of strings) are required for the header.
- **Categories** — Use any subset of: `donations`, `expenses`, `programs`, `cashflow`, `engagement`. Omit a key to hide that section.

### Per-category shape

Each category object can include:

| Field      | Required | Description |
|-----------|----------|-------------|
| `label`   | Yes      | Section title (e.g. "Donations"). |
| `period`  | No       | Time range (e.g. "Last 12 months"). |
| `kpis`    | Yes      | Array of `{ label, value, raw?, format?: "percent", positive?: true/false }`. |
| `insights`| Yes      | `{ summary, key_risk, recommended_action, impact_estimate, confidence_level? }`. |
| Chart data| No       | See below; charts render only if the corresponding data exists. |

### Optional chart data (by category)

- **donations** — `fundingMix`: `{ grant, individual, corporate }` (percent). `growthRates`: `{ labels: string[], values: number[] }` (e.g. YoY, QoQ).
- **expenses** — `allocation`: `{ program, admin, fundraising }` (percent). `categories`: `[{ name, value }]` (amounts).
- **programs** — `outcomes`: `[{ name, value }]` (percent). `utilization`: `[{ name, value }]` (percent).
- **cashflow** — `monthlyFlow`: `[{ month, inflow, outflow }]`. `obligations`: `[{ name, value }]` (e.g. $K).
- **engagement** — `channels`: `[{ name, value }]` (score). `retentionData`: `{ retained, lapsed }` (percent).

See `js/config.js` for a full example (BrightPath Learning Collective).

## Structure

- `index.html` — Shell; header and sections are filled by JS from config.
- `css/dashboard.css` — Typography, layout, cards.
- `js/config.js` — Example config; replace or point to your own.
- `js/dashboard.js` — Renders header, nav, sections, KPIs, charts, and insights from config.

No build step. Host the folder on any static host to share with your board or staff.
