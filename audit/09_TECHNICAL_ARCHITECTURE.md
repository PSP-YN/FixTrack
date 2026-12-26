# Technical Architecture — FixTrack

## Current architecture
React/Vite frontend stores ticket state locally in the browser. The staff intake flow and public tracking page do not share a backend; the tracking page has hardcoded example references.

## Target architecture
1. Authenticated staff portal with shop/workspace membership.
2. Durable relational ticket store with tenant/shop ID, customer, device, issue, status, technician, timestamps and audit events.
3. Server-generated high-entropy public tracking token, stored hashed; public endpoint returns only safe status fields.
4. Staff API enforces role and shop ownership for every mutation.
5. Status state machine validates allowed transitions and records actor/reason.
6. Notification outbox sends opt-in email/SMS without exposing internal notes.
7. Retention and deletion policy for contact details, device identifiers and repair evidence.

Do not add microservices or AI to the first repair-ticket MVP. A modular monolith with a relational database is sufficient.