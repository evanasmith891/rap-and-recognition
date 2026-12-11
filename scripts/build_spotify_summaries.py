#!/usr/bin/env python3
"""Rebuild the small Spotify summaries used by Rap & Recognition.

Uses only Python's standard library. The original Kaggle CSV is not bundled;
provide a locally obtained songs_normalize.csv as --input. Exact full-row
duplicates are removed before restricting to release years 2000 through 2019.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
from collections import Counter, defaultdict
from pathlib import Path

START_YEAR = 2000
END_YEAR = 2019
PERIODS = ((2000, 2004), (2005, 2009), (2010, 2014), (2015, 2019))
RAP_TAGS = {"rap", "hip hop", "hip-hop", "trap"}


def read_source(path: Path) -> tuple[list[dict[str, str]], str, int, int]:
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    with path.open(newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        required = {"artist", "year", "popularity", "genre"}
        missing = required.difference(reader.fieldnames or [])
        if missing:
            raise ValueError(f"Missing required columns: {', '.join(sorted(missing))}")
        raw_rows = list(reader)

    seen: set[tuple[str, ...]] = set()
    deduplicated: list[dict[str, str]] = []
    for row in raw_rows:
        key = tuple(row.get(field, "") for field in (reader.fieldnames or []))
        if key not in seen:
            seen.add(key)
            deduplicated.append(row)
    in_window = [row for row in deduplicated if START_YEAR <= int(row["year"]) <= END_YEAR]
    return in_window, digest, len(raw_rows), len(deduplicated)


def genre_tokens(value: str) -> list[str]:
    if not value or value.strip().lower() in {"set()", "nan", "none"}:
        return []
    return [token.strip() for token in value.split(",") if token.strip()]


def write_csv(path: Path, headers: list[str], rows: list[list[object]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(headers)
        writer.writerows(rows)


def build(source: Path, output_dir: Path) -> None:
    rows, source_hash, raw_count, dedup_count = read_source(source)
    yearly_total: Counter[int] = Counter()
    yearly_rap: Counter[int] = Counter()
    artist_all: Counter[str] = Counter()
    artist_period: dict[tuple[str, str], int] = defaultdict(int)
    genre_count: Counter[str] = Counter()
    genre_popularity: dict[str, list[int]] = defaultdict(list)

    def period_for(year: int) -> str:
        for low, high in PERIODS:
            if low <= year <= high:
                return f"{low}-{high}"
        raise ValueError(f"Year outside configured periods: {year}")

    for row in rows:
        year = int(row["year"])
        score = int(float(row["popularity"]))
        tokens = genre_tokens(row.get("genre", ""))
        normalized = {token.casefold().replace("-", " ") for token in tokens}
        yearly_total[year] += 1
        if normalized & RAP_TAGS:
            yearly_rap[year] += 1
        artist = row["artist"].strip()
        artist_all[artist] += 1
        artist_period[(period_for(year), artist)] += 1
        for token in set(tokens):
            genre_count[token] += 1
            genre_popularity[token].append(score)

    years = list(range(START_YEAR, END_YEAR + 1))
    yearly_output = [
        {"year": year, "total": yearly_total[year], "rap": yearly_rap[year],
         "share": round(100 * yearly_rap[year] / yearly_total[year], 4)}
        for year in years
    ]
    write_csv(
        output_dir / "spotify_yearly.csv",
        ["year", "top_hits_rows", "rap_hiphop_trap_tag_rows", "rap_tag_share_percent"],
        [[row["year"], row["total"], row["rap"], f"{row['share']:.1f}"] for row in yearly_output],
    )

    artist_sorted = sorted(artist_all.items(), key=lambda item: (-item[1], item[0].casefold()))
    write_csv(
        output_dir / "spotify_artist_appearances.csv",
        ["artist_credit_string", "top_hits_rows"],
        [[name, count] for name, count in artist_sorted],
    )

    genre_sorted = sorted(genre_count.items(), key=lambda item: (-item[1], item[0].casefold()))
    write_csv(
        output_dir / "spotify_genre_tag_rows.csv",
        ["genre_tag", "track_rows"],
        [[name, count] for name, count in genre_sorted],
    )

    period_labels = [f"{low}-{high}" for low, high in PERIODS]
    artist_period_rows: list[list[object]] = []
    for period in period_labels:
        leaders = sorted(
            ((artist, count) for (p, artist), count in artist_period.items() if p == period),
            key=lambda item: (-item[1], item[0].casefold()),
        )
        cutoff = leaders[min(9, len(leaders) - 1)][1]
        leaders = [item for item in leaders if item[1] >= cutoff]
        artist_period_rows.extend([[period, rank, artist, count] for rank, (artist, count) in enumerate(leaders, 1)])
    write_csv(
        output_dir / "spotify_artist_period_top10.csv",
        ["period", "period_rank", "artist_credit_string", "top_hits_rows"],
        artist_period_rows,
    )

    popularity_rows = []
    popularity_output = []
    for genre, scores in genre_popularity.items():
        mean_score = sum(scores) / len(scores)
        popularity_rows.append([genre, len(scores), f"{mean_score:.2f}"])
        popularity_output.append({"tag": genre, "n": len(scores), "mean": round(mean_score, 4)})
    popularity_rows.sort(key=lambda row: (-int(row[1]), str(row[0]).casefold()))
    popularity_output.sort(key=lambda row: (-int(row["n"]), str(row["tag"]).casefold()))
    write_csv(
        output_dir / "spotify_genre_popularity.csv",
        ["genre_tag", "track_rows_n", "mean_dataset_popularity_score_0_100"],
        popularity_rows,
    )

    write_csv(
        output_dir / "spotify_source_audit.csv",
        ["stage", "rows", "definition"],
        [
            ["source file", raw_count, "All rows in the supplied CSV before filtering or deduplication"],
            ["exact full-row deduplication", dedup_count, "First instance retained for each identical complete row"],
            ["analysis window", len(rows), f"Deduplicated rows where year is {START_YEAR} through {END_YEAR}, inclusive"],
            ["rap-related tag rows", sum(yearly_rap.values()), "Window rows carrying rap, hip hop, hip-hop, or trap token"],
        ],
    )

    artist_cutoff = artist_sorted[min(9, len(artist_sorted) - 1)][1]
    artist_top = [item for item in artist_sorted if item[1] >= artist_cutoff]
    website_data = {
        "yearly": yearly_output,
        "artistTop": [{"name": name, "count": count} for name, count in artist_top],
        "genreTags": [{"tag": name, "count": count} for name, count in genre_sorted],
        "genrePopularity": popularity_output,
        "artistPeriodTop10": [
            {"period": row[0], "rank": row[1], "name": row[2], "count": row[3]}
            for row in artist_period_rows
        ],
        "source": {"rawRows": raw_count, "deduplicatedRows": dedup_count, "analysisRows": len(rows),
                   "sourceSha256": source_hash, "window": f"{START_YEAR}-{END_YEAR}"},
    }
    (output_dir / "spotify_summaries.js").write_text(
        "window.rapRecognitionSpotify = " + json.dumps(website_data, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )

    print(f"Built summaries from {len(rows)} analysis rows; source SHA-256 {source_hash}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path, help="Path to songs_normalize.csv")
    parser.add_argument("--output-dir", default=Path(__file__).resolve().parents[1] / "data", type=Path)
    args = parser.parse_args()
    build(args.input, args.output_dir)


if __name__ == "__main__":
    main()
