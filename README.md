# Rap & Recognition

**Project ID:** RR-KS-01 · **Version:** 0.5-draft · **Status:** working course prototype

A static, responsive data story about Grammy recognition, selected critical rankings, hit-list visibility, public opinion, a 2024 rap battle, and a seeded interactive Grammy scenario simulation. The student is the editor and decides which claims are responsibly published. The descriptive records and illustrative simulation do not rank objective artistic quality or explain historical causes.

## Public site

**Live URL:** Pending publication. After GitHub Pages publishes the project, put the actual URL here and in the canonical/Open Graph metadata in index.html; exact steps are in docs/PUBLISHING_AND_FEEDBACK.md. Do not submit this local file path as the instructor-facing link.

## Run the website

Open `index.html` in a modern browser. No server, framework, or third-party runtime package is needed. The web fonts and documentary photographs are remote and require internet access; the page’s charts and text work from the local files.

## Rebuild Spotify summaries

Python 3 with only the standard library is required. The instructor reports that redistribution is approved for this class project. The raw Spotify CSV is not currently bundled. Add a permitted copy of Kaggle’s `songs_normalize.csv` as a frozen input (with its source attribution) before claiming a fully self-contained rebuild, then run:

```sh
python3 scripts/build_spotify_summaries.py --input /path/to/songs_normalize.csv
```

The script writes `data/spotify_yearly.csv`, `spotify_artist_appearances.csv`, `spotify_genre_tag_rows.csv`, `spotify_artist_period_top10.csv`, `spotify_genre_popularity.csv`, `spotify_source_audit.csv`, and the website input `spotify_summaries.js`. It removes exact duplicate full rows, then filters to source years 2000–2019. The current inspected source hash and retrieval record are in `docs/IMMUTABLE_SOURCE_MANIFEST.csv`.

Run the optional structural reconciliation before submitting:

```sh
python3 scripts/validate_project_data.py
```

This check is supplied for the student to run. It was not run during this editing pass. The local notebook `spotify-data-visualization.ipynb` is the original exploratory analysis; the site uses a narrower, explicitly defined set of summaries.

## Chapters

1. **Recognition** — 19 of 205 Grammy AOTY nomination slots and two of 36 wins are coded rap-led in the measured 1990–2025 window. Separately, nine of the 36 release-year leaders on AOTY’s highest-rated critic chart from 1990–2025 are coded rap / hip-hop-led. AOTY’s displayed Critic Score (0–100) summarizes critic reviews; the chart ordering uses a separate weighted ranking that accounts for review counts. Broad genre-group counts and mean scores describe only these annual leaders, not albums in the full genres. The 2015 *To Pimp a Butterfly* / 2016 *1989* comparison uses dated rankings from several distinct audiences.
   - **Scenario model after Chapter 1** — a deterministic, seeded Monte Carlo illustration varies a hypothetical eligible-pool share and relative nomination/win odds, then compares simulated counts with the observed totals. It is not an estimate of actual Grammy bias.
2. **Popularity & perception** — annual hip-hop-tag share, artist credit-string appearances by five-year period, overlapping broad genre tags, mean source popularity scores by tag, and selected U.S. survey results.
3. **Winners & losers** — selected releases in the Kendrick Lamar–Drake exchange, two measured YouGov poll waves with illustrative interpolation between them, selected song reception/streams, and the Super Bowl LIX halftime audience measure.

## Spotify reconciliation and limits

The source file has 2,000 raw records, including some years outside its named 2000–2019 period. Removing exact full-row duplicates leaves 1,941 records; restricting to 2000–2019 leaves **1,899**. **741 (39.0%)** have at least one genre token equal to `rap`, `hip hop`, `hip-hop`, or `trap`. The downloaded source used for this reconciliation contains `hip hop` as the relevant token, so the broad tag count is 741.

These are records in a curated Top Hits dataset, not total streams, unique listeners, all Spotify releases, or a representative measure of musical popularity. Genre tags overlap. A track with multiple tags counts in each applicable tag summary. Artist counts use exact source credit strings; collaborations are not split into person-level identities. Drake and Rihanna tie at 23 appearances each; the chart alphabetizes tied names. The source `popularity` field is a 0–100 score, but the file does not document its capture date, so its mean by tag is not a historical annual popularity measure.

