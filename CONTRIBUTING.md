# Contributing to `ai-agent-builder-skills`

Thank you for helping improve `ai-agent-builder-skills`! This repository is intentionally simple: **every skill under `skills/<name>/` is self-contained and edited directly**—no build step required.

## Clean-Room MIT & Evidence Rules

1. **MIT Clean-Room Writing:** Never paste prose, code, or diagrams from proprietary sites, commercial catalogs, CC BY-SA content, or repositories without a clear permissive license (`MIT` or compatible). Synthesize original explanations grounded in primary documentation, specs, or papers and cite the primary URL.
2. **Real Patterns Only ("No Tension, Not a Pattern"):** A pattern must address a recurring architectural or runtime problem with real trade-offs (*forces*), LLM vs. deterministic code boundaries, and failure modes.
3. **Self-Contained Skill Directories:** Keep every link inside `skills/<name>/` strictly local (`references/`, `scripts/`, `assets/`). Never use `../` paths escaping a skill folder or symlinks. If two skills need the same pattern card, copy the card into both skills' `references/patterns/`.

## 2-Step Workflow to Add a New Pattern

1. **Add the pattern card directly inside the target skill:**
   - Copy [`templates/pattern-card.md`](templates/pattern-card.md) into `skills/<skill-name>/references/patterns/<pattern-name>.md` when the pattern has real forces and failure modes to document. For procedural guidance, a short card is enough: a "use when" line, numbered steps or a table, a `## Verify` section, and `## References`.
   - Add one row to `skills/<skill-name>/references/pattern-index.md` (and optionally a symptom row in [`FAILURES.md`](FAILURES.md)).
2. **Validate and test:**
   ```bash
   python scripts/validate_repo.py
   pytest -v
   ```

## Adding an Agent UI Component Card

Copy [`templates/component-card.md`](templates/component-card.md) into `skills/agent-ui-ux/references/components/<component-slug>.md`, add one row to that folder's `index.md`, and hold the card to `spec-standard.md` in the same folder. Write the guidance yourself from what the component must do. Commercial component catalogs may be surveyed and cited but not copied.

## Authoring Rules for `SKILL.md`

- Keep YAML frontmatter strictly within the 6 `agentskills.io` fields (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`).
- Start the description with the task it owns. Aim for roughly 200–300 characters. Add an exclusion only when it resolves a likely collision. The validator caps descriptions at 950 UTF-16 code units for host compatibility.
- Give new skills a distinct deliverable. Add a focused reference to the existing owner when the new material answers one specialized case in an existing workflow. Link references where they are needed and keep shared standalone copies synchronized.
- Keep `SKILL.md` short. The validator warns above 350 lines and rejects above 450. Add trigger cases for the new intent and the nearest competing intents.
- Keep catalog descriptions and versions aligned with frontmatter. Local upstream checkouts belong in `repo_refer/`, outside the installable skill tree.
