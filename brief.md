# GhanaUnis brief

> Status: draft compiled from CLAUDE.md and the agreed decisions. Replace with the master copy from GhanaUnis HQ if one exists.

## What GhanaUnis is

A free guide that helps every SHS graduate in Ghana, and their parents, find the right university programme. Built by Dodoo Coding Club alumni.

**Public launch: Tue 13 April 2027.**

## Who it is for

- SHS graduates choosing a university programme.
- Their parents and guardians.
- Most will use a cheap Android phone on slow, paid mobile data.

## The two questions it answers

1. **"What can I get into?"** Entry requirements, cut-offs and fees for every programme.
2. **"What fits me?"** A 10-minute interest quiz built on the free O*NET Interest Profiler. Stretch goal: go/no-go decision on 26 Feb 2027.

## Scope

**Phase 1 (launch):**
- Home: search and the two questions
- Universities: filter by region and type
- University page
- Programmes: filter by field and level
- Programme page
- Opportunities
- About and sources: how we check, corrections form
- Ranking method

**Phase 2 (not before launch):** results matcher, compare, guides, GhanaUnis Ranking.

**Phase 3:** Ask GhanaUnis, student reviews.

Nothing outside Phase 1 is built unless a GitHub issue asks for it.

## Product principles

- **Trust first.** Every figure shows its official source and the date it was checked. No source, no figure. Missing data is shown as missing.
- **Code calculates, never AI.** Aggregates, eligibility and ranking scores come from tested code.
- **Data costs students money.** Small pages, few images, fast on slow mobile data.
- **Money never touches the ranking.** Sponsored content is labelled and never changes a rank.
- **No personal student data** is stored anywhere.

## Teams

- **Tech:** builds the site. Godfred reviews code.
- **Data (Debbie's team):** owns the content in `data/`.
- **Quality (Priscilla's team):** approves data and tests features.
- **Design (Reinhard):** designs and style guide, linked from each GitHub issue.

## Stack

Plain HTML, CSS and JavaScript, no frameworks. Installable as a progressive web app. Data lives in `data/*.csv`. See `CLAUDE.md`.
