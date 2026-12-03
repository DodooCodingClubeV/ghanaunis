# GhanaUnis data schema

> **Status: DRAFT for approval by Debbie's team (content) and Priscilla's team (approval).** Column names may change until approved. Code must follow this file once it is approved.

## General rules

- Files live in `data/` as **CSV, UTF-8, comma-separated, with one header row**.
- Column names are `lower_snake_case`.
- **Every row carries `source_url` and `checked_date`.** No source, no row.
- Dates use `YYYY-MM-DD`.
- **An empty cell means "missing"** and the site shows it as missing. Never use `0`, `N/A` or a guess in place of missing data.
- IDs are short, lowercase and stable (e.g. `ug`, `knust`, `ug-bsc-computer-science`). Never reuse or change an ID once published.
- Money is in Ghana cedis (GHS), digits only, no commas or symbols (e.g. `4500`).
- No personal student data in any file.

## `data/universities.csv`

One row per university.

| Column | Required | Type | Meaning |
|---|---|---|---|
| `university_id` | yes | id | Unique ID, e.g. `knust` |
| `name` | yes | text | Full official name |
| `short_name` | no | text | Common short name, e.g. `KNUST` |
| `type` | yes | one of: `public`, `private`, `technical`, `other` | Type of institution |
| `region` | yes | text | One of Ghana's 16 regions, spelled as the official list |
| `town` | no | text | Main campus town |
| `website` | no | url | Official website |
| `source_url` | yes | url | Official page the row was checked against |
| `checked_date` | yes | date | When it was checked |

## `data/programmes.csv`

One row per programme at one university.

| Column | Required | Type | Meaning |
|---|---|---|---|
| `programme_id` | yes | id | Unique ID, e.g. `knust-bsc-computer-science` |
| `university_id` | yes | id | Must match a row in `universities.csv` |
| `name` | yes | text | Official programme name |
| `field` | yes | text | Field of study, from an agreed list (to be agreed) |
| `level` | yes | one of: `certificate`, `diploma`, `hnd`, `degree` | Level |
| `duration_years` | no | number | Normal length in years |
| `core_requirements` | no | text | Required core WASSCE subjects and grades, as officially written |
| `elective_requirements` | no | text | Required elective subjects and grades, as officially written |
| `cut_off_aggregate` | no | number | Published cut-off aggregate (lower is better) |
| `cut_off_year` | no | number | Admission year the cut-off applies to |
| `fees_ghs` | no | number | Published fees per year in GHS |
| `fees_note` | no | text | What the fee covers (e.g. "freshers, non-residential") |
| `source_url` | yes | url | Official page the row was checked against |
| `checked_date` | yes | date | When it was checked |

> **Open question for Debbie's team:** if requirements, cut-off and fees come from different official pages, do we need a separate source and date per figure (e.g. `cut_off_source_url`, `fees_source_url`)? Rule 1 says every figure has a source and a date.

## `data/opportunities.csv`

Scholarships and other opportunities.

| Column | Required | Type | Meaning |
|---|---|---|---|
| `opportunity_id` | yes | id | Unique ID |
| `title` | yes | text | Name of the opportunity |
| `type` | yes | one of: `scholarship`, `bursary`, `loan`, `other` | Kind of opportunity |
| `provider` | yes | text | Who offers it |
| `deadline` | no | date | Application deadline |
| `summary` | no | text | One or two plain sentences |
| `apply_url` | no | url | Where to apply |
| `sponsored` | yes | `yes` or `no` | Paid placement. If `yes`, the site labels it "Sponsored" |
| `source_url` | yes | url | Official page the row was checked against |
| `checked_date` | yes | date | When it was checked |

## Calculated values (not stored)

Aggregates, eligibility and ranking scores are **never typed into the data files**. Code calculates them from the columns above, with tests. See `docs/ranking-method.md` once written.
