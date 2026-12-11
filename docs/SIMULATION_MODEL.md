# Grammy recognition scenario model

**Artifact:** RR-SIM-01 · **Version:** 0.1-draft · **Status:** implemented; student review and scenario record pending

## Purpose and represented world

The model lets readers explore how observed 1990–2025 rap-led nomination and win counts change under assumptions about the eligible-album pool and relative selection odds. It is for scenario analysis, not estimating actual odds or deciding whether awards were fair. It represents 36 ceremonies and the documented AOTY slot schedule in app.js: five slots in 1990–2018, eight in 2019–2021, ten in 2022–2023, and eight in 2024–2025 (205 total). Observed counts are 19/205 nominations and 2/36 wins.

The site runs 10,000 Monte Carlo replications with fixed seed 0x5EED2026 (decimal 1592598566). Identical inputs therefore produce identical outputs.

## Inputs and equations

- p: assumed rap-led share of eligible AOTY albums, adjustable from 5% to 40%.
- r: relative nomination odds multiplier for rap-led albums, adjustable from 0.25 to 4.
- w: relative win odds multiplier for rap-led albums among nominees, adjustable from 0.25 to 4.

Nomination-slot rap probability: q = p × r / (1 − p + p × r).

Each annual slot is independently assigned rap-led status using probability q. If k of n nominees in a year are rap-led, one winner is selected with rap-led probability (k × w) / ((n − k) + k × w). When k is zero, a rap-led win cannot occur. Outputs are the simulated mean and empirical central 95% range. These describe the model under selected assumptions; they are not confidence intervals for the actual Grammy process, posterior probabilities, or p-values.

## Assumptions, constraints, and tradeoffs

The eligible-pool share is unknown; slider values are teaching assumptions, not observations. Slots are independent and do not represent album identities, a finite eligible pool, submissions, voting rounds, ballot rules, committees, or voters. Relative odds are not measured odds ratios. One award is selected per ceremony. The objective is sensitivity exploration and interpretability rather than prediction. This simple model is easier to inspect, but less faithful than a process simulation requiring unavailable data. Change one parameter at a time, then test combined settings; the default is not privileged.

## Verification and validation boundary

The UI stops if the simulation lacks exactly 36 years and 205 slots. Mathematical bounds are 0–205 nominations and 0–36 wins, with wins no greater than rap-led nominations in any run. Identical inputs should reproduce identical outputs. The analytical expected nomination count is 205 × q; compare this with the simulated mean as a Monte Carlo consistency check. These are planned checks, not evidence that the code has passed a test suite. This editing session did not run the simulation or project validator.

No eligible-album census or voting record is available to validate p, r, or w. Historical outcomes are not an independent validation target; tuning inputs to match 19 nominations and two wins would be circular. The model is conceptually consistent with known slot counts and one winner per year, but has no empirical validation of the selection mechanism.

## Student sensitivity record

Personally record low, middle, and high p with r = 1 and w = 1; then vary r and w separately. Copy displayed means, central 95% ranges, observed-count positions, and your interpretation.

| Case | p | r | w | Nominations: mean [95% range] | Wins: mean [95% range] | Observed position | Interpretation |
|---|---:|---:|---:|---|---|---|---|
| Low pool share |  | 1 | 1 |  |  |  |  |
| Middle pool share |  | 1 | 1 |  |  |  |  |
| High pool share |  | 1 | 1 |  |  |  |  |
| Lower nomination odds |  |  | 1 |  |  |  |  |
| Higher nomination odds |  |  | 1 |  |  |  |  |
| Lower win odds |  | 1 |  |  |  |  |  |
| Higher win odds |  | 1 |  |  |  |  |  |

## Recommendation

Use the model to show dependence on assumptions, not to say the counts prove bias or that another group would have won under an objectively correct process. A stronger follow-up needs a defensible eligible-album frame and comparable award-process information. Evan Smith decides whether and how to publish the model’s bounded claims.
