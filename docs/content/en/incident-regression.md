# Incident-Derived Regression Cases

Use when adding coverage for a recurring, costly, or consequential existing failure.

1. Start from the affected user outcome and a directly observed event, final state, or decision boundary. Capture only the facts needed to reproduce it. Build a scrubbed, resettable fixture with the initial state, expected postcondition, and observable historical failure.
2. Keep the lowest useful test layer. Replay recorded tool or provider events for a deterministic state bug. Run live model trials when the bug depends on model decisions. Use a negative control such as a no-op run or a historically bad trace to show that the assertion matters.
3. Grade the final outcome plus any policy invariant the final state cannot reveal. Accept other valid sequences unless order itself is required. Include the nearby valid behavior that should still pass.
4. Record case provenance, versions, and what the fixture proves. Deduplicate incidents that reproduce the same invariant and keep severe cases in the release gate appropriate to their cost and risk.
