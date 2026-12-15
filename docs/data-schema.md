# GhanaUnis data schema

> **Version 1.1, 15 Dec 2026. Status: pending approval by Priscilla's team.** v1.0 (14 Dec 2026) is approved. v1.1 adds the columns Priscilla suggested (see "Changes in v1.1"). Once this file is merged into `main`, it is the agreed schema: column names do not change without a new pull request, and code must follow it.
>
> Content owner: Debbie's team. Approval: Priscilla's team.

## Scope (agreed for Phase 1)

- **Institutions:** public universities, technical universities, private universities, colleges of education, and nursing, midwifery and other health colleges.
- **Programmes:** undergraduate only (certificate, diploma, HND, degree). Postgraduate is out of scope for now.
- **Fees:** the published annual fee for a **first-year Ghanaian student** (`fees_ghs`), plus the international fee where the institution publishes one (from v1.1). Continuing-student fees are not captured in Phase 1.

## General rules

- Files live in `data/` as **CSV, UTF-8, comma-separated, with one header row**, columns in the order listed below.
- Column names are `lower_snake_case`.
- **Every row carries `source_url` and `checked_date`.** No source, no row.
- Dates use `YYYY-MM-DD`. Academic years use `YYYY/YYYY`, e.g. `2026/2027`.
- **An empty cell means "missing"** and the site shows it as missing. Never use `0`, `N/A`, `-` or a guess in place of missing data.
- When a column the source *should* give is left empty, name it in `missing_fields` so the checker knows it was looked for and not found.
- IDs are short, lowercase, use hyphens, and are stable (e.g. `ug`, `knust`, `ug-bsc-computer-science`). Never reuse or change an ID once published.
- Money is in Ghana cedis (GHS), digits only, no commas or symbols (e.g. `4500`, `4500.50`). The one exception is `international_fees`, which is in the currency the source uses, named in `international_fees_currency`.
- Lists inside one cell are separated by a semicolon and a space (`; `).
- Text copied from a source is copied **word for word**. Do not tidy, shorten or translate it.
- No personal student data in any file. `checked_by` holds a team member's first name only.

## `data/universities.csv`

One row per institution.

| # | Column | Required | Type | Meaning |
|---|---|---|---|---|
| 1 | `university_id` | yes | id | Unique ID, e.g. `knust` |
| 2 | `name` | yes | text | Full official name, as on the institution's own site |
| 3 | `short_name` | no | text | Name students usually use, e.g. `KNUST` |
| 4 | `type` | yes | one of: `public`, `technical`, `private`, `college_of_education`, `health_college`, `other` | Type of institution. `health_college` covers nursing, midwifery and other health training colleges |
| 5 | `region` | yes | one of the 16 regions (list below) | Region of the main campus |
| 6 | `town` | yes | text | Town or city of the main campus |
| 7 | `campuses` | no | list | Other campuses, if any |
| 8 | `accreditation_status` | no | text | Status word for word as the accrediting body (GTEC) shows it |
| 9 | `website` | yes | url | Official website, starting `https://` |
| 10 | `admissions_url` | no | url | Official admissions page or PDF |
| 11 | `application_fee_ghs` | no | number | Application form fee for Ghanaian applicants |
| 12 | `source_url` | yes | url | Exact official page or PDF the row was checked against |
| 13 | `checked_date` | yes | date | Date the row was last checked against its source(s) |
| 14 | `checked_by` | yes | text | First name of the person who checked it |
| 15 | `missing_fields` | if any | list | Columns left empty because the source does not give them |
| 16 | `notes` | no | text | Anything a checker or developer needs to know |
| 17 | `year_established` | no | number | Year the institution was established, `YYYY`, as the source states it. If the institution changed status (e.g. polytechnic to technical university), explain in `notes` |
| 18 | `contact_phone` | no | list | Official office phone numbers (main or admissions office), copied as written. Never a named staff member's number |
| 19 | `contact_email` | no | list | Official office email addresses (main or admissions office). Never a named staff member's address |
| 20 | `postal_address` | no | text | Postal address word for word, e.g. `P. O. Box LG 25, Legon` |
| 21 | `digital_address` | no | text | GhanaPost GPS digital address, if the source gives one |
| 22 | `intake_months` | no | list | Month(s) new students start, e.g. `August; January`. A programme with a different intake says so in its `notes` |
| 23 | `application_deadline` | no | date | Closing date for applications in the current admission cycle |
| 24 | `application_deadline_year` | if deadline given | academic year | Admission year the deadline applies to, e.g. `2026/2027` |
| 25 | `application_deadline_source_url` | if deadline given | url | Official admissions notice the deadline comes from |
| 26 | `accommodation_available` | no | `yes` or `no` | Whether the institution offers student accommodation. Empty if the source does not say |
| 27 | `accommodation_note` | no | text | What the source says about accommodation, word for word |

