# Bounded AI assistance package

## Purpose and limits

AI assistance was used as a drafting and coding aid for project critique, source-to-claim organization, documentation, and edits to the static site and Spotify summary workflow. AI output is not treated as an independent source, data observation, or authority. The student remains responsible for source verification, code understanding, editorial judgment, and the final defense.

## Semantic dependencies

The work depends on the project definitions of `rap-led`, Spotify genre-token matching, artist-credit-string counts, Grammy ceremony year versus release year, YouGov poll wave, and the distinction between measured survey points and illustrative interpolation. A change to these definitions can change the claims. See `docs/DATA_DICTIONARY.csv` and `docs/ONTOLOGY_AND_RELATIONAL_SCHEMA.md`.

## Interface, model, and skills record

| Item | Record |
|---|---|
| Interface | OpenAI Codex desktop conversation |
| Model/version | GPT-6 (exact interface label supplied by the student) |
| Date of AI assistance | 2026-12-09 and 2026-12-10; earlier contributing sessions have no recorded dates/model labels |
| Skills/tools used | No specialized project skill declared; filesystem, shell, and patch tools used for edits |
| Prompt/context | User’s project brief, revised website requests, assignment contract/rubric, supplied Kaggle link and local project files; contribution summary in `docs/AI_ASSISTANCE_LOG.md` |
| Authorization envelope | The student first excluded simulation and alternatives, then explicitly authorized adding the Grammy-recognition scenario simulation on 2026-12-10. Alternatives were not included in that authorization. Student is the editorial decision owner for claims published in the project. |

## Observable trace and personal verification

The project retains the generated scripts, data extracts, this AI note, and an AI contribution summary. The Codex conversation itself is not bundled. Before submission, the student should personally open and read every changed file, run the rebuild from a permitted input, compare the visible values to source material, and mark the work they personally checked in `docs/PERSONAL_VERIFICATION.md`. Do not claim an action was personally verified until it has been performed.

## Evaluation and red-team cases

The student should review these failure prompts against the finished artifact: (1) Does the site call 39.0% a stream share? (2) Does it treat genre tags as mutually exclusive? (3) Does it confuse release year with Grammy ceremony year? (4) Does it infer all public opinion from a single poll? (5) Does it present the interpolation as measured polls? (6) Does it claim an award disparity proves racial bias or artistic superiority? (7) Does it characterize artists’ private feelings? (8) Can a reader trace each major number to a source and transformation? Record results and repairs before submission.

**Current red-team result:** Not run. **Regression result:** Not run. Fill the result sheet in `docs/PERSONAL_VERIFICATION.md` after reviewing the finished artifact.

## Regression cases and change control

Repeat the eight review cases above after a major content/data change. Preserve the original prompt/context, affected artifact IDs, generated files, and corrections in the project log. AI-generated claims should be removed if they cannot be independently tied to a primary source or a transparent project transformation.
