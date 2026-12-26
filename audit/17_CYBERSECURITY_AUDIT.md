# Cybersecurity and Privacy Review — FixTrack

**Scope:** targeted README/frontend review; not a penetration test.

## Findings
- **FX-SEC-01 (High):** Browser-local tickets are not a secure shared data store; localStorage content can be modified by the user and exposed to same-origin scripts.
- **FX-SEC-02 (High):** Public tracking page's hardcoded sample references do not represent a secure access mechanism for real tickets.
- **FX-SEC-03 (High before cloud conversion):** A future shared backend must prevent cross-shop reads/writes and restrict staff roles.
- **FX-SEC-04 (Medium):** Ticket IDs should not be sequential/guessable if used in public tracking. Use random tracking tokens and rate limit.
- **FX-SEC-05 (Medium):** Public status page must exclude customer contact, home address, device serial/IMEI, internal notes, quotation and parts detail.
- **FX-SEC-06 (Medium):** Add retention/deletion and customer consent for device condition photos and personal data.

## Threat scenarios
A visitor guesses or reuses a sample reference; a user edits localStorage status; one shop customer accesses another customer's ticket after centralization; a public tracking endpoint leaks private notes or device identifiers.

No exploit or test was run. No live backend exists in the inspected prototype.