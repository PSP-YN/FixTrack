# Original Idea and History — FixTrack

## Reconstructed intent
Provide an accessible repair-shop workspace where staff can register a device repair, capture customer/device issue details, assign a ticket reference, update progress and let the customer check status without repeatedly calling the shop.

This intent is reconstructed from README and UI. No customer interviews or signed repair-shop requirements were found.

## Current implementation boundary
The current repository is a browser prototype. Local ticket state is not a shared, durable backend for multiple shop staff and customer devices. The public tracking page uses sample ticket references instead of the tickets created during the current session.

## Unknowns
- Repair shop segment: mobile phones, laptops, appliances, vehicles or general devices.
- Customer intake, technician assignment, parts and quote approval requirements.
- Notification, payment, warranty and return workflows.
- Customer privacy, role and retention requirements.
- Whether shops will pay per seat/location or prefer existing POS/repair software.
- No real shop, repeat usage, paid customer or revenue was verified.