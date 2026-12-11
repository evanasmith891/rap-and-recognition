# Reasoning, baseline, uncertainty, and failure limits

## Baseline and analysis choice

The baseline is descriptive: for each defined source and time window, count observed records and compare shares or distributions using the source’s own unit. For Grammy recognition, compare the rap-led share of available nomination slots and winners. For critics, compare the share of yearly chart leaders coded rap-led. For Spotify, compare the annual share of selected track rows with a hip-hop-family tag and separately describe mean source popularity scores by tag. For surveys, report the published response categories and field dates. For the battle, report the two measured snapshots, song ratings, and cited chart/stream outcomes.

The purpose is to document differences among recognition systems, not predict a winner. A predictive model is not justified by the current source design: the project lacks a sampling frame of eligible albums, consistent explanatory variables, and enough independent award outcomes to estimate causes. An approved equivalent could be a reproducible descriptive analysis plus structured evidence review, but the instructor must authorize that substitution because the rubric names a primary model or approved equivalent.

## Evaluation plan

Before submission, the student should verify: (1) every published count agrees with its downloadable data; (2) numerator and denominator cover the same stated years; (3) all joins use declared keys and surface unmatched records; (4) Spotify summaries regenerate from a permitted source copy; (5) annual shares reconcile to numerators and denominators; (6) every chart title, caption, and alt description states its unit; (7) survey values match original tables and populations; (8) the measured poll points are visually distinct from interpolation; and (9) citations resolve to the cited source version/date. The optional script `scripts/validate_project_data.py` encodes core structural checks; it is provided but has not been run in this work session.

## Uncertainty

Genre coding is interpretive, especially for genre-blending records. The Grammy comparison reports the rap-coded share of slots and rap-versus-all-other win conversion; the other 186 slots are not coded individually by genre, and the eligible-album pool is absent, so per-genre nomination probabilities cannot be estimated. AOTY’s critic-review aggregate depends on the reviews available to the site and may change. Its chart ranking is separately weighted by review count; the project does not treat that as equivalent to AOTY’s publication year-end list aggregate. Current source pages can change after capture. Survey percentages are rounded estimates with sampling uncertainty; subgroup estimates have smaller n. Spotify’s curated Top Hits selection is not representative of all releases or listening. Its `popularity` score is a single source field with no capture date documented in the file. Artist-credit strings are not normalized identities. The battle dataset has only two opinion snapshots and the line between them is not observed data.

## Plausible alternatives and failure cases

The observed gaps could reflect award eligibility, category structure, nomination campaigns, electorate composition, genre coding, publication selection, time-period shifts, or the fact that “best” differs by institution. A critic leader and a Grammy winner may be in different eligibility cycles. Hit-list inclusion can reflect curation and industry promotion. Poll differences can reflect sample design, age, wording, awareness, or response style. Stream and survey results can move together without one causing the other.

Important failure cases include a misclassified genre-blending album; stale or altered source ranking; an incomplete or duplicated source CSV; accidental tag matching that turns a substring into a genre; treating shared artist strings as unique people; comparing percentages from different denominators; implying that a song’s poll response represents every listener; or presenting the interpolated battle curve as a measured time series. The package pins its transformation rules and labels these risks, but several source-level uncertainties remain.

## Causal question

The project does not answer whether race or genre stigma causes rap albums to receive fewer AOTY nominations or wins. That would require a defensible population of eligible albums, a reproducible coding scheme, comparable predictors and outcomes, and a strategy for confounding factors such as release timing, label campaigning, category rules, and review exposure. The present data support a question for later study, not a causal conclusion.