## `data/programmes.csv`

One row per undergraduate programme at one institution. If a programme runs at more than one campus with different requirements or fees, use one row per campus and add the campus to the `programme_id`. The same applies to modes of study: if a programme's fee or requirements differ by mode, use one row per mode and add the mode to the `programme_id` (e.g. `ucc-bed-basic-education-distance`).

| # | Column | Required | Type | Meaning |
|---|---|---|---|---|
| 1 | `programme_id` | yes | id | `university_id`, then a short programme code, e.g. `knust-bsc-computer-science` |
| 2 | `university_id` | yes | id | Must match a row in `universities.csv` |
| 3 | `name` | yes | text | Official programme name, as written by the institution |
| 4 | `qualification` | yes | text | Award as written, e.g. `BSc`, `BA`, `BEd`, `HND`, `Diploma` |
| 5 | `level` | yes | one of: `certificate`, `diploma`, `hnd`, `degree` | Level of the award |
| 6 | `field` | yes | one of the agreed fields (list below) | Broad subject area, used for the field filter |
| 7 | `faculty` | no | text | Faculty, college or school that runs it |
| 8 | `campus` | no | text | Campus where it is taught |
| 9 | `duration_years` | yes | number | Normal length in years |
| 10 | `core_requirements` | yes | text | Core WASSCE subjects and grades, **word for word** from the source |
| 11 | `elective_requirements` | yes | text | Elective subjects and grades, **word for word** from the source |
| 12 | `core_subjects` | no | list | Core subjects named in the requirement, e.g. `English Language; Core Mathematics; Integrated Science` |
| 13 | `core_min_grade` | no | text | Lowest core grade accepted, as written, e.g. `C6` |
| 14 | `elective_subjects` | no | list | Elective subjects named. Write `any` if the source allows any three |
| 15 | `elective_min_grade` | no | text | Lowest elective grade accepted, as written |
| 16 | `other_requirements` | no | list | Extra conditions: interview, aptitude test, portfolio, age limit, etc. |
| 17 | `cut_off_aggregate` | if published | number | Highest aggregate admitted (lower is better), whole number |
| 18 | `cut_off_year` | if cut-off given | academic year | Admission year the cut-off applies to, e.g. `2026/2027` |
| 19 | `cut_off_source_url` | if cut-off given | url | Official page or PDF the cut-off comes from |
| 20 | `fees_ghs` | if published | number | Annual fee for a first-year Ghanaian student |
| 21 | `fees_academic_year` | if fee given | academic year | Year the fee applies to, e.g. `2026/2027` |
| 22 | `fees_note` | no | text | What the fee covers, as the source says (e.g. "regular, non-residential") |
| 23 | `fees_source_url` | if fee given | url | Official page or PDF the fee comes from |
| 24 | `careers` | no | list | Careers the institution itself lists for the programme |
| 25 | `source_url` | yes | url | Official page or PDF for the programme and its entry requirements |
| 26 | `checked_date` | yes | date | Date the whole row was last checked against **all** its sources |
| 27 | `checked_by` | yes | text | First name of the person who checked it |
| 28 | `missing_fields` | if any | list | Columns left empty because the source does not give them |
| 29 | `notes` | no | text | Anything a checker or developer needs to know |
| 30 | `study_modes` | no | list, from: `regular`, `weekend`, `evening`, `distance`, `sandwich` | Modes the programme is offered in. `fees_ghs` is the fee for the mode named in `fees_note` |
| 31 | `international_fees` | if published | number | Annual fee for a first-year international student, digits only |
| 32 | `international_fees_currency` | if international fee given | text | Currency code as the source uses it, e.g. `USD`, `GHS` |
| 33 | `international_fees_academic_year` | if international fee given | academic year | Year the international fee applies to, e.g. `2026/2027` |
| 34 | `international_fees_source_url` | if international fee given | url | Official page or PDF the international fee comes from |

**Why three source columns:** requirements, cut-offs and fees are usually published in different documents (admissions brochure, cut-off list, fee schedule). Rule 1 says every figure has a source, so the cut-off and the fee each carry their own link. `checked_date` covers all three: the checker confirms every figure in the row on that date.

**Why both word-for-word and split requirement columns:** `core_requirements` and `elective_requirements` are what the site shows, so students see exactly what the institution wrote. The split columns (12 to 15) are optional for now; they let code check eligibility later (Phase 2 results matcher) without anyone re-reading the sources.

## `data/opportunities.csv`

Scholarships and other opportunities.

