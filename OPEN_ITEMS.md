# Resolved answers and remaining student actions

## Instructor answers recorded 2026-12-10

- **Deliverables mismatch:** Instructor said not to worry about the assignment saying ten deliverables while listing eight.
- **Model requirement:** Descriptive analysis is not sufficient. A seeded Grammy scenario simulation (RR-SIM-01) has now been added after Chapter 1. It is conditional on hypothetical eligible-pool share and selection odds; it is not empirically validated against unavailable eligible-album or voting data. Evan must personally review the equations/code, record sensitivity scenarios, and explain validation limits. Separate alternatives work remains.
- **Data redistribution:** Instructor reports permission approved for the class project. No separate terms or upstream license text were supplied. The source CSV is not currently in the project folder; include it with attribution if the approval covers that use, or document the exact retrieval path and conditions.
- **Decision owner:** The editor/decision-owner distinction is explained in `docs/DECISION_AND_RESPONSIBILITY.md`. Evan owns editorial decisions about including, qualifying, correcting, pausing, or withdrawing claims. This does not give him authority over Grammy, platform, or school decisions. If the instructor means an external decision owner, ask them to name the role and controlled action.
- **Word count:** References, captions, and appendices do not count toward the 1,500–2,000 word defense; keep the main body in range.
- **Time window:** No verified 2026 critics’ leader exists. Grammy nominations and counted wins are measured through 2025; the 2026 winner remains only to contextualize the 2025 critics’ leader. No 2026 nominations are included.
- **Public feedback:** The instructor wants the site published publicly. A proposed GitHub Pages + public Google Form workflow is documented in `docs/PUBLISHING_AND_FEEDBACK.md` and `docs/DECISION_AND_RESPONSIBILITY.md`. Neither hosting nor a form is live yet.

## Student-reported verification record

- **Name / section:** Evan Smith, CS 180-02.
- **Personally collected:** Initial websites, Kaggle datasets, and sources that led to the project ideas.
- **Personally checked:** All file paths and dates; detailed claim-by-claim checks still need entries in `docs/PERSONAL_VERIFICATION.md`.
- **Can explain without AI:** Yes, per student; identify the exact files and methods in the final defense.
- **AI label:** GPT-6, supplied by the student. Earlier session dates and labels remain unknown.
- **Validator:** Student reports a run on 2026-10-20 that failed with `critic leaders should cover 1990–2025 with nine rap/hip-hop-coded years`. That is a historical result; the current files were edited later and need a fresh run.
- **Red-team:** Not completed.
- **Unresolved disagreement:** Student reports none; manual genre-coding decisions remain documented.

## Remaining actions before submission

1. Personally review the scenario model and record sensitivity comparisons in docs/SIMULATION_MODEL.md; complete the remaining alternatives analysis. The project documents model purpose, represented world, equations, bounds, deterministic seed, planned invariant checks, objective, constraints, tradeoffs, and a bounded recommendation. The current simulation was not executed or independently validated during this editing pass.
2. Add the approved Spotify source CSV as a frozen input with attribution, or include exact retrieval instructions and the approval scope. The current project has derived summaries but not the raw source.
3. Choose/create a public GitHub repository and deploy the static site using the root index.html; then put the actual Pages URL in README.md, docs/ENVIRONMENT.md, canonical and og:url metadata in index.html, and a visible site link for the instructor. Add the live corrections/feedback link after creating the form.
4. Rerun `python3 scripts/validate_project_data.py` after the current edits and record its date and output; do not replace the historical result above.
5. Complete the source/claim checklist and all red-team cases in `docs/PERSONAL_VERIFICATION.md`.
6. Finish the 1,500–2,000 word defense and five-minute video; references, captions, and appendices are excluded from the word count.
