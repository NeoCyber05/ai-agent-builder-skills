# Skill Evaluations

[Trigger cases](triggers.jsonl) cover direct requests, neighboring skill boundaries, and unrelated tasks. [Smoke scenarios](smoke-scenarios.md) check what the selected skill changes about the work.

## Routing check

Start each case in a fresh session with the published skill names and descriptions available. Give the host only the `query`. Record the first skill it actually reads or invokes, or `null` if it uses none. Compare that with `expected_skill`. Record unnecessary additional skill reads and treat an explicit second deliverable separately. Keep model, host, and enabled skill set fixed for comparisons.

Report the number of cases and per-skill precision and recall. Precision is correct first selections divided by all first selections of that skill. Recall is correct first selections divided by cases that expected it. Record unintended loads on negative cases and the competing skill in wrong selections. Keep held-out cases for judging description changes. Track references loaded separately to catch context regressions even when the first selection is correct.

The Python suite validates catalog and packaging. The trigger cases need behavioral runs to measure real activation. Use representative prompts for each installed host, including the closest neighboring cases.
