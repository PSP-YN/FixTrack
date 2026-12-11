# FixTrack

FixTrack is a service-desk workspace concept for independent device repair centres. It brings repair intake, ticket status, customer details and customer-facing status lookup into one focused workflow.

## Current MVP

- Repair queue dashboard with live ticket counts and pipeline breakdown.
- Search and status filtering across service tickets.
- Create new repair tickets with customer, phone, device and issue details.
- Update a ticket through six repair stages.
- Copy/share a ticket reference for customer follow-up.
- Customer tracking page at `/track` with three hardcoded sample ticket references.
- Responsive desktop and mobile layouts.
- Demo records persist in browser local storage.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important demo limitation

This hackathon MVP stores newly created tickets in the browser's local storage only.

The customer tracking page at `/track` does **not** read those tickets. It recognises three hardcoded sample references (`FX-2026-0842`, `FX-2026-0839`, `FX-2026-0837`), so a ticket created in the dashboard cannot be looked up on `/track` — not even in the same browser. Linking the two views requires the shared database described below.

There is also no authentication, no multi-user access control, no notifications, no audit history and no export or backup of stored tickets. A production deployment needs a shared database and shop authentication before it can be used for real customer records.

The six seed tickets and the three tracking records are fictional demo data. Do not enter real customer details into the demo.

## Synthetic data

`data/repair_triage_seed.csv` is a small **synthetic** dataset: 24 repair-triage instruction/response pairs written for this hackathon. It contains no real customer records and no personal data (no names, phone numbers, emails or addresses). It is reference material for a future triage assistant and is not loaded by the app at runtime. See [`data/README.md`](data/README.md).

## Submission artifacts

- `docs/RackItUp-FixTrack.pptx` / `.pdf` — Rack It Up 2026 presentation (7 slides).
- `docs/FixTrack-demo.mp4` — narrated demo, 1 min 14 s.
- `docs/FixTrack-demo.srt` — transcript of the demo narration.
- `docs/FixTrack-voiceover.wav` — voiceover source audio.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS 4
- Lucide icons

## Build verification

```bash
npm run build
```
