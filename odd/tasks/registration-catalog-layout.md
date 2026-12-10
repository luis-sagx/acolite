# Registration and catalog visual consistency

## Objective
Reduce unnecessary scrolling in business registration and unify the violet treatment across the catalog while preserving the existing responsive Acolite visual style.

## Problem and rationale
The business registration form is constrained to a narrow single column on desktop, creating excess vertical scrolling and leaving wide-screen space unused. The catalog mixes violet and indigo values through repeated tokens and overrides.

## Scope and constraints
- Work on the current branch `feat/proposal-review-rewards-violet`.
- Keep unrelated working-tree changes untouched.
- Registration: place short related fields in two columns on wide screens; keep long fields full width; collapse to one column on narrow screens.
- Catalog: unify its prominent header and actions on the established brand violet; remove conflicting overrides.

## Authorized scope
Edit the existing registration and catalog UI styles/components only as needed for the approved design. No backend or content changes.

## TDD configuration
Mode: disabled (no project/session setting found; ordinary checks only).
Runner: none configured for this task. Do not add tests or run tests unless requested.

## Delivery
Route: delegated direct. Trigger evidence: implementation spans at least two non-trivial UI files. Forecast: under 400 authored changed lines. Delivery strategy: ask-on-risk. RDD switch: not checked; no review process initiated.

## Acceptance criteria and checks
- [x] Wide registration form uses available horizontal space and shorter vertical flow; mobile remains a readable single column.
- [x] Catalog header and primary actions share one consistent violet token/treatment.
- [x] Review focused diff and run the Impeccable detector on changed UI files; detector returned no findings.

## Tasks
- [x] RLC-1 Reflow business registration fields responsively and compact excessive spacing. Implemented in `src/styles.css`; reviewed focused diff and Impeccable detector reported no findings for this file.
- [x] RLC-2 Normalize catalog violet styling and remove conflicting color overrides. Scoped the catalog header and actions to the shared violet tokens in `src/entrepreneur.css`; focused diff reviewed and Impeccable detector reported no findings.

## Progress and evidence
- Exploration: `BusinessForm` is in `src/App.jsx`; its width and layout are in `src/styles.css`. Catalog is in `src/EntrepreneurScreens.jsx` and `src/entrepreneur.css`.
- CodeGraph initialization was unavailable (`gentle-ai` command missing); targeted filesystem exploration used after reporting the fallback.
- Engram mirror is pending: `engram save` could not acquire `/home/luissagnay/.engram/.instance-id.lock` because that location is read-only in this runtime. Local task file is preserved.
- TDD source: no explicit setting found in inspected project context; effective mode treated as disabled.
- RLC-1 verification: focused diff reviewed; Impeccable detector returned `[]` for changed UI styles. No test suite run as instructed.
- RLC-1 commit: `9d8365c` (`style: compact business registration layout`).
- RLC-2 verification: focused diff reviewed; Impeccable detector returned `[]` for changed UI styles. No test suite run as instructed.
- RLC-2 commit: `c59460e` (`style: unify catalog violet palette`).
- Next step: Engram mirror remains pending because its lock location is read-only; source changes are committed and unrelated workspace changes remain untouched.
