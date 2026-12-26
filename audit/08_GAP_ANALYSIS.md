# Gap Analysis — FixTrack

## P0 — Product journey correctness
- **FX-P0-01 — New tickets cannot be tracked.** The /track page only accepts hardcoded sample references and cannot retrieve ticket records created in the local intake flow. Fix the core path before adding more features.
- **FX-P0-02 — No shared source of truth.** Browser-local state cannot support multiple staff members, customer devices or reliable status updates. Add a durable backend/API with per-shop tenancy.
- **FX-P0-03 — No customer/staff authorization.** Once data is centralized, staff actions, customer lookup, technician access and shop ownership need explicit authorization.
- **FX-P0-04 — Ticket references are not a secure authentication token.** Use unguessable references plus rate limiting and minimal public status fields; never expose customer contact/address or internal technician notes on public tracking.

## P1 — Repair-shop workflow
- Define repair intake, diagnostic assessment, quote, customer approval, parts wait, repair, QA, ready, pickup, cancellation and warranty states.
- Capture evidence/consent for device handover and condition; minimise sensitive customer data.
- Add technician assignment, internal notes and role permissions.
- Add status notification with customer opt-in and delivery retry.
- Ensure ticket changes have actor, timestamp and audit history.

## P2 — Commercial readiness
- Pick one vertical (e.g. phone/laptop repair shops) and interview 10 operators.
- Test actual daily workflow alongside existing registers/WhatsApp/repair POS.
- Prove repeated shop usage and paid willingness before building inventory, payment or analytics modules.