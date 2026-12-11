# Environment and reproducibility record

## Website

- Static HTML, CSS, and browser JavaScript; no build step or package manager.
- Browser must support modern ECMAScript, SVG, HTML `<details>`, and CSS Grid.
- Fonts and photographs are remote assets, so those visual assets require internet access. The local charts and text use the project files.

## Data rebuild and audit

- Python **3.10 or newer**, standard library only.
- No network calls occur in the scripts. The input CSV is not currently bundled. The student reports instructor approval for class-project redistribution on 2026-12-10; retain attribution and follow the approval scope.
- The browser simulation uses 10,000 Monte Carlo replications and fixed seed 0x5EED2026 (decimal 1592598566), so identical inputs produce identical output. No third-party simulation library is used.
- Run `python3 scripts/build_spotify_summaries.py --input /path/to/songs_normalize.csv` to regenerate Spotify summary CSVs and `data/spotify_summaries.js`.
- Run `python3 scripts/validate_project_data.py` to perform structural and reconciliation checks. This validation script has not been run in the current editing pass.

## Public site record

- **Live URL:** Pending GitHub Pages deployment; see docs/PUBLISHING_AND_FEEDBACK.md.
- After deployment, add the exact URL to this record and README.md, then set canonical and Open Graph URL metadata in index.html.

## Known reproduction boundary

All source CSVs except the Spotify source are represented by class-friendly local extracts and checksums. The simulation uses the Grammy slot schedule encoded by categorySlots in app.js and the deterministic seed above. The raw Spotify CSV is currently omitted even though the student reports instructor approval to redistribute it for class use. A reader needs the source copy or exact retrieval instructions to reproduce the summary from input. See `docs/PROVENANCE_REGISTER.csv`, `docs/IMMUTABLE_SOURCE_MANIFEST.csv`, and `OPEN_ITEMS.md`.