The Kaggle notebook contains exploratory charts. Its genre-combination counts and sum of popularity scores should not be read as exclusive genre prevalence or per-track mean reception. This project reports overlapping tag counts and per-tag means with sample sizes to make those semantics clearer.

## Other method notes

- **Genre rates:** rap-coded nominees account for 19/205 (9.3%) AOTY slots; all other genres combined account for 186/205 (90.7%). Among nominees, 2/19 rap-coded albums (10.5%) and 34/186 other albums (18.3%) won. These are slot shares and conditional win rates, not per-eligible-album nomination probabilities. The eligible-album universe and genre labels for the other nominees are not included; the page shows critics’ chart leader styles separately as context.
- **Grammy slots:** 1990–2018: five slots/year; 2019–2021: eight; 2022–2023: ten; 2024–2025: eight. This sums to 205 slots in 36 ceremonies. 2026 nominations are excluded; the 2026 winner is retained only to contextualize the 2025 critics’ leader. The rap-led label is this project’s manual coding, not an official Grammy genre field. See `data/aoty_category_slots.csv`.
- **Critics’ chart leaders:** the file covers 1990–2025 inclusive, which is **36 years**. Nine rap/hip-hop leaders is therefore 9/36 (25%), not 9/37. The score is AOTY’s displayed critic-review aggregate; its annual chart uses a weighted rank that adjusts for review count, distinct from the site’s publication year-end list aggregate. The instructor confirmed that there is no verified 2026 critics’ leader; the project excludes 2026 Grammy nominations as well. Grammy eligibility windows do not align neatly with release years, so the year selector is a context comparison, not an exact eligibility join.
- **Opinion polls:** YouGov’s 2023 values are rounded estimates from 1,000 U.S. adult citizens; subgroup sizes differ. Marist’s 2007 questions and 2021 streaming context are separate sources and measures, not a continuous series.
- **Battle:** the interpolation is a visual guide between two measured poll snapshots and is not a poll result after each track. Song metrics are selected, date-specific outcomes, not a full career comparison. The 133.5 million halftime figure refers to the event audience, not only viewers of “Not Like Us.”
- **Causality:** none of these comparisons establishes that genre stigma caused Grammy outcomes. Eligible-album denominators and stronger designs would be needed to examine that question.

## Portfolio documents

- `docs/SYSTEM_REPORT.md` — consequential question, claims, alternatives, and editorial decision.
- `docs/ENVIRONMENT.md` — browser and Python dependency record, run commands, and known reproduction boundary.
- `docs/SYSTEM_CHARTER.md` and `docs/ARTIFACT_REGISTRY.csv` — system boundary, ownership, versions, dependencies, and locations.
- `docs/PROVENANCE_REGISTER.csv`, `docs/IMMUTABLE_SOURCE_MANIFEST.csv`, `docs/DATA_DICTIONARY.csv`, `docs/ONTOLOGY_AND_RELATIONAL_SCHEMA.md` — provenance, field meanings, units, relationships, and alternate representation.
- `docs/EVIDENCE_LEDGER.csv` and `docs/REASONING_AND_LIMITS.md` — claim trace, baseline, uncertainty, failure cases, and causal discipline.
- `docs/DECISION_AND_RESPONSIBILITY.md` — decision ownership, monitoring, contestability, correction, stopping, and retirement.
- `docs/AI_ASSISTANCE_PACKAGE.md` and `docs/AI_ASSISTANCE_LOG.md` — bounded AI use, contribution summary, and the student verification record needed.
- `docs/WRITTEN_DEFENSE_OUTLINE.md` — 1,500–2,000 word defense and five-minute video outline.
- `docs/PUBLISHING_AND_FEEDBACK.md` — GitHub Pages setup, live URL recording, and reader feedback.
- `docs/SIMULATION_MODEL.md` — Monte Carlo scenario model and remaining verification/validation work.
- `OPEN_ITEMS.md` — instructor answers and student actions still required.

The site now contains a first scenario simulation in index.html and app.js; its purpose, equations, assumptions, verification conditions, sensitivity plan, and validation limits are in docs/SIMULATION_MODEL.md. It is an illustrative model, not empirically validated, and it does not close the full simulation package by itself. Evan should personally review it, record sensitivity scenarios, and finish the separate alternatives work. The instructor said not to worry about the mismatch between the stated ten top-level deliverables and the eight enumerated items.
