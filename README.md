# Prime Ecommerce Store India | Sales Console

A responsive React dashboard for reviewing November 2026 transaction activity. It loads the 240 supplied mock orders from `public/data/transactions.json`.

[Live dashboard](https://prime-sales-console.vercel.app/) | [GitHub repository](https://github.com/Danish-721/prime-sales-console)

## Setup

Use Node.js 22 LTS as specified in the client brief. The production build passed on Node.js 22.23.5 and 24.16.0.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To build and serve the production bundle locally, run:

```sh
npm run build
npm run preview
```

Deploy the repository root as a Vite project with build command `npm run build` and output directory `dist`. The JSON and brand mark are copied into the build automatically.

## Component structure

| File | Responsibility |
| --- | --- |
| `src/App.jsx` | Loads the JSON and owns search, filter, sort and page state. Renders loading and error feedback. |
| `src/components/Header.jsx` | Displays the Prime brand and console name. |
| `src/components/SummaryCards.jsx` | Displays four metrics and provides keyboard-accessible status shortcuts. |
| `src/components/Filters.jsx` | Provides order ID search, category and status selectors, and a reset button. |
| `src/components/TransactionTable.jsx` | Renders a semantic sortable table, result count and 10-row pagination. |
| `src/transactions.js` | Implements filtering, sorting, INR formatting and metric calculations. |

Each component has a CSS module. Shared tokens and control styles live in `src/base.css`. The card grid uses four columns on desktop, two at 820 px and below, and one at 330 px and below. On narrow screens, the focusable table region scrolls horizontally so all six columns stay accessible.

## Metric and table behavior

Search matches a case-insensitive substring of the order ID after trimming surrounding whitespace. Search, category and status combine with AND. The four cards use every matching order before pagination:

- **Paid revenue** sums amounts for Paid orders.
- **Total orders** counts all matching orders.
- **Average paid order** divides paid revenue by the Paid order count, or shows ₹0 when there are no Paid orders.
- **Refunded orders** counts matching Refunded orders.

Paid revenue and Average paid order toggle the Paid status. Refunded orders toggles Refunded. Total orders clears the status. Card actions retain the search and category. Clearing filters restores all orders and returns to page one. Every sort also returns to page one. The default order is Date descending, with descending Order ID as the tie-breaker.

Filtering, metric calculation and sorting use memoized derived values. Pagination changes only the table's visible slice. Sort changes reuse the filtered rows and metrics. Search edits that normalize to the same value reuse the filtered rows.

## Verification

Automated browser checks ran in Chrome 158.0.8127.108 against the production preview.

| Client check | Actual result |
| --- | --- |
| Initial load and metric calculation | Passed. 240 unique orders, 10 on page one, latest dates first with the specified ID tie-breaker. Independent JSON totals matched ₹6,11,679 revenue, 240 orders, ₹3,822.99 average, and 22 refunds. |
| Sorting | Passed. All six columns sorted in both directions, with the correct `aria-sort` and unchanged result count. |
| Search and empty state | Passed. `  pr-1240  ` returned only PR-1240. An unknown ID produced the empty state and four zero values. |
| Combined filters and clear | Passed. Office and Paid displayed only matching rows, with count and metrics matching the JSON. Clear restored 240 orders. |
| Summary card interaction | Passed. Enter activated all four cards. Status toggles and pressed state matched the selected filter, while search and category were retained. |
| Pagination | Passed. All 24 pages covered all 240 unique orders. Previous and Next respected boundaries. Filter and sort changes returned to page one. |
| Responsive and keyboard behavior | Passed at widths of 320, 390, 500, 621, 700, 768, 821, 1024 and 1440 px. The page stayed within the viewport and the narrow table scrolled with keyboard focus. |
| Runtime and code review | Passed locally. Chrome reported no errors, warnings or uncaught exceptions after the favicon fix, including after reload. Source review confirmed separate components, CSS modules, ES6+ and memoized derivation. |
| Loading and error | Passed. A delayed, invalid mock response exercised both states. |
| Build and dependency audit | Passed. Vite production build succeeded. The starter's Vite version was updated to 6.4.6. npm reported zero dependency vulnerabilities. |
| Hosted deployment | Passed. The public Vercel URL returned HTTP 200 without credentials. Chrome repeated the initial metrics, all six sorts, search, combined filters, card toggles, pagination, responsive checks and reload with no console errors or warnings. |

## Scope

This dashboard uses a static November mock dataset. The browser checks used desktop Chrome with resized viewports.


