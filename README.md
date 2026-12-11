# FixTrack

FixTrack is a service-desk workspace concept for independent device repair centres. It brings repair intake, ticket status, customer details and customer-facing status lookup into one focused workflow.

## Current MVP

- Repair queue dashboard with live ticket counts and pipeline breakdown.
- Search and status filtering across service tickets.
- Create new repair tickets with customer, phone, device and issue details.
- Update a ticket through six repair stages.
- Copy/share a ticket reference for customer follow-up.
- Customer tracking page at `/track` with sample ticket references.
- Responsive desktop and mobile layouts.
- Demo records persist in browser local storage.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important demo limitation

This hackathon MVP currently stores newly created tickets in the browser's local storage. The customer tracking page uses sample records. It does not yet synchronize shop-created tickets across different devices or browsers. A production deployment needs a shared database and authentication before it can be used for real customer records.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS 4
- Lucide icons

## Build verification

```bash
npm run build
```
