# Feature Inventory — FixTrack

| Feature | Evidence | Status / boundary |
|---|---|---|
| Repair ticket intake UI | React app | Prototype; local state |
| Ticket/reference generation | Frontend logic | Not durable across users/devices |
| Ticket status updates | Local UI state | Not shared shop workflow |
| Customer tracking page | /track route | Sample references only; cannot retrieve newly created tickets |
| Staff/customer identity | No shared auth service observed | Not implemented |
| Database/API | No production backend observed | Not implemented |
| Notifications/SMS/email | Not established | Not implemented |
| Quotes/parts/payment/warranty | Not established | Not implemented |
| Tests | No test suite evidence in inspected tree | Not established |
| Deployment | README describes demo | Live production acceptance not verified |

## Critical broken journey
A staff member can create a local ticket, but the customer-facing tracking page cannot look up that newly created ticket. This prevents the core end-to-end value proposition from working across staff and customer devices.