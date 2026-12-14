# SkillSwap

**Roll Number:** 2601010016
**Live link:** [ADD VERCEL LINK]

A peer skill exchange where students teach what they know, book sessions with each other and pay in time credits instead of money.

React + Vite + plain CSS. Data is stored in localStorage. No backend, login or API keys.

## Completed features
- Marketplace: 12+ seed offers with all details, search, category, level, and duration filters, sorting, Fully Booked, own-offer block, Grid/List toggle, and category pictorials
- Wallet: 10 starting credits, balance always calculated from the ledger
- Booking: all five blocks with specific messages, unique booking ID, one learner per slot
- My Sessions: cancel with the 2-hour rule, slot release, one rating per completed session
- Mentor Desk: validated offer creation, bookings sorted by time, complete only after start
- Demo member switcher, Reset Demo, persistence, responsive layout, bilingual User Manual (English & Hindi)
- 4 themes (Warm Atelier, Midnight Studio, Nordic Mint, Classic Slate) with blurred background and smooth CSS animations

## AI chatbot
- **What it does:** Answers questions about your live credit balance, recommends affordable open sessions, explains booking/refund/mentor rules, evaluates math expressions, and answers general study/coding/design questions.
- **How it works:** Local rule-based & state-aware assistant running directly in the browser (`src/components/AiChatbot.jsx`), with no external API keys required.
- **How to open it:** Click the floating **Ask SkillSwap AI** button in the bottom-right corner.
- **Limits:** Cannot book, cancel, or complete sessions on your behalf, and does not connect to a cloud LLM.

## How to use
1. Pick a demo member.
2. Search the Marketplace, open an offer's slots and click Book.
3. Check the deduction in Wallet and the session in My Sessions.
4. Switch to the mentor and use Mentor Desk to mark it completed after its start time.
5. Switch back to the learner and rate it.

## Credit rules
- Everyone starts with 10 credits; a session costs 1 to 5.
- Cancel 2 hours or more before start for a full refund; later, 50% rounded down.
- The mentor is paid only when the session is marked completed.

All rules are in `src/logic/skillSwapEngine.js`; screens are in `src/App.jsx` and `src/components/`.

## Demo script (press Reset Demo first)
| Scenario | Steps |
|---|---|
| Limit of 3 | Book 3 open slots across different times, then try a 4th booking |
| Not enough credits | Switch to a member with fewer credits than an offer's cost and click Book |
| Overlap | Book a slot whose time overlaps one of your existing `Booked` sessions |
| Own offer | Try to book an offer where you are the mentor (disabled & blocked in logic) |
| Slot taken | Try to book a slot already reserved by another learner |
| Past slot | Try to book a slot whose start time is in the past |
| Successful booking | Book any open slot, then check Wallet for the ledger deduction |
| 50% refund (`< 2h`) | Aarav: cancel `BK-1002` (starts in 1 hour, cost 4 → 2 credit refund) |
| Full refund (`>= 2h`) | Aarav: cancel `BK-1003` (starts in 5 hours, cost 2 → 2 credit refund) |
| Complete session | Aarav: Mentor Desk → Mark Completed on `BK-1001` (already started) |
| Rate once | Rohan: My Sessions → rate `BK-1004` (Completed & unrated) |

## AI tools used
- Claude
- Antigravity

## Development tools
- Git (version control)
- GitHub (source code hosting)

## Known issues
- Data is per browser; other devices do not share it.
- Booking overlap checks your sessions as a learner, not the ones you are teaching.
- A mentor can create two different offers with slots at the same time.
- Editing or deleting offers is not supported.
- Optional enhancements (CSV export, calendar, leaderboard) are not included.