| # | Column | Required | Type | Meaning |
|---|---|---|---|---|
| 1 | `opportunity_id` | yes | id | Unique ID |
| 2 | `title` | yes | text | Name of the opportunity |
| 3 | `type` | yes | one of: `scholarship`, `bursary`, `loan`, `other` | Kind of opportunity |
| 4 | `provider` | yes | text | Who offers it |
| 5 | `deadline` | no | date | Application deadline |
| 6 | `summary` | no | text | One or two plain sentences |
| 7 | `apply_url` | no | url | Where to apply |
| 8 | `sponsored` | yes | `yes` or `no` | Paid placement. If `yes`, the site labels it "Sponsored" |
| 9 | `source_url` | yes | url | Official page the row was checked against |
| 10 | `checked_date` | yes | date | When it was checked |
| 11 | `checked_by` | yes | text | First name of the person who checked it |
| 12 | `notes` | no | text | Anything a checker needs to know |

## Agreed lists

### Regions (`universities.region`)

Ahafo, Ashanti, Bono, Bono East, Central, Eastern, Greater Accra, North East, Northern, Oti, Savannah, Upper East, Upper West, Volta, Western, Western North.

### Fields (`programmes.field`)

| Field | Covers, for example |
|---|---|
| Agriculture | Agriculture, agribusiness, forestry, fisheries, food science |
| Arts and Design | Fine art, graphic design, fashion, music, theatre, film |
| Built Environment | Architecture, planning, building technology, quantity surveying, real estate |
| Business | Accounting, banking, finance, marketing, management, procurement, hospitality |
| Computing | Computer science, IT, information systems, data science, cyber security |
| Education | All teacher-training programmes (BEd, Diploma in Education) |
| Engineering | All engineering programmes, mechanical to electrical to civil |
| Health | Nursing, midwifery, medicine, pharmacy, allied health, public health |
| Humanities and Languages | Languages, linguistics, history, philosophy, religion, English |
| Law | LLB and other law programmes |
| Natural Sciences | Mathematics, statistics, physics, chemistry, biology, earth sciences |
| Social Sciences | Economics, psychology, sociology, political science, geography, communication |

If a programme fits two fields, pick the one the institution's own faculty falls under. If none fits, use the closest field and say so in `notes`; the team adds a new field only by changing this file.

## Entry sheet and handover for checking

> **Proposal for Priscilla to agree (issue #10 and #11).**

- Data is entered in the Google Sheet **"GhanaUnis Data Entry"**, one tab per CSV file, with the same columns in the same order, plus one sheet-only column at the end: `status`.
- `status` is one of: `draft` → `ready_for_check` → `approved`, or `needs_fix`.
  1. The data team enters a row, sets `status` to `ready_for_check`.
  2. Priscilla's team checks every figure against the linked sources, then fills `checked_date` and `checked_by` and sets `approved`, or sets `needs_fix` and logs the problem in the error log.
  3. The data team fixes `needs_fix` rows and sets them back to `ready_for_check`.
- Only `approved` rows go into `data/*.csv`. To export: filter to `approved`, download the tab as CSV, delete the `status` column, and open a pull request. The `status` column is never stored in the repository.

## Calculated values (not stored)

Aggregates, eligibility and ranking scores are **never typed into the data files**. Code calculates them from the columns above, with tests. See `docs/ranking-method.md` once written.

## Changes in v1.1 (15 Dec 2026)

Suggested by Priscilla. All new columns are added at the end of their table, so no existing column moves or is renamed.

- Universities: new columns `year_established`, `contact_phone`, `contact_email`, `postal_address`, `digital_address`, `intake_months`, `application_deadline`, `application_deadline_year`, `application_deadline_source_url`, `accommodation_available`, `accommodation_note`.
- Programmes: new columns `study_modes`, `international_fees`, `international_fees_currency`, `international_fees_academic_year`, `international_fees_source_url`. New rule: one row per mode of study when fees or requirements differ by mode.
- Scope: international fees are now captured where published.

## Changes from the earlier draft (v1.0)

- Universities: `town` now required; `type` adds `college_of_education` and `health_college`; new columns `campuses`, `accreditation_status`, `admissions_url`, `application_fee_ghs`, `checked_by`, `missing_fields`, `notes`; `website` now required.
- Programmes: new columns `qualification`, `faculty`, `campus`, `core_subjects`, `core_min_grade`, `elective_subjects`, `elective_min_grade`, `other_requirements`, `cut_off_source_url`, `fees_academic_year`, `fees_source_url`, `careers`, `checked_by`, `missing_fields`, `notes`. `cut_off_year` is now an academic year (`2026/2027`) instead of a number. `duration_years`, `core_requirements` and `elective_requirements` are now required. Field list agreed.
- Opportunities: new columns `checked_by` and `notes`.
- No existing column was renamed, so current code keeps working.
