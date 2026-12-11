#!/usr/bin/env python3
"""Run structural and reconciliation checks on the committed project extracts.

This is an audit helper, not a model. It uses Python's standard library and
fails with a readable message if a tracked summary no longer reconciles.
"""

import csv
from collections import Counter
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"


def rows(name):
    with (DATA / name).open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def require(condition, message):
    if not condition:
        raise SystemExit(f"FAIL: {message}")


def main():
    winners = rows("aoty_ceremony_winners.csv")
    slots = rows("aoty_category_slots.csv")
    nominations = rows("aoty_rap_nominations.csv")
    critics = rows("aoty_critic_chart_leaders.csv")
    yearly = rows("spotify_yearly.csv")
    artists = rows("spotify_artist_appearances.csv")
    genres = rows("spotify_genre_tag_rows.csv")
    periods = rows("spotify_artist_period_top10.csv")
    polls = rows("beef_poll.csv")
    timeline = rows("beef_timeline.csv")

    require(len(winners) == 37 and len({r["ceremony_year"] for r in winners}) == 37,
            "AOTY winner table must contain one row for each ceremony 1990–2026, including context for the final critics year")
    winner_keys = {(r["ceremony_year"], r["album"], r["artist"]) for r in winners}
    require(len(slots) == 36 and sum(int(r["aoty_nomination_slots"]) for r in slots) == 205
            and {int(r["ceremony_year"]) for r in slots} == set(range(1990, 2026)),
            "AOTY nomination-slot schedule must cover 1990–2025 and total 205 slots")
    slot_years = {int(r["ceremony_year"]) for r in slots}
    require(all(int(r["ceremony_year"]) in slot_years for r in nominations),
            "every rap nomination year must join to a measured 1990–2025 slot year")
    require(len(nominations) == 19 and sum(r["aoty_winner"].lower() == "yes" for r in nominations) == 2,
            "rap-led nomination counts must reconcile to 19 slots and two wins in 1990–2025")
    require(all(r["aoty_winner"].lower() != "yes" or
                (r["ceremony_year"], r["album"], r["artist"]) in winner_keys for r in nominations),
            "each coded rap-led winner must match the AOTY winner table")
    require(len(critics) == 36 and sum(r["rap_hiphop_led"].lower() == "yes" for r in critics) == 9,
            "critic leaders should cover 1990–2025 with nine rap/hip-hop-coded years")

    require(len(yearly) == 20, "Spotify yearly summary must contain 20 years")
    total_tracks = sum(int(r["top_hits_rows"]) for r in yearly)
    rap_tracks = sum(int(r["rap_hiphop_trap_tag_rows"]) for r in yearly)
    require(total_tracks == 1899 and rap_tracks == 741,
            "Spotify summaries should reconcile to 1,899 tracks and 741 hip-hop-family tag rows")
    for row in yearly:
        expected = 100 * int(row["rap_hiphop_trap_tag_rows"]) / int(row["top_hits_rows"])
        require(abs(float(row["rap_tag_share_percent"]) - expected) < 0.06,
                f"year {row['year']} share does not match numerator/denominator")
    require(sum(int(r["top_hits_rows"]) for r in artists) == total_tracks,
            "artist credit-string rows should sum to the track count")
    genre_rows = {r["genre_tag"].casefold(): int(r["track_rows"]) for r in genres}
    require(genre_rows.get("hip hop") == rap_tracks,
            "hip-hop tag count should match the annual rap-related row total for this file")
    require(sum(int(r["track_rows"]) for r in genres) > total_tracks,
            "overlapping genre tag incidences should not be mislabeled as exclusive track counts")
    period_counts = Counter(r["period"] for r in periods)
    require(set(period_counts) == {"2000-2004", "2005-2009", "2010-2014", "2015-2019"}
            and all(count >= 10 for count in period_counts.values()),
            "artist-period leader table must include at least ten leaders for each period, including ties at cutoff")

    require(len(polls) == 2, "battle opinion chart must retain exactly two measured poll waves")
    dates = [date.fromisoformat(r["official_release_date"]) for r in timeline]
    require(dates == sorted(dates), "battle timeline dates must be chronological")
    require(winner_keys, "winner identity join set must not be empty")
    print("Project data reconciliation checks passed.")
    print(f"AOTY: {len(nominations)}/{sum(int(r['aoty_nomination_slots']) for r in slots)} coded nomination slots; 2/36 measured wins; critics: 9/36 leaders. The 2026 winner row is context only.")
    print(f"Spotify: {rap_tracks}/{total_tracks} rows tagged hip-hop-family ({100 * rap_tracks / total_tracks:.1f}%).")
    print("Battle chart: two measured waves; interpolation must remain labeled illustrative.")


if __name__ == "__main__":
    main()
