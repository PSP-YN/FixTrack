# Synthetic repair-triage dataset

`repair_triage_seed.csv` is a **synthetic** dataset created for the FixTrack hackathon submission. It is not collected from a real repair shop and does not describe any real person, device or repair job.

## Contents

- 24 rows, 2 columns, UTF-8 CSV.
- `instruction` — a repair-triage question phrased the way a shop technician might ask it.
- `response` — a short triage answer covering priority, intake details, safe checks and escalation.

The examples are generic phone/laptop fault scenarios (charging, overheating, cracked screens, liquid damage, keyboard faults). Answers describe safe handling practice only; they are not a substitute for manufacturer service documentation.

## Personal data

The dataset contains **no personal data**: no customer names, phone numbers, email addresses, postal addresses, ticket IDs, serial numbers or account identifiers. It contains no records of real individuals and no scraped or customer-derived content.

## Provenance and use

- Written by the FixTrack team for the Rack It Up 2026 hackathon, December 2026.
- Synthetic by construction; no real-world data was used to generate it.
- Not loaded by the FixTrack app at runtime. The MVP reads no dataset — it is seed material for a possible future triage assistant.
- Any similarity to a real repair case is coincidental.
