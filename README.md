# SkillSwap

**Roll Number:** `[2601010016]`

SkillSwap is a peer skill exchange web app where students pay each other in time credits. Built with React + Vite, plain CSS, and `localStorage` persistence (no backend or login required).

## Completed Features

- **Landing & Navigation**:
  - Displays `Roll Number: [2601010016]` prominently in the header.
  - Tab navigation across **Marketplace**, **Wallet**, **My Sessions**, and **Mentor Desk**.
  - Member switcher dropdown for 4 demo members (`Aarav Sharma`, `Priya Nair`, `Rohan Verma`, `Meera Iyer`) that updates all views immediately.
  - **Reset Demo** button to regenerate seed data relative to the current time.
- **Marketplace**:
  - 12+ seeded skill offers displaying title, mentor, category, level (`Beginner`/`Intermediate`/`Advanced`), duration (`30` or `60` min), cost (`1–5` credits), average rating, and open slot count.
  - Combined search (by title or mentor), category filter, level filter, and sort (highest rated, lowest cost, highest cost).
  - Enforces 7-day slot window, disables booking on fully booked offers (`Fully Booked`) and own offers.
- **Wallet**:
  - Every member starts with `10` credits.
  - Balance is always dynamically calculated as `10 + sum of ledger entries`.
  - Ledger displays date, type (`booking`, `refund`, `earning`), booking ID, and credit amount.
- **Booking Validation & Engine (`src/logic/skillSwapEngine.js`)**:
  - All `bookSession`, `cancelBooking`, `completeBooking`, `rateBooking`, and `createOffer` logic and validation live in one module.
  - Blocks booking with specific error messages for: own offer, past or taken slot, 3 active `Booked` sessions limit, overlapping session times, and insufficient credits.
  - Deducts credits immediately on booking, records a ledger entry, and issues a unique booking ID (`BK-xxxx`).
- **My Sessions**:
  - Lists learner bookings with booking ID, skill, mentor, time range, credits, and status (`Booked`, `Completed`, `Cancelled`).
  - Cancellation policy: full refund if cancelled `>= 2` hours before start; `Math.floor(cost * 0.5)` if `< 2` hours before start. Frees the slot and logs the refund in the ledger.
  - Completed sessions can be rated `1–5` exactly once, updating the offer's average rating.
- **Mentor Desk**:
  - Form to create new offers with validation for title, category, level, duration, cost (`1–5`), and at least one future slot within 7 days.
  - Lists bookings on the mentor's offers sorted by start time.
  - **Mark Completed** works only for `Booked` sessions after their start time, crediting the mentor with an `earning` ledger entry.
- **Seed Data**:
  - Relative to initial load or reset time, including: a `Booked` session already started (`BK-1001`), a `Booked` session starting in 1 hour (`BK-1002`), a `Booked` session starting in 5 hours (`BK-1003`), a `Completed` unrated session (`BK-1004`), and a fully booked offer (`offer-12`).

## Running Locally & Verification

```bash
npm install
npm run dev       # Start local dev server
node --test tests/skillSwapEngine.test.mjs  # Run business-rule unit tests
npm run lint      # Run oxlint
npm run build     # Build production bundle in dist/
```

## Deploying to Vercel

Push this repository to GitHub (or run `npx vercel`) and import it in Vercel. Vercel automatically detects Vite (`npm run build` -> `dist/`).

## AI Tools Used

- **Antigravity (Google DeepMind)** — used for project scaffolding, core engine implementation, UI components, CSS styling, and automated unit test verification.

## Known Issues & Limitations

- All data is stored in browser `localStorage` (`skillswap_state_v1`), so state is per-browser and does not sync across devices.
- Time-based UI states (e.g., whether a session has passed its start time for **Mark Completed** or crossed the 2-hour cancellation threshold) evaluate on render/action rather than via a background 1-second interval timer; clicking a tab or action always uses the real current time.
- `oxlint` reports 4 minor `react(purity)` warnings for reading `Date.now()` / `new Date()` during component render.
