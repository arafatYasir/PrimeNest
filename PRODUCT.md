# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two-sided marketplace, both parties weighted equally (confirmed):

- **Property owners / sellers:** list and manage their properties, receive inquiries, and respond through the in-platform chat.
- **Buyers / renters:** browse, search, and filter properties, save favorites, and reach the person behind a listing directly in-platform.
- **Secondary: admins** review pending listings and approve or reject them before they go public (role-based access).

## Product Purpose

PrimeNest is a full-stack real estate marketplace that closes the gap between finding a property and actually reaching the person behind it: instead of chasing unanswered calls or unopened emails, parties connect through built-in real-time chat. It brings the entire buying/selling workflow — browsing with rich filters, listing management, saved properties, proposals, and (planned) transactions — into one place, persisting every property, conversation, and transaction so users pick up where they left off.

**Status (confirmed): portfolio / demo project.** Success for the next design work: a polished, coherent end-to-end experience (public site + dashboard) that is worth showing.

## Positioning

Direct party-to-party contact: the person behind a listing is reachable inside the platform in real time (Socket.io, no refresh), replacing phone and email. Combined with admin-approval of listings, every public listing is vetted. A neighboring product could not truthfully copy both the instant party-to-party conversation and the moderated listing pipeline.

## Operating Context

- **Public side:** home, property list with search/filter/sort (price, status, beds, baths, square feet), map-based discovery (Leaflet), property details, contact, about.
- **Dashboard:** overview stats, own-property CRUD (creation requires ≥2 images, Cloudinary uploads), saved properties, profile, inbox conversations, admin pending-properties review.
- New listings enter a **pending** state and go live only after admin approval.
- **Dev environment:** two local servers (Vite frontend + Express backend; no proxy — the frontend calls absolute URLs from `.env`); local Mongo must be a replica set for property/profile transactions; the Clerk webhook creates Mongo user records.

## Capabilities and Constraints

**Confirmed in code:**

- Properties: CRUD, featured, statuses, mine, pending; the public list excludes only `Rejected` (see open gaps).
- Conversations: create + list; `message`, `notification`, `activity`, `proposal` models exist.
- Auth: Clerk Bearer token resolved to the Mongo user; admin role check. Cloudinary image storage (5 MB per file). Rate limits: 500 req/10 min global, 10/min for save/unsave.

**Open decision (confirmed as "planned, not built"):**

- **Payments / transactions** — the README claims Stripe test-mode payments and a transactions dashboard; there is no Stripe dependency in either app and no transactions route/page (`/dashboard/transactions` is a dead sidebar link). Treat as planned, not built.

**Known gaps (repo evidence, unresolved):**

- Chat is not end-to-end: no messages API, no socket send/receive events; the inbox is a UI placeholder over existing models.
- Proposals: model + placeholder UI only; no route.
- Public `GET /properties` exposes `Pending` listings despite the README's approval-gating claim.

**Build constraints:** the frontend build must pass strict TypeScript (`verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnused*`) and eslint; there are no tests, test runner, migrations, or codegen.

## Brand Commitments

- Name: **PrimeNest**.
- Voice lines (README; confirmed as the product story): "close the gap between finding a property and actually reaching the person behind it," "no more chasing unanswered calls or emails," "find your next place — and actually talk to the person on the other side."
- No logo or visual assets found in the repo; do not assume any.

## Evidence on Hand

- `README.md`: feature list, tech-stack table, Stripe test-card note (an unimplemented capability), placeholder live URL (`your-prime-nest.vercel.app`), one screenshot asset.
- **Absences future work must not fabricate:** Stripe/payments, a working transactions dashboard, end-to-end chat messages, a proposals flow, testimonials or customer evidence, a real live deployment.

## Product Principles

1. **Directness:** the person behind the listing is reachable in-platform; chat is the core, not an afterthought.
2. **One place for the whole workflow:** search → contact → manage → (eventually) transact, with persistent state.
3. **Trusted marketplace:** admin approval gates public visibility; only vetted listings go live.
4. **Both parties equal:** design decisions favor neither side; the shared chat core serves both.
5. **Honest scope:** portfolio/demo status — polish a coherent end-to-end experience; never claim un-built features.
