# Testing and QA — FixTrack

## Audit-session result
- npm install/build/lint: NOT RUN.
- Automated tests: none observed in the inspected tree; NOT RUN.
- Ticket creation → reference → public tracking: not accepted end-to-end.
- Multi-device synchronization: NOT AVAILABLE / NOT TESTED.
- Customer/staff auth: not implemented in inspected version.
- Notifications and database: not tested.

## Required acceptance
1. Create a new repair ticket and track it from a separate browser/device.
2. Unknown/random ticket reference returns no data and is rate-limited.
3. Public tracking reveals only approved status and timestamps.
4. Staff role boundaries and shop tenancy are tested with two accounts.
5. Duplicate ticket submit and retry are idempotent.
6. All status transitions follow a server-side state machine.
7. Customer opt-in/opt-out for notifications.
8. LocalStorage tampering cannot modify server truth.
9. Keyboard, mobile, contrast and screen-reader checks.
10. Retention/deletion and audit export test.