# System report — Rap & Recognition

**Artifact:** RR-KS-01 · **Version:** 0.5-draft · **Prepared:** 2026-12-10

## Consequential question

How do selected records of Grammy Album of the Year recognition, critic-review chart rankings, curated hit-list presence, public opinion, and one high-profile rap battle describe the relationship between rap’s cultural reach and its formal recognition? The site is an interpretive data story. It does not measure an objective quality score or establish why an award, poll response, or chart result occurred.

## Claims and evidence

The project codes 19 of 205 Grammy AOTY nomination slots (9.3%) as rap-led, with two rap-led wins in the measured 36 ceremonies from 1990–2025 (5.6%). The other styles account for 186/205 slots (90.7%); 34/186 other nominated albums won (18.3%), compared with 2/19 rap-led nominees (10.5%). These are a nomination-slot share and a conditional win conversion, not genre-specific odds for every eligible album. The 2026 winner is retained only to pair with the 2025 critics’ leader; 2026 nominations are excluded. Separately, nine of 36 AOTY highest-rated critic-chart leaders from 1990–2025 are coded rap / hip-hop-led (25%). Its displayed Critic Score is a 0–100 aggregate of critic reviews; the chart’s weighted ordering adjusts for the number of reviews and is not the publication year-end list aggregate. Those are distinct classification systems and time alignments, not a direct estimate of bias. The 2015 release-year example is especially striking: AOTY’s highest-rated critic-chart leader is *To Pimp a Butterfly* (95/100, 47 critic reviews), while *1989* won the 2016 Grammy. Rolling Stone’s 2020 list placed the two albums at 19 and 393; NME reported that Rate Your Music’s community chart had placed *To Pimp a Butterfly* first overall in February 2023. These later rankings support the album’s exceptional reception within those audiences; rankings do not prove a unique correct winner.

The Spotify chapter now uses 1,899 exact-row-deduplicated tracks within the dataset’s 2000–2019 window. Hip-hop-tagged rows are 741/1,899 (39.0%). Rihanna and Drake tie at 23 artist-credit-string appearances. Genre tags overlap. The source file’s 0–100 `popularity` field is summarized as a mean by tag, with row counts shown; it is not historical streams or a verified annual popularity measure. The YouGov and Marist values are independent survey snapshots with different questions and populations. The Kendrick–Drake tracker has two measured YouGov waves; the in-between line is explicitly illustrative.

## Scenario model and limits

The site contains a seeded Monte Carlo model using the actual annual AOTY slot schedule (205 nomination slots across 36 ceremonies). The reader chooses a hypothetical rap-led share of eligible albums plus relative nomination and win odds. It assigns rap-led labels to slots using the implied nomination probability, then selects one winner per ceremony with the chosen win-odds multiplier. It reports the mean and central 95% simulation range for nominations and wins, with observed counts marked on each distribution. These are conditional scenario outputs, not estimates, significance tests, or evidence of a cause. Eligible-pool counts, submissions, ballots, committee actions, and voter-level data are unavailable. See docs/SIMULATION_MODEL.md for equations, assumptions, sensitivity, and validation limits.

## Alternatives and limits

The main alternative explanations include differing award eligibility windows, category size, Grammy voting rules, coding choices for genre-blending albums, the critics included by AOTY, chart curation, survey wording and sampling, and changes in distribution and listening technology. The project has no eligible-album denominator for Grammy nominations and no complete genre coding of non-rap nominees; it reports rap-versus-other slot shares and conditional win rates but cannot estimate genre-specific nomination probabilities per eligible album. It has no matched album-to-album causal design, and no representative continuous measure of public sentiment since 1990. “Highest rated” varies with each platform’s users and aggregation. The Spotify hit list is a selected set of tracks, not the population of listeners or music releases.

## Editorial decision

The student is the editor and decision owner for which claims appear in the published project. The recommended editorial action is to publish descriptive comparisons only when the evidence ledger, source, transformation, denominator, date, and limitation are visible. Any claim of causation, universal public opinion, inherent artistic superiority, or private artist intent needs stronger evidence and is outside the present package. This editorial decision does not direct award bodies, platforms, schools, or audiences.

## Current readiness

The project has a static site, compact analysis extracts, an exploratory Kaggle notebook, a standard-library Spotify rebuild path, and an interactive simulation artifact (RR-SIM-01). The student reports that the instructor approved class-project redistribution; the raw Spotify CSV is still not bundled. The simulation is deterministic for fixed inputs and seed, but its unknown eligible-pool share and simplified award mechanism limit empirical validation. The student must personally review the implementation, record scenarios, rerun project validation, and complete the still-open alternatives work.
