# Risk Register — FixTrack

| ID | Risk | Severity | Mitigation |
|---|---|---|---|
| FX-R01 | Newly created tickets cannot be tracked | Critical product | Shared backend and end-to-end acceptance. |
| FX-R02 | LocalStorage tampering/loss | High | Server-side source of truth and backups. |
| FX-R03 | Public tracking leaks customer/device information | High | High-entropy token, minimal public fields and rate limits. |
| FX-R04 | Cross-shop records exposed after backend conversion | High | Tenant RLS and server-side authorization. |
| FX-R05 | Unauthorized status changes | High | Role-guarded state machine and append-only audit. |
| FX-R06 | Notification sent without customer consent | Medium | Opt-in, preferences and delivery audit. |
| FX-R07 | Low willingness-to-pay vs free substitutes | High commercial | Paid pilot and measured workflow improvement. |

Ratings are preliminary and based on the prototype as inspected.