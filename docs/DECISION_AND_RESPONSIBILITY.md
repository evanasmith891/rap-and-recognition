# Decision, responsibility, and revision plan

## Decision owner and recommendation

Evan Smith is the project editor and decision owner for editorial actions: include, qualify, correct, pause, or remove claims in the published data story. This is the decision the student has authority to make. It does not make the student an authority over Grammy voting, platforms, artists, schools, or listeners. The recommendation is to publish only bounded descriptive claims with source, unit, time window, denominator, transformation, and limitation visible near each claim. If the instructor expects an external institution or community representative to own a different consequential action, that role and action still need to be specified.

## Expected consequences

Readers may gain a clearer picture of how Grammy awards, critics’ lists, hit-list inclusion, survey attitudes, and audience reception differ. A risk is that a compelling narrative about underrecognition may cause readers to treat selected datasets as proof of bias or objective artistic superiority. The countermeasure is to show the competing measures, source limits, and alternative explanations alongside the interpretation.

## Contestability and correction

The project is intended for public viewing. Each claim should link to its source and method so readers and represented stakeholders can identify a coding decision, challenge it, or report a broken source. Proposed low-maintenance setup: publish the static site with GitHub Pages and add a public Google Form titled “Rap & Recognition: corrections and feedback.” Do not collect email addresses by default or request sensitive personal information. Link the form from the site footer once it exists. This channel is a plan, not yet a live endpoint.

Evan Smith is the named monitor. Check submissions weekly during the first month after launch, then at least monthly while the site remains public. Acknowledge actionable reports, verify them against source records, and record corrections in `docs/CHANGELOG.md` with affected claim/artifact IDs, old and new value, reason, source, editor, and date. A corrected release supersedes the prior version; preserve its registry status and do not silently overwrite an interpretation.

## Monitoring and ownership

Before submission, the student editor checks source links, source dates, downloaded CSV totals, chart labels, and unresolved questions. If maintained after submission, check mutable chart pages and source URLs once per academic term or before reuse. The student owns monitoring, correction, and retirement decisions; the instructor can advise on the course contract but does not become the site’s editor unless explicitly agreed.

## Stop and escalation conditions

Pause publication of a specific claim if its source cannot be located, denominator cannot be reproduced, citation no longer supports it, a data permission condition is exceeded, a subgroup is presented outside the source population, or a transformation is not reproducible. Escalate source-use uncertainty to the instructor before bundling data. Remove or restate a claim when a correction cannot be resolved promptly. Do not treat course approval as broader permission beyond its stated scope.

## Versioning and retirement

Each release should record a date and version, source snapshot/checksum where permitted, transformation version, and evidence-ledger status. A changed source or coding rule creates a new derived version; prior versions are superseded, not silently erased. Retire the project or individual figure if its source becomes inaccessible, its permission is incompatible, or its central measure can no longer be reproduced. Maintain the decision log in `docs/CHANGELOG.md`.
