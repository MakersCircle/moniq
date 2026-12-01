# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

- **Settings to Ledger**: Open transactions for an account, category, or subcategory directly from its name in Settings. Each link filters to that exact row.

- **Mobile Ledger Indicators**: Align the active dots on the Filters and Columns buttons.

- **Ledger View**: Keep filters and optional columns across page navigation in the same workspace. Reset them on refresh and hide Balance when the account filter no longer selects exactly one account.

- **Ledger Markdown**: Copy either Ledger report layout as Markdown with weekday and date, using the same filters as the PDF download.

- **Pricing**: Add a public pricing page with three tongue-in-cheek plans, each free with the same features.

- **Mobile Docs Navigation**: Use app-style navigation with icons, a desktop sidebar, and a sliding mobile drawer. Tighten the mobile header spacing and add the Moniq wordmark and current version to both navigation panels.

- **Settings Markdown**: Copy accounts, category and subcategory names, and payment methods as Markdown.

- **Settings Accounts**: Show signed current balances on active and archived accounts, with colors for assets and liabilities.

### Fixed
- **Silent PWA Auto-Update**: Switch `VitePWA` back to `autoUpdate` with Workbox `skipWaiting` and `clientsClaim` enabled, and remove the repeated update prompt toast so new deployments activate and reload automatically in both normal browsers and installed PWAs.

## [0.13.1] - 2026-11-29

### Fixed
- **PWA Update & Cache Control**: Add `public/_headers` to prevent stale HTTP caching of `index.html` and `sw.js` while keeping `/assets/*` immutable, switch `VitePWA` to prompt-based updates via `virtual:pwa-register`, check for service worker updates when a suspended tab returns to view, and show a non-intrusive reload toast when a new version is ready.

## [0.13.0] - 2026-11-29

### Changed
- **Ledger Transaction Details**: Dim and blur the Ledger behind the row detail panel so it has the same backdrop treatment as the Columns and Filters sheets.
- **Ledger Columns**: Mark optional columns with a red dot on mobile and desktop. Add Reset in both column menus to restore the default layout; keep the mobile Description width unchanged as separate columns are added.
- **Insights Category Spending**: Replace the donut breakdown with the EvilCharts ECharts stacked bar chart. Show the active range in the page selector and simplify the chart heading. Show as many category bars as fit, use the primary theme hue with saturation decreasing from the bottom to the top of each stack, align every bar to zero, and add gaps only between visible rounded segments, angle and shorten dense labels, and combine overflow categories in an Other bar with every category amount in the tooltip.
- **Insights Layout**: Keep the title and date selector visible while scrolling, and show them while the charts load. Load Insights chart code in the background after the workspace opens. Show Spending by Category and Spending Pace first, then Money Flow, then Income vs Expenses alongside Savings and Investments, and finally Daily Cash Flow. Render the rows in that order in separate batches. Reserve scrollbar space so the page keeps its width as charts appear. Reuse date and currency formatters when drawing the cashflow calendar. Remove the separate Expense Trend chart. Show Income vs Expenses as an EvilCharts ECharts area chart in a responsive half-width card beside Savings and Investments on desktop and stacked at full width on phones; include a rolling 12 months with quiet months, independent of the page date filter.
- **Ledger Performance**: Load the Ledger page in the background after the workspace opens. Sort matching transactions once and defer report preparation until the export dialog opens. Render recent date groups first and add older groups in batches. Reuse date and amount formatters across rows.

### Added
- **Money Flow Insights**: Add a Sankey chart showing income subcategories and categories flowing into income totals, then expenses flowing through category groups, categories, and optional subcategories. Keep labels visible for major flows and place endpoint labels inside the chart area; hide colliding labels and reveal smaller flow labels and values in a hover or tap tooltip that stays readable briefly. On phones, collapse subcategories, fit all stages to the viewport width, show expense types and the largest categories inline, use extra vertical space for nodes, and extend the chart to the card edges. Tighten the card spacing and move its transfer and balance explanation into an info popover beside the title. Default to the current month, with previous month, all-time, and custom date ranges available across Insights; custom selection uses the Ledger calendar's single-session endpoint selection and hover preview, accepts either endpoint order, and does not show an invalid-range warning while the second date is pending. The selector closes after choosing a preset or completing both dates. Keep the chart header compact, with the active range shown only in the page selector. Exclude transfers and show unspent income or existing funds when period totals differ; clarify that the chart does not trace individual income to individual purchases.
- **Insights Progress Widgets**: Add a spending-pace line chart comparing cumulative expenses this month with last month and the average of the previous three complete months, aligned by day and capped at today. Use green for last month and gray for the average. Add a savings and investment balance chart with compact 12M and All range buttons beside its title. Show separate Savings, Investments, and Total lines, with account and Invest-category opening balances and prior activity seeding each line; set the Y-axis lower bound to the lowest opening balance across the three lines (expanding lower if balances fall below it). All starts at the earliest eligible opening balance or transaction. Keep widget headers compact and explain the time window and that the chart does not represent investment returns or market values in an info button.
- **Daily Cashflow Heatmap**: Add a responsive year-at-a-glance calendar to Insights with months across the top, weekdays down the side, and weeks in columns. Its year selector is independent of the page date range. Shade each day red-to-green by net cashflow; hovering, focusing, or tapping reveals daily income and spending totals. Exclude transfers and deleted transactions, contain horizontal scrolling within the calendar on phone widths, and position the current year view so today is visible.

