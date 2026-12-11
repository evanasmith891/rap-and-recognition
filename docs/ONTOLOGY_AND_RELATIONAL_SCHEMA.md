# Semantics, ontology, and alternate representation

## Domain boundary

The project studies records of recognition and reception in named sources. “Rap” and “hip-hop” are not treated as interchangeable in every context: the Grammy and critic datasets use a project-authored `rap-led` classification; the Spotify analysis counts source genre tokens; surveys ask respondents about “rap/hip-hop”; the battle is an event involving named artists and songs. A value from one system must not be silently translated into another.

## Core entities and relations

```text
Artist ──credited_on──> Album ──nominated_in──> GrammyCeremony
                                      └── wins ──> AOTY award
Album ──released_in──> ReleaseYear ──has_leader──> CriticChartSnapshot
Track ──credited_to──> ArtistCreditString
Track ──tagged_with──> GenreTag
Track ──included_in──> CuratedTopHitsSource
SurveyWave ──asks_about──> Topic/Question ──estimates──> ResponseCategory × Population
BattleEvent ──contains──> SongRelease ──observed_by──> SurveyWave / ReceptionMeasure
```

Recommended keys for a normalized database are `album_id`, `track_id`, `artist_credit_id`, `genre_tag_id`, `ceremony_id`, `release_year_id`, `source_id`, `survey_wave_id`, and `battle_event_id`. The supplied extracts do not contain verified global album or artist IDs, so titles and credited strings are local keys only. A production join should use source-specific IDs or a manually reviewed crosswalk; title/artist text joins can fail on punctuation, alternate editions, features, and spelling.

## Units and time

The unit changes by table. Grammy nomination counts are slot counts, with 36 measured ceremony years (1990–2025) and a changing number of slots; the 2026 winner is retained only as context. A critic row is one release-year highest-rated chart leader with a displayed critic-review score and count. The score and the chart’s review-count-weighted ordering are different in meaning, even though only the displayed score and review count are stored. Spotify annual rows count track records after exact-row deduplication. Tag counts are track-tag incidences; because one track can have several genre tags, this is a many-to-many relation. Survey percentages are estimates for a defined wave and population, not counts of all people. Battle rows are selected song releases. Preserve release dates and poll field dates separately.

## Relational representation (primary)

The CSV package is the relational representation: separate tables for nominations, winners, critic leaders, yearly track counts, artist strings, genre tags, survey snapshots, and battle releases. Join declarations and limitations are in `docs/DATA_DICTIONARY.csv`. The primary keys in the current extracts are composite/local: `(ceremony_year, album, artist)`, `ceremony_year`, `release_year`, `(year, genre_tag)`, `(period, period_rank)`, `(wave)`, and `(official_release_date, artist, track)`.

## Materially different representation: event-and-evidence graph

The graph above is an alternate representation. It emphasizes relationships and provenance: a song is made by credited artists, is assigned tags by a source, belongs to a battle sequence, and is evaluated by distinct polls or chart systems. A `Claim` node should point to an `EvidenceMeasure`, which points to a `SourceSnapshot` and `TransformationVersion`. This is materially different from one row per aggregate because it represents many-to-many relationships, competing labels, and provenance paths directly.

## Translation losses

Aggregating Spotify tracks into yearly percentages loses track identity, within-year distribution, and collabs; splitting genre strings into tags loses any implied hierarchy and counts one track in multiple categories. Aggregating credits into artist names may merge or split people incorrectly. A single critic leader per year hides near-ties and all other albums. A Grammy nomination share has no denominator of eligible albums. The current Grammy nomination extract records rap-led nominees only; all other nomination slots remain combined, so genre-specific comparisons beyond rap are not available. The page’s broad style-group summary uses a project-authored mapping from each annual critic leader’s `primary_style` and rap/hip-hop flag into Rap / hip-hop; Rock / alternative; R&B / soul; Electronic / adjacent; Country / Americana; or Pop / folk / singer-songwriter. It summarizes only the 36 annual chart leaders. Survey aggregates hide individual variation and question context. The graph can make provenance and ambiguity visible but is harder to use for simple totals; the relational extracts are easier to count but flatten relationships and judgment.
