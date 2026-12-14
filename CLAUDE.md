# CLAUDE.md: GhanaUnis

Rules Claude Code follows in this repository. Read this file in full before every task.

Read docs/brief.md and docs/data-schema.md before any change.

## What we are building

GhanaUnis is a free guide that helps every SHS graduate in Ghana, and their parents, find the right university programme. Dodoo Coding Club alumni build it. Public launch is Tue 13 April 2027.

It answers two questions:
1. **"What can I get into?"** Entry requirements, cut-offs and fees for every programme.
2. **"What fits me?"** A 10-minute interest quiz built on the free O*NET Interest Profiler. This is a stretch goal; the decision is on 26 Feb 2027.

**Phase 1 (launch):** Home (search and the two questions), Universities (filter by region and type), University page, Programmes (filter by field and level), Programme page, Opportunities, About and sources (how we check, corrections form), Ranking method.
**Not in scope until asked:** results matcher, compare, guides, GhanaUnis Ranking (Phase 2); Ask GhanaUnis and student reviews (Phase 3). Do not build these unless the issue says so.

## Stack and commands

The stack is agreed:
- **Plain HTML, CSS and JavaScript. No frameworks.** Ask before you add any dependency.
- **Installable as a web app** (progressive web app).
- **Fast on slow mobile data.**
- **Data lives in `data/*.csv`.**

- Install: nothing to install. You only need Python 3 (or VS Code with the Live Server extension) to run the site locally.
- Run locally: `python -m http.server 8000` in the repository folder, then open <http://localhost:8000>. Do not double-click the `.html` files: browsers block loading the CSV files that way.
- Build: none. There is no build step; the files are served as they are.
- Test: no automated tests yet. Until we add them, run the site locally and check every changed page at a phone width (about 360 px) and on desktop: pages load, data appears, empty cells show "Missing" and an empty `checked_date` shows "Not yet checked".
- Staging site: <https://dodoocodingclubev.github.io/ghanaunis/> (GitHub Pages, deployed from `main`, folder `/ (root)`). Every merge into `main` goes live there within a few minutes. It is public, so it must only ever show example data marked "Not yet checked" or checked data, and never student data.

Fixed decisions:
- **One mobile-first website that installs like an app** (progressive web app). One codebase for phones and computers, installable to the Android home screen. No native app for now.
- It must be **fast on slow mobile data** and on cheap Android phones.

## Repository layout

- `data/`: the data files every page is built from (e.g. `data/programmes.csv`). Debbie's team owns the content and Priscilla's team approves it.
- `docs/`: master copies of the shared documents (brief, site map, `data-schema.md`, decisions log, ways of working).
- Site source: the pages (`index.html`, `universities.html`, `programme.html`) are in the repository root, styling is in `css/` and the code is in `js/`. `js/csv.js` is shared by every page.
- Tests: none yet (see Testing below). When we add them, they go in `tests/`.
- Ranking scripts: Phase 2, not started. When we add them, they go in `scripts/`.

**Pages are generated from the data files. Never hard-code a university, programme, figure or fee in page code.** If data is missing, show it as missing; never fill it in.

**Never edit data files unless the task says so.**

## How to work on a task

1. Work on **one GitHub issue at a time**. Read its acceptance criteria first.
2. **Show your plan before writing any code**, and wait for it to be approved or corrected.
3. Make the **smallest change that meets the acceptance criteria**. No unrelated refactors, renames or "improvements".
4. Work on **a branch, never directly on `main`**.
5. Open **one pull request per issue**. The title says what changed, the description contains `Closes #<issue>`, and the reviewer is named.
6. Before you say you are done, **run the build and the tests** and report the result. Do not claim something works without running it.
7. **Explain every change in plain English in the pull request.** List what you changed, why, and anything you were unsure about.
8. **Never merge.** A human reviewer merges after review.

If the issue is unclear, too big (more than about three days of work) or conflicts with this file, stop and ask. Do not guess.

## Definition of done (code)

Done means **live and tested**. "My part is finished" is not done. Code is done when it:
- meets the issue's acceptance criteria;
- works on a phone;
- is reviewed and merged (Godfred reviews, Priscilla's team tests);
- is live on the staging site.

Bugs found later become new issues.

## Rules we never bend

1. **Every figure has a source and a date.** Every requirement, cut-off, fee or other figure shown must carry its official source link and the date it was checked. No source, no figure. Never invent, estimate or "fill in" data.
2. **Code calculates, never AI.** Aggregates, eligibility and ranking scores are computed by code with tests. Never generate a score, average, eligibility result or ranking by hand or by model output.
3. **No personal student data.** Names, grades and test results never go into the code, the data files, tests, fixtures, logs or commits. Use clearly fake data in tests.
4. **No secrets in the code.** No passwords, API keys or tokens in any committed file. Use environment variables and keep `.env` files out of git.
5. **Money never touches the ranking.** Sponsored or paid content is always labelled and never changes a rank.

## Mobile-first design rules

Follow Reinhard's designs and style guide, which reach us as links in the GitHub issue. Where they are silent:
- Design the phone screen first: one column, then widen.
- Body text at least **16 px**. At most **two font families**, with few weights.
- Tap targets at least **44 px**, with main actions within thumb reach.
- Text meets **WCAG contrast**. The button colour means "tap here" and nothing else.
- **Data costs students money:** few, compressed images. Prefer icons and simple illustrations. Keep JavaScript and page weight small.
- Each screen answers one question and follows the GhanaUnis site map.

## Testing

- Add or update tests for every behaviour you change.
- Ranking scripts must have tests that pin down the expected scores.
- Check pages at a phone width (about 360 px) as well as on desktop.