### Fixed
- **Mobile Ledger Filter Accessibility**: Give the mobile type-filter checkbox group the same accessible label as the desktop control.
- **Touch Select Targets**: Keep transaction selectors and their options at 44 px on coarse-pointer devices even when landscape viewport width crosses the compact desktop breakpoint.
- **Browser Tab Title**: Show the concise app name, Moniq, in the browser tab.
- **Ledger Header Scrollbar**: Keep the sticky column header's row-alignment gutter without revealing an unnecessary scrollbar on hover.
- **Ledger Transaction Order**: Show transactions newest first by date and by their saved order within each date, while keeping drag reordering intact.
- **Mobile Ledger Scrolling**: Prevent horizontal panning in the phone Ledger viewport so vertical scrolling does not drift sideways.
- **Mobile Ledger Row Layout**: Prevent date-group rows from overlapping or leaving gaps by synchronizing changed row IDs before paint and disabling mobile row-size transforms while preserving position-only reorder animation.
- **Ledger Dialog Backdrops**: Give Export and the mobile filter bottom sheet the same dark blurred backdrop. The filter sheet slides up, grows to fit expanded lists within a comfortable viewport limit, and scrolls longer lists; search appears only for larger lists. Type, Account, and Category use concise headings in a single-open accordion with active-filter dots, and the sheet can clear all filters; all or no selected types show every transaction. Active date, category, account, and amount column filters show a dot on their header icons.
- **Ledger Running Balances**: Calculate each account's balance in the exact reverse of its newest-first Ledger order, include the opening balance, use creation time consistently for legacy date groups without complete saved order, and recalculate row balances when a same-day transaction reorder changes the sequence.
- **Mobile Ledger Search**: Use a shorter placeholder inside the expanded search field so it fits beside the search and clear controls.
- **Dialog Animation**: Start Filter, Export, and Add Transaction dialog animations immediately on open and prepare their panels and blurred backdrops for smooth compositing. Add Transaction now uses the same blurred backdrop as Filter and Export.
- **Mobile Transaction Selects**: Increase the payment method, category, and subcategory controls and option rows to 44 px on mobile for easier tapping; retain compact desktop sizing.

### Testing
- **Top Bar Search Coverage**: Check clearing with mouse clicks and touch taps, and confirm focus returns to the search field.
- **Ledger Date and Toolbar Coverage**: Navigate to the following month when the week-hover regression target crosses a calendar boundary, and include the mobile Columns control when checking toolbar icon spacing.
- **Ledger Header Scrollbar Coverage**: Verify the sticky header reserves its stable gutter while the transaction list remains vertically scrollable, across desktop and mobile viewports.
- **Ledger Transaction Order Coverage**: Verify descending date and within-day order, persisted drag reordering, and same-day phone list behavior.
- **Mobile Ledger Scrolling Coverage**: Verify phone Ledger gestures are constrained to vertical panning and the document has no horizontal overflow.
- **Ledger Dialog and Filter Coverage**: Verify Export and the mobile filter sheet use a consistent blurred backdrop; check the sheet animation, concise Type/Account/Category accordion headings, single-open behavior, active-filter indicators in the mobile sheet and desktop column headers, clear-all action, and all-or-none type behavior.
- **Ledger Running Balance Coverage**: Verify opening balance and per-transaction balances in newest-first rows, then reorder transactions and verify each row's balance updates; cover legacy date groups with missing saved order.

## [0.12.1] - 2026-11-23

### Fixed
- **Mobile Transaction Amount Size**: Preserve the primary amount field's 48 px display size while keeping the other transaction text controls at the 16 px minimum needed to prevent iOS focus zoom.
- **Mobile Ledger Filtering**: Add one mobile filter menu for transaction type, account, and category so filters remain available when their table columns are hidden.

### Testing
- **Mobile Transaction Amount Coverage**: Verify the primary amount stays 48 px and date, note, and split-amount controls remain at least 16 px on phone viewports.
- **Mobile Ledger Filter Coverage**: Verify the shared phone menu can combine account, type, and category selections to filter Ledger rows.

## [0.12.0] - 2026-11-23

### Changed
- **Mobile Recently Deleted Layout**: Keep the trash header and sort control usable on narrow screens, scroll the category tabs to the selected section, and show deleted records as readable cards with always-visible restore actions.
- **Mobile Settings Navigation**: Keep the active section tab centered in the horizontal Settings navigation when space allows, clamping the first and last tabs to the strip edges.
- **Dynamic Mobile Viewport Sizing**: Use one `100vh` fallback that upgrades to `100dvh` for full-height app, legal, and recovery screens, plus sheets and height-based empty states, so layouts follow mobile browser chrome changes.
- **Viewport-Safe Popovers and Menus**: Keep popovers, selects, and dropdown menus inside the viewport with collision padding, available-height limits, and scrolling for tall content. Restore collision handling for the Ledger type filter.
- **Mobile Safe-Area Navigation**: Extend the fixed bottom navigation and its content clearance through the device safe area so the app controls stay above the home indicator.
- **Ledger Filters**: Added searchable category and account filters, an amount range slider with precise inputs, and calendar filtering by day, week, month, year, or custom range. Filters combine consistently, and category selection supports both categories and subcategories.
- **Ledger Toolbar and Search**: Moved search and type filters beside Export PDF, with compact mobile controls, expandable search, clear actions, and a multi-select type menu. Removed the net amount beneath the Ledger title.

### Fixed
- **Mobile Settings Profile Layout**: Stack Sign Out below the signed-in profile at narrow widths and allow long names and email addresses to wrap without being covered.
- **Mobile Input Focus Zoom**: Keep editable text controls at least 16 px on phone and tablet widths to prevent iOS Safari from zooming the page when a field receives focus.
- **Reconnect Continuity**: Keep a previously unlocked local workspace visible during background reconnection, and retain its saved profile photo when Google omits the optional picture field.
- **Verified Workspace Startup**: Keep the workspace in its loading state after account verification until the initial Google Sheets reconciliation completes, preventing an empty dashboard from appearing during the first pull.
- **Regional Settings Persistence (#108)**: Restore demo preferences after reload, save first-run defaults locally and to Sheets, prefer regional browser language hints, and detect date order using the locale. Pending preferences and canonical cloud settings survive reloads on differently localized devices.
- **Local Sessions, Device Privacy and Google Reconnect (#91, #94, #97)**: Verify the original Google identity before showing saved records on fresh launches by default, with an explicit account-bound Trust this device option for immediate personal/offline access and revocation in Settings. Keep recording available when sync authorization expires, preserve queued edits and settings during reconciliation, use a compact single-line mobile sync banner and explicit reconnect, block Drive/Sheets until token ownership is verified, keep credentials in session storage while deleting legacy IndexedDB copies, rebuild sheet clients when their target changes, and wait for local cleanup on sign-out.
- **Ledger Date Filtering**: Keep table headings visible for empty results, stabilize custom calendar placement, and improve date-range preview, entry, and selection spacing.

### Testing
- **Mobile Recently Deleted Coverage**: Check all four trash sections at phone width, including visible restore actions, selected tabs within the viewport, and no page-level horizontal overflow.
- **Mobile Settings Navigation Coverage**: Verify a middle Settings section centers after navigation and the first and last sections clamp to the strip edges on a narrow phone viewport.
- **Mobile Settings Profile Coverage**: Verify profile name/email and Sign Out stay visible and do not overlap on phone portrait and landscape layouts.
- **Mobile Input Focus Zoom Coverage**: Check computed font sizes for amount, date, notes, and split amount fields in the transaction form at phone portrait and landscape sizes.
- **Dynamic Viewport Coverage**: Resize the phone browser viewport and override the shared height variable to verify the app shell tracks the available height.
- **Floating Control Coverage**: Exercise the Ledger type filter and transaction form selectors at phone and desktop sizes after standardizing viewport collision and content sizing.
- **Mobile Safe-Area Navigation Coverage**: Simulate an iPhone bottom safe-area inset in the browser and verify the navigation, transaction action, and content boundary remain clear of it.
- **Reconnect Continuity Coverage**: Hold the Sheets pull after reconnection and verify local records remain visible, no full-screen loader blocks the workspace, and a missing profile picture in the Google response does not erase the saved image across reload.
- **Verified Unlock Startup**: Pause the first Sheets pull after Google verification and confirm cached workspace content stays hidden until cloud reconciliation finishes.
- **Sync Race Regression (#92)**: Exercise transaction edits, deletions, and additions after reconciliation captures its snapshot and while its upload is paused, verifying cloud results and reload persistence.
- **Filter and Search Coverage**: Expanded browser coverage for Ledger filters, date selection, responsive toolbar search, and PDF export across desktop and phone layouts.
- **Payment Method Reorder Coverage**: Verify that reordering remains unchanged before release and persists the final list order after drag completion.

---

## [0.11.0] - 2026-10-18

### Added
- **Ledger PDF Reports**: Replaced CSV export with a local PDF report dialog offering date-range and account filters, full-list or category-wise tables with larger category-only titles that combine subcategories, a separate Transfers table, light-accent UI summary cards for income, expenses, net income, Wants, Needs, Investments, savings transfers, and opening/closing Net Liquid Assets, plus per-account opening/closing balances and inflow/outflow totals (including transfers) under a separate divider. The dialog uses radio choices for report type and date range, keeps account selection in a dropdown, and reveals the shared transaction date picker only for a custom range. Account names are left aligned and account balance headings and amounts are right aligned. Tables use fixed widths, content-sized centered account columns, right-aligned amount columns, left-aligned wrapping notes, and light accent-tinted headers. Reports use the app’s Inter font, a branded header with a 24 pt dark report title and `dd MMM yyyy` dates plus a 24-hour generated timestamp, and a compact footer row with a thin divider, aligned page counts, a centered website link, and the Moniq logo.
- **Regression Tests**: Added a tracked feature-to-test matrix, pure transaction logic tests, and Chromium browser coverage for demo mode, navigation, transactions, and Google sign-in and mobile redirect initialization across desktop and mobile viewports.
- **Returning-User Coverage**: Added browser checks that local records rehydrate and remote Sheets changes reconcile before the signed-in dashboard opens.
- **Cloud Connection Error Coverage**: Added desktop and mobile browser checks for failed Sheets initialization, Retry Connection recovery, and Sign Out from the error screen.
- **Returning-User Outage Coverage**: Added browser checks that a persistent Sheets outage keeps the dashboard gated while cached records remain intact, then recovers after service restoration and retry.
- **Session Expiry Coverage**: Added browser checks for failed silent refresh, actual token expiry, cached data visibility, and interactive reconnection across desktop and mobile layouts.
- **Reloaded Session Expiry Coverage**: Added browser checks that an expired session reloads with cached records and a reconnect action, while explicit Sign Out returns to the landing page.

### Changed
- **Contributor and Agent Guidance**: Documented the development and pull request workflows, test commands, and required updates to the E2E feature inventory, coverage matrix, and test cases. Added root `AGENTS.md` to direct agents to the contributor guide and protect the local-first sync model.
- **Transaction Logic**: Moved edit and soft-delete record changes into pure functions used by the data store, making those rules independently testable.

### Fixed
- **Drag Reordering**: Made Payment Methods and Ledger transactions draggable only from their six-dot handles. Reordering previews locally and persists on drop; memoized Ledger row content to avoid recalculating transaction details on each position change; kept mobile Ledger handles visible without hover; and bounded phone scrolling to the method list or transaction date group.
- **Category Reordering**: Restricted dragging to the six-dot handle and to the current category group, kept touch drag scrolling within that group, kept row actions visible on touch viewports regardless of width, stabilized row actions during dragging, and saved the new order once on drop. Limited drag previews to the active group and removed animated shadow/background paints to improve responsiveness. Added desktop, tablet, and phone browser coverage.
- **Mobile Scrolling**: Sized the shared app shell to the visible viewport and its page area around status banners, removing the extra blank scroll range across navigation tabs and Settings while preserving Dashboard, Ledger, and Settings content scrolling.
- **Short Landscape Layout**: Reduced shell, Settings, and Ledger spacing at short viewport heights so scrollable rows and their drag handles remain visible and usable in landscape.
- **Mobile Sign-In**: Removed duplicate OAuth redirect handling from the landing page so one callback stores the token and navigates once. Popup, redirect, and silent-refresh token expiry use the same validated calculation and are covered by pure unit tests.
- **Mobile Sign-In Startup**: Prevented duplicate IndexedDB hydration in React Strict Mode from overwriting a redirect token before cloud initialization.
- **Signed-In Reload**: Kept the app behind the cloud initialization screen until reconciliation succeeds, including after a previously synced session reloads.
- **Session Expiry**: Kept cached records available behind the reconnect banner when a token expires, while preserving explicit Sign Out behavior. A failed early refresh now waits until the token actually expires before showing the banner.

---

## [0.10.0] - 2026-10-17

### Added
- **i18n**: Introduced internationalization support across the landing page, dashboard, ledger, and settings. Shared strings are now centrally managed to reduce duplication, and the translation hook fully supports string interpolation.
- **Intra-day Transaction Ordering**: Added manual drag-and-drop reordering for transactions occurring on the same date. The custom sort order seamlessly persists to both IndexedDB and Google Sheets, with an automated migration seamlessly backfilling existing data.
- **Lighthouse Automation**: Implemented a comprehensive, Puppeteer-driven Lighthouse test suite to automatically audit performance, accessibility, and best practices across all core routes and user flows for both mobile and desktop viewports.

### Changed
- **Performance**: Optimized the loading of the Google Sign-In script. It now lazy-loads exclusively on authentication boundaries (Home page, Session Expired banner, and Demo Exit dialog), stripping ~100KiB of unused JavaScript from standard app routes and significantly improving First Contentful Paint.
- **Transactions UI**: Updated the Payment Method dropdown to display its associated Account name (e.g., `Account · Method`), resolving ambiguity when multiple accounts share identically named payment methods.
- **Ledger Layout**: Migrated the Ledger table architecture to a high-performance Flexbox layout, enabling buttery-smooth 60fps drag-to-reorder animations while strictly preserving column widths and design parity across all screen sizes.

### Fixed
- **Database**: Fixed a critical `InvalidStateError` that could cause IndexedDB schema upgrades to silently fail on first boot. The migration engine now correctly utilizes the browser's active upgrade transaction instead of erroneously attempting to spawn new ones.

---

## [0.9.7] - 2026-09-21

### Added
- **Category Balances**: Added detailed running balances for 'Invest', 'Lend', and 'Borrow' categories directly on the Settings > Categories page.
- **Dashboard Enhancements**: Added a new expandable 'Additional Summaries' section on the Dashboard to track Total Receivable and Total Payable amounts. This aggregates data from both dedicated accounts and relevant categories.

---

## [0.9.6] - 2026-09-13

### Added
- **In-Place Editing**: Added seamless transaction editing. Clicking 'Edit' from the detail panel now transitions directly into an inline form instead of opening a disruptive global modal.

### Changed
- **Transactions UI**: Completely redesigned the transaction detail panel on mobile to function as a native, safe-area-aware bottom drawer.
- **Transactions UI**: Overhauled the Ledger table architecture to support perfect frozen headers, glassmorphic styling, and native cross-browser scrollbar synchronization.
- **Transactions UI**: Optimized the Ledger table layout for mobile screens by displaying secondary columns (Category and Account) as inline subtitles to eliminate horizontal scrolling.
- **Transactions UI**: Polished table typography, removed the redundant Action column, and standardized row heights to maximize data density and readability.

### Fixed
- **Transactions UI**: Fixed visual alignment issues in the Ledger table for large numerical amounts and corrected header/body synchronization on varied screen sizes.

---

## [0.9.5] - 2026-09-13

### Added
- **Fiscal Year**: Added an Indian Fiscal Year (April 1 - March 31) calculation hook (`useFiscalYearSummary`) and integrated it into the dashboard Income and Expenses cards to show YTD progress.

### Changed
- **Dashboard Refactor**: Completely separated the Dashboard's UI layer from its business logic by extracting all data processing, calculations, and memos into a clean `useDashboardData` hook.
- **Dashboard UI**: Changed the dashboard Accounts list to dynamically sort and display the 5 most recently used accounts based on your transaction history, rather than a static list.
- **Terminology**: Renamed "Net Liquid Assets" to "Total Net Worth" and "Liq" to "Spendable Cash" on the dashboard stat card for clarity.
- **Stat Cards**: Upgraded dashboard Stat Cards to support multi-line detail text, completely eliminating truncation issues for long labels (like Spendable Cash).
- **Docs cleanup**: Removed stale planning-era docs (`layout.md`, `flow_diagram.md`, `todo.md`, `bugs.md`, `roadmap.md`) that no longer matched shipped behavior; merged `code_quality.md` into `CONTRIBUTING.md`; planned work now lives as GitHub Issues. Rewrote `product_vision.md` and `design_system.md` to match current app behavior.

### Fixed
- **Dashboard Calculations**: Fixed Net Liquid Assets (formerly Net Worth) calculation to correctly subtract liability balances instead of adding them, and extracted dashboard calculation logic into a reusable `useNetWorthSummary` hook.
- **Terminology**: Renamed "Net Worth" to "Net Liquid Assets" throughout the app (dashboard stat card, account exclusion setting) to better reflect what the app is tracking (cash/bank accounts vs. total asset net worth).
- **Mobile UI**: Optimized the dashboard's "Recent Transactions" table for mobile devices by stacking category names under descriptions and removing the "Type" column to prevent horizontal scrolling.
- **Mobile UI**: Reduced global page padding on mobile to maximize screen space and refined vertical spacing for dashboard stat cards and sections.
- **Mobile UI**: Refined the dashboard Stat Cards to use a 2-column layout on standard phones while gracefully collapsing to 1 column on ultra-narrow screens (e.g. 320px) to prevent amount truncation.
- **Dashboard UI**: Fixed a text wrapping bug on the "Recent Transactions" header by enforcing proper flex constraints (`truncate` and `flex-shrink-0`) uniformly across all section headers.
- **Dashboard UI**: Changed the Accounts and Spending Break down cards to have dynamic heights based purely on their internal content limits, rather than forcibly stretching to match each other.
- **Transactions UI**: Globally updated the transfer amount color to blue to easily distinguish them from income (green) and expenses (red) without needing a dedicated "Type" column.

---

## [0.9.4] - 2026-08-26

### Added
- **Transaction Entry**: Display expected account balance dynamically in the Add Transaction modal based on the selected payment method and input amount.

### Changed
- **Mobile UI**: Hidden the keyboard shortcut hints in the Add Transaction modal when viewing on mobile devices to save screen space.
- **Mobile UI**: Increased the size of TopBar elements (logo, search bar, settings icon) and adjusted the header height for better touch targets and readability on mobile devices.
- **UI/Errors**: Converted action errors (Sync, Hard Reset, Demo Login, Session Expiry) from silent console errors to `sonner` UI toasts.
- **Cleanup**: Removed noisy background diagnostic `console.log` statements from Google Drive API interactions and the sync engine for a cleaner production console.

### Fixed
- **Transaction Date**: Fixed date initialization to use the local timezone instead of UTC, preventing date offset issues depending on the time of day.
---

## [0.9.3] - 2026-08-26

### Fixed
- **PWA iOS Icon**: Restored the `apple-touch-icon` meta tag so iOS Safari correctly uses the high-quality padded app icon instead of falling back to a transparent icon.
- **PWA Android Icon**: Increased the padding on the maskable Android app icon to 30% to prevent the logo from getting clipped on devices with extreme icon shapes.

---

## [0.9.2] - 2026-08-26

### Added
- **PWA Integration**: App is now fully installable on mobile and desktop. Added `vite-plugin-pwa` for service worker generation and offline caching.
- **App Icons**: Automatically generated properly padded icons with custom background colors for iOS (`apple-touch-icon`) and Android (`maskable`).

### Fixed
- **Mobile Viewport Zoom**: Disabled auto-zooming on inputs in iOS Safari.
- **Select State Bug**: Fixed uncontrolled component warnings in Radix UI Select when adding transactions.
- **Cleaned Up Assets**: Removed redundant SVGs like `logo-gradient.svg` and `apple-touch-icon.svg`.

---

## [0.9.1] - 2026-08-24

### Fixed
- **Mobile Modals**: Fixed layout clipping in "Add Account" and "Add Category" sheets on mobile screens.
- **Select State**: Fixed "+ Create" options getting stuck as selected when closing modal dialogs.

---

## [0.9.0] - 2026-08-24

### Added
- **Schema Versioning & Migrations**: Replaced hardcoded spreadsheet schemas with a robust, versioned migration system (`src/schema`) handling both local IndexedDB and remote Google Sheets. Includes safe backup-and-rewrite protocols and multi-tab write gates to prevent data loss during upgrades.
- **Demo Mode**: Offline testing mode using local IndexedDB without requiring a Google account. Data can be synced to Drive upon sign-in.
- **i18n Infrastructure**: Added `useTranslation` hook and centralized globally shared UI strings into a common namespace for internationalization.
- **SEO**: Added Open Graph/Twitter meta tags, OG image, and canonical links to improve search visibility.

### Changed
- **Mobile Experience**: Overhauled the mobile interface with a bottom navigation bar, floating action button, responsive forms, and a collapsible search field.
- **Settings UI**: Replaced pop-up modals for Accounts, Categories, and Payment Methods with responsive side-drawers and bottom-sheets.
- **Transaction Entry**: The amount input now formats numbers in real-time with locale-aware thousands separators.
- **General UX Improvements**:
  - Streamlined account creation by integrating Payment Method naming into the New Account drawer.
  - Added guidance tooltips for category hierarchies.
  - Upgraded interactive components (modals, drawers, dropdowns) with smoother animations.

### Removed
- **Onboarding / Tour System**: Removed the 11-step forced onboarding wizard, rigid setup modals, and the `TourDriver` popover guidance system in favor of landing directly on the Dashboard.

## [0.8.1] - 2026-06-21

### Fixed
- **Mobile OAuth**: Fixed an issue where Google login falling back to a redirect on mobile browsers left the user stranded on the home page. The app now explicitly parses the URL hash for the access token on mount.
- **Node Environment**: Updated `.nvmrc` to `24` to ensure stable deployments on Cloudflare Pages.

### Changed
- **Mobile UX**: Overhauled the Home page responsive layout. The wordmark now stacks in a single row on small screens, and the "Sign in with Google" button remains permanently expanded on touch devices.

## [0.8.0] - 2026-06-21

### Fixed
- **API Rate Limiting** (`SheetClient.ts`): Implemented request throttling and exponential backoff to handle Google Sheets API 429 (Too Many Requests) errors gracefully.
- **Transaction Prerequisites** (`AddTransactionModal.tsx`): Prevented the transaction modal from opening if the user has not yet created at least one Account, one Payment Method, and one Category, displaying a clear prerequisite error instead.
- **`pushReconciled` Duplicate Row** (`SyncEngine.ts`): Fixed a bug where `pushReconciled` discarded the `appendRows` return value, leaving newly appended entities unregistered in the in-memory row index. A subsequent `flush()` in the same session would not find them and re-append them as duplicate sheet rows.
- **Retry-on-Timeout Duplicate Row** (`SyncEngine.ts`): Fixed a bug where a network timeout during `appendRows` (server wrote the row but client lost the response) caused the entity to be appended again on retry. Added a `pendingAppendIds` registry that marks entity IDs in-flight before each network call; on retry, detects ambiguous appends via a targeted `rebuildRowIndexForStore` (`readSheet`) and converts re-appends to idempotent updates.
- **Exponential Backoff & Retry Ceiling** (`SyncEngine.ts`): Fixed sync retry logic that was computing a constant 2-second delay and never enforcing `maxRetries`. Retries now use true exponential backoff (`baseRetryDelayMs * 2^attempt`, capped at `maxRetryDelayMs`), giving delays of 1s → 2s → 4s → … → 60s. After 8 consecutive failures the engine surfaces a permanent error and stops retrying; the queue persists in IndexedDB and recovers on next page load.
- **Sync Startup Optimization** (`SyncEngine.ts`, `SheetClient.ts`): Reduced the API cost of a sync initialization from 13 requests down to 1 request for returning users in the same session. Replaced the 6 individual `readSheet` calls with a single `values:batchGet` call. Implemented a session-storage flag to safely bypass the 7 schema/header verification requests on subsequent reloads.
- **Sync Clock Drift** (`ConflictResolver.ts`): Resolved a conflict resolution bug where minor clock drifts between local devices and the Google Sheets server caused false update collisions during bidirectional syncs.
- **Phantom DB Locks & Hard Reset** (`db.ts`, `SyncEngine.ts`): Fixed a critical leak where `Promise.all` opened multiple overlapping database connections at startup, permanently blocking Hard Resets. Hard Resets are now fully atomic—safely deleting local data before touching the cloud—and use custom Shadcn error dialogs instead of native alerts.
- **Background Backup Cycle** (`SyncEngine.ts`): Fixed an issue where the background backup verification cycle was being redundantly triggered after every single sync flush. It now properly uses a session-scoped flag to verify the backup folder at most once per browser session.
- **Sync Now Performance** (`Settings/index.tsx`): Fixed an issue where clicking the "Sync Now" button always triggered a full bidirectional pull (which is slow). It now smartly performs a highly targeted "delta push" of pending changes, falling back to a full pull only if there are no pending operations.
- **Silent Cloud Failure** (`App.tsx`): Fixed a critical bug where cloud initialization errors were swallowed and the app was loaded in a broken sync state without user feedback. Added a dedicated full-screen connection error state with "Retry Connection" and "Sign Out" actions to properly surface Drive/Sheets errors to the user.
- **Authentication Resilience**: Fixed an issue where background token refresh timeouts could silently abort the initialization process, permanently locking the sync queue.
- **Cross-Account Data Leakage**: Added a safety measure to completely wipe local IndexedDB data if a different Google account logs in on the same browser, preventing cross-contamination of Drive spreadsheets.
- **Dismissible Onboarding**: Added a "Skip for now" button to the initial setup modal. This suppresses the modal for the remainder of the session without permanently marking onboarding as complete, preventing users from getting locked out if they aren't ready to set up accounts.
- **Duplicate Row Prevention**: The Sync Engine now employs strictly idempotent operations. If a background sync fails halfway through, the engine will safely resume and update existing rows instead of accidentally appending duplicate transactions.
- **O(N) Append Performance**: Modified the Sync Engine to extract row indexes directly from the Google Sheets API response when appending data, eliminating a massive O(N) network bottleneck where the entire sheet was re-downloaded just to count the rows.
- **Sync Engine Retries**: Properly destroy the Sync Engine background polling loop upon user logout, fixing a memory and API request leak.
- **Duplicate Backup Folders**: Prevented the creation of duplicate `Moniq Backups` folders across different devices by implementing a pre-creation folder search.
- **Orphaned Sheets**: The Sync Engine now automatically deletes the default, empty `Sheet1` tab when provisioning a new Google Spreadsheet.
- **Onboarding Navigation**: Fixed a routing loop that forced brand new accounts back to the landing page immediately after logging in, preventing them from seeing the onboarding wizard.

### Added
- **True Drive Backups**: The Backup Architecture has been entirely revamped to use Google Drive as the absolute source of truth. Automated backups (Daily, Weekly, Monthly, Yearly) now check live Drive data to determine if a snapshot is missing, instantly recovering from manual file deletions or cross-device inconsistencies.
- **Background Backup Polling**: The Sync Engine now runs a 12-hour background polling timer to automatically generate required backup snapshots while the app is left open.
- **Manual Backup Tier**: Added a dedicated `manual` backup tier (retaining up to 5 manual snapshots) to separate user-triggered backups from the automated timeline.
- **Detailed Sync Tooltips**: The pending changes indicator in Settings now displays a detailed list of all locally modified items waiting to be synced to the cloud.

### Changed
- **Backup Settings UI**: Replaced the 4-box automated backup layout with a clean, collapsible "View Latest Snapshots" section. This UI now fetches and displays live, chronological snapshot data directly from the "Moniq Backups" folder.
- **Backup Timestamps**: Automated backups now include full ISO timestamps in their filenames instead of just the date, eliminating same-day collision risks and allowing precise creation tracking.
- **Onboarding UX**: Redesigned the onboarding flow. Replaced fragile DOM-spotlight navigation steps with a linear sequence of interactive, custom setup modals (`Welcome` → `Preferences` → `Accounts` → `Methods` → `Categories`). Users can fully edit Accounts and Categories inline before saving.
- **Tour Stability**: Fixed race conditions where the tour engine would silently abort by trying to highlight elements before the React router finished rendering them. Implemented robust DOM polling (`waitForElement`) for guaranteed, reliable step transitions.
- **Tour Styling**: Fixed a CSS conflict where a solid black background was painted over the `driver.js` SVG cutout, causing highlighted targets to appear dim. Highlighted elements now correctly shine through at 100% brightness. Separated custom button CSS from the built-in tour close button (`×`) to prevent layout distortions.

---

## [0.7.1] - 2026-05-25

### Fixed
- **Infinite Loading Screen** (`App.tsx`): Fixed a critical bug where a failed silent token refresh resulted in an infinite loading spinner. Now appropriately resolves the spinner to show the Session Expired banner.
- **Duplicate Backup Folders** (`api/google.ts`, `BackupManager.ts`):
  - Fixed a race condition causing multiple "Moniq Backups" folders. Google Drive IDs are now properly awaited before IndexedDB persistence, preventing null-ID bugs upon immediate page reload.
  - Added a concurrency guard (`isRunning`) to `BackupManager` to prevent overlapping auto-backup cycles when `forceSync` is manually triggered.
- **Housekeeping**: Moved `todo.md` to `docs/` and added temporary files/folders (`lint_report.txt`, `scratch/`) to `.gitignore`.

---

## [0.7.0] - 2026-05-24

### Changed
- **Security / OAuth Scopes**: Dropped the `spreadsheets` (sensitive) scope entirely. Moniq now
  requests only `drive.file` + `userinfo.profile` + `userinfo.email` — all classified as
  **non-sensitive** by Google. This eliminates the need for a security assessment or demo video
  for OAuth verification.
- **Drive Initialization Architecture** (`api/google.ts`): Replaced the single-strategy
  approach with a **three-tier resolution** for both the root folder and the spreadsheet:
  (1) Persisted IndexedDB ID — fast path, same device; (2) `drive.file`-scoped `files.list`
  search — recovers the existing file on a new device or after cache loss; (3) Create new —
  true first-run only. This fully resolves the cross-device data loss bug.
- **Spreadsheet Creation**: Uses `driveRequest('/files')` with
  `mimeType: application/vnd.google-apps.spreadsheet` (Drive API), which is compatible with
  `drive.file` scope without needing the `spreadsheets` scope.
- **BackupManager** (`sync/BackupManager.ts`): `ensureBackupFolder()` now uses the persisted
  `backupFolderId` from the store. The backup folder is nested inside `moniq/` and its ID is
  persisted to IndexedDB after creation.
- **Logout Behavior** (`Settings/index.tsx`): Drive IDs (`spreadsheetId`, `folderId`,
  `backupFolderId`) are no longer cleared on logout. They are connection settings that must
  survive the logout/login cycle so the same user reconnects to their existing sheet immediately
  without an unnecessary Drive API search.
- **Account-Switch Detection** (`App.tsx`): On every login, the signed-in user's email is
  compared to a persisted `userEmail` key in IndexedDB. If a different Google account is
  detected on the same device, all Drive IDs are cleared before `initializeDatabase` runs,
  ensuring each user connects only to their own data.
- **Store** (`store/slices/syncSlice.ts`, `store/types.ts`): Added `folderId` and
  `backupFolderId` fields to the sync slice with full persist/rehydrate support via
  `setMeta` / `getMeta` in IndexedDB.
- **Privacy Policy**: Updated Google API Permissions section to accurately reflect only the
  three non-sensitive scopes with explanatory copy.

## [0.6.1] - 2026-05-04

### Added
- **UI Polish**: Added premium "Beta" tags near the application name in both the top and bottom sections of the sidebar for better status visibility.
- **Legal**: Implemented standalone `/privacy-policy` and `/terms-of-service` pages with a premium glassmorphic design and Grainient backgrounds.
- **Documentation**: Made the documentation (`/docs`) accessible without authentication and added a direct link to the landing page footer.

## [0.6.0] - 2026-05-03

### Added
- **Custom Ordering**: Implemented drag-and-drop reordering for Payment Methods and Categories in Settings.
  - Manual sort order is now persisted to Google Sheets ('Sort Order' column).
  - Custom order is automatically reflected in transaction modal dropdowns and budget views.
  - Refined UX: Enhanced drag-and-drop feedback with opaque backgrounds, dynamic shadows, and high-z-index layering to prevent sidebar overlap.
- **Category UX**: Replaced the native `datalist` for Category Head with a custom, searchable `Popover` dropdown in the Add Category modal.
  - Supports filtering existing heads as you type.
  - Allows typing a completely new head if it doesn't exist.
  - Removes the separate info tooltip in favor of a cleaner, integrated dropdown experience.
  - Fixed interaction issues where typing was blocked by PopoverTrigger event interception.
- **Documentation**: Updated `README.md` to accurately reflect the v0.5.0 status, core features, and technical architecture (IndexedDB + Delta Sync).
  - Cleaned up broken documentation links and added `Code Quality` guide to the main documentation list.

### Fixed
- **Linting**: Resolved unused `PopoverTrigger` in `Categories.tsx` that was causing pre-commit hook failures.

## [0.5.0] - 2026-05-03

### Added
- **Speed Entry Overhaul**: Implemented a streamlined transaction entry workflow designed for bulk data entry.
  - **Save & Add Another**: Support for `Cmd/Ctrl + Enter` to save a transaction and immediately start a new one without closing the modal.
  - **Continuous Context**: Automatically persists `Date` and `Payment Method` between entries during a single session.
  - **Smart Defaults**: The modal now defaults to the most recently used payment method upon first opening.
  - **Focus Flow Optimization**: Refined tab order (`Amount` → `Date` → `Method` → `Category` → `Sub-category` → `Note`) and automatic field focusing for zero-mouse operation.
  - **Keyboard Shortcuts**: Native `Enter` key support for saving, and `Alt/Cmd + 1/2/3` for rapid switching between Expense, Income, and Transfer tabs.
- **Enhanced Validation**: The "Save" button now remains disabled until all required fields (Amount, Date, Method, Category) are valid.
- **Negative Amount Prevention**: Restricted the amount input to positive numbers and blocked non-numeric symbols (`e`, `+`, `-`).
- **Dropdown Keyboard Navigation**: Added "type-to-select" support to all payment method and category dropdowns for high-speed, keyboard-driven selection.
- **Notes Shortcut**: Updated `Enter` in the Notes field to trigger a save, while `Shift + Enter` is now used for new lines. Added a visual hint to the UI.
- **Save & Stay UX**: Enhanced the `Cmd/Ctrl + Enter` workflow with a 'Saved' visual indicator and automatic focus resetting. Now clears all fields (Amount, Note, Category, Transfers) except for Date and Payment Method to support rapid, varied entry.
- **Global Shortcuts**: Added `Alt + N` to open the modal, and `Shift + E/I/T` to instantly open and switch to a specific transaction type from any page.
- **Shortcut Documentation**: Created a dedicated Keyboard Shortcuts page in the Help Center.

### Fixed
- **Sync Reliability**: Resolved a lifecycle issue where background synchronization could stop responding due to stale subscriptions or race conditions.
- **Immediate Sync Visibility**: Fixed a bug where pending change counts were not immediately reflected in the UI upon transaction entry.
- **DatePicker Initialization**: Fixed an issue where the date picker would appear empty or fail to initialize when opening the modal.
- **Smart Date Entry**: Added support for shorthand date entry (`ddmm` for current year) and flexible formatting (`ddmmyyyy`, `dd-mm-yyyy`, etc.).

---


## [0.4.0] - 2026-05-02

### Added
- **Dashboard Breakdown**: Added a "Liquidity vs Savings" breakdown in the Net Worth stat card to better utilize the `isSavings` account flag.

### Fixed
- **Cleanup & Reliability**: 
  - Silenced all diagnostic `console.log` calls in `BackupManager` for a cleaner production console.
  - Verified and confirmed that `excludeFromNet` and `isSavings` flags are correctly integrated into the application logic.
  - Conducted a code audit to ensure all recent React Hook and `setState` lint warnings have been resolved.

- **Code Quality**: Conducted a comprehensive pass to resolve all remaining TypeScript warnings and ESLint errors across the codebase.
- **Backups**: Clicking "Backup Now" in Settings was silently doing nothing if a backup had already run automatically earlier that day. It now always creates a fresh backup immediately, regardless of schedule. Each manual backup creates a new copy in your "Moniq Backups" Drive folder.

---

## [0.3.2] - 2026-04-26

### Added
- **Environment Stabilization**: Integrated ESLint, Prettier, Husky, and lint-staged for consistent code quality.
- **Type Safety Pass**: Conducted a comprehensive pass to remove `any` types and improve TypeScript definitions (Step 2).

### Changed
- **Zustand Refactor**: Sliced the monolithic `dataStore` into domain-specific slices (`transactionSlice`, `budgetSlice`, `categorySlice`, etc.).

### Fixed
- **Store Initialization**: Restored missing transactions and `spreadsheetId` in the database initialization routine.
- **Testing**: Fixed missing `isDeleted` property in `LedgerEngine` mock data for unit tests.

---

## [0.3.1] - 2026-04-25

### Added
- **Project Audit**: Completed a comprehensive code audit and updated technical documentation.

---

## [0.3.0] - 2026-04-25

### Added
- **Trash Management**: Enhanced the "Recently Deleted" page with a tabbed interface and cascading restoration.
- **Soft-Delete Logic**: Implemented the core soft-delete architecture and synchronization logic.
- **UI Filtering**: Updated UI components to filter out soft-deleted entities by default.

### Changed
- **Milestone Update**: Updated documentation and roadmap to reflect the v0.3.0 release.

---

## [0.2.9] - 2026-04-24

### Added
- **Backups**: Implemented the automated tiered backup system.

---

## [0.2.8] - 2026-04-24

### Added
- **Security**: Implemented proactive Google OAuth refresh and session expired UI.
- **Roadmap**: Updated the roadmap with onboarding and synchronization improvements.

### Fixed
- **Onboarding**: Prevented the onboarding modal from appearing before cloud sync completes.

---

## [0.2.6] - 2026-04-19

### Changed
- **Cleanup**: Pruned unused variables in `TransactionDetailPanel.tsx`.
- **Roadmap**: Updated the roadmap and version to 0.2.8.

### Fixed
- **State Store**: Restored missing function signatures in `dataStore.ts`.
- **TypeScript**: Resolved TS2339 errors and pruned unused code.

---

## [0.2.4] - 2026-04-19

### Added
- **UX**: Added contextual help and a head-category combobox to the Categories page.
- **UI**: Refactored `InfoTooltip` into a reusable component.
- **Ordering**: Added optional `sortOrder` field to Payment Methods and Categories.

### Fixed
- **Localization**: Recalculated and persisted currency symbols on updates to currency or locale.

---

## [0.2.3] - 2026-04-19

### Added
- **Google API**: Centralized Google API logic and implemented silent token refresh.

---

## [0.2.1] - 2026-04-19

### Fixed
- **UX**: Removed required validation for initial balance and added a placeholder.

---

## [0.2.0] - 2026-04-19

### Added
- **Sync**: Implemented self-healing sync client initialization.
- **Data Safety**: Implemented hard reset and greenfield data cleanup.
- **Sync v3**: Implemented dynamic column mapping, header repair, and serial date recovery.
- **Trash**: Implemented the "Recently Deleted" workspace with restoration and sorting.
- **Engine**: Replaced `localStorage` with an IndexedDB delta-sync engine.

---

## [0.1.2] - 2026-04-19

### Added
- **UI**: Restructured the transaction modal - method-only for income/expense and head/subhead categories.
- **UX**: Added `InfoTooltips` to the Payment Methods page.
- **Aesthetics**: Added dynamic display of app version from `package.json`.
- **Safety**: Implemented safe deletion with an archive-first flow for accounts, methods, and categories.

### Changed
- **Strategy**: Updated architecture, roadmap, and vision to reflect recent changes.

### Fixed
- **UI**: Updated the destructive color for better visual clarity.
- **UX**: Updated the default method name to match the account name.

---

## [0.1.1] - 2026-04-18

### Added
- **Onboarding**: Implemented curated defaults and an interactive onboarding modal.
- **UX**: Refined the account modal, added tooltips, and switched to description-over-subType.
- **Engine**: Implemented the double-entry ledger engine and refactored types.
- **Engine**: Updated the data store to use ledger entries and refactored computed hooks.
- **UI**: Added a checkbox UI component and updated category grouping.
- **Sync**: Updated Google Sheets sync and CSV export for the ledger schema.
- **Testing**: Setup Vitest and implemented ledger engine unit tests.

### Changed
- **Architecture**: Renamed "Sources" to "Accounts" and updated relationship models.
- **Strategy**: Updated architecture and vision for double-entry accounting.

### Fixed
- **Auth**: Handled expired tokens and redirected to the dashboard on login.
- **Localization**: Improved currency selection and regional number formatting.
- **UI**: Resolved scoping and state regressions in `AddTransactionModal`.

---

## [0.1.0] - 2026-04-11

### Added
- **UX**: Optimized the Home page layout and improved content structure.
- **Aesthetics**: Implemented a dynamic animated background using the `Grainient` component.
- **Aesthetics**: Conducted a brutalist redesign of the login page with Radlush typography.
- **UI**: Overhauled the Add Transaction modal and implemented a hybrid DatePicker.
- **Docs**: Added user flow and desktop UI prototype documentation.
- **UI**: Improved navigation with back-buttons and fixed UI regressions.
- **Platform**: Added global error boundary and PWA support.
- **UI**: Initialized `shadcn/ui` and utility library.
- **Style**: Migrated to Tailwind CSS v4 and cleaned up legacy CSS.
- **Auth**: Integrated Google OAuth and defined data stores.
- **Sync**: Implemented the Google Sheets data sync routine.
- **Initial**: Initial commit for Moniq MVP (Vite, React, Zustand).

### Changed
- **Aesthetics**: Replaced `hover-gradient-brand` with `hover-primary-brand` for consistency.
- **Aesthetics**: Replaced the Login page with the Home page and added conditional navigation.
- **Cleanup**: Removed font files from the root directory.
- **UI**: Streamlined the sidebar and cleaned up profile UI redundancy.
- **UI**: Fine-tuned settings dual-pane scrolling and application scrollbars.
- **UI**: Contained the scrollbar below the top header in the global layout.
- **Docs**: Updated README and restructured documentation into the `docs/` folder.
- **Docs**: Added future scale and UX optimizations to the features list.
- **Environment**: Added `.gitignore` for `.env` files and community standards.
