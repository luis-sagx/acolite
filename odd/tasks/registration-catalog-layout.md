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
- [x] Registration uses the desktop width more effectively, reduces the decorative side panel, and keeps field values fully visible. Implemented via a wider desktop split and min-width-safe fields; detector returned no findings.
- [x] Catalog actions have clear contrast and button affordance for users with reduced color discrimination. Service uses a high-contrast outlined violet action; product remains a solid violet action.
- [x] Catalog container and its action buttons use a coherent, intentional color relationship. Opportunity header and CTAs use the same violet tokens; cards retain calm surfaces with subtle violet borders.
- [x] Review focused diff and run the Impeccable detector on changed UI files; detector returned no findings.

## Tasks
- [x] RLC-1 Reflow business registration fields responsively and compact excessive spacing. Implemented in `src/styles.css`; reviewed focused diff and Impeccable detector reported no findings for this file.
- [x] RLC-2 Normalize catalog violet styling and remove conflicting color overrides. Scoped the catalog header and actions to the shared violet tokens in `src/entrepreneur.css`; focused diff reviewed and Impeccable detector reported no findings.
- [x] RLC-3 Give the registration form more desktop width, reduce the decorative side panel, and prevent input values from clipping. Implemented in `src/styles.css`.
- [x] RLC-4 Increase catalog button contrast and make both actions visually recognizable with consistent styling. Implemented in `src/entrepreneur.css`.
- [x] RLC-5 Align catalog header and action colors into one coherent palette. Implemented in `src/entrepreneur.css`.
- [x] RLC-6 Replace the cramped business registration layout, align commercial and location fields, and give contact and actions a clear place in the form. Chrome rendered the three sections at 1440, 900 and 390 px without horizontal overflow. At 1440 × 900 the entire form fit on screen.
- [x] RLC-7 Darken shared page heading backgrounds and give both catalog actions the same gold treatment. Chrome showed the shared gradient on catalog and opportunities and the same gold fill and dark label on both catalog actions. Button text contrast is 7.95:1.
- [x] RLC-8 Brighten the business order price color while keeping it readable on white. Set the business order total to a brighter amber (`#a86d00`) and confirmed the Impeccable detector returned no findings.
- [x] RLC-9 Style both catalog actions like the light gold “Mis pedidos” button, with a gold border, pale fill and dark gold label.
- [ ] RLC-10 Brighten gold accents and amounts across the shown reward, offer, and opportunity screens while retaining readable contrast.
- [ ] RLC-11 Blend the proposal action strip into its warm parent surface instead of showing a white block.
- [ ] RLC-12 Make the four offer overview/coordination panels equal width.
- Scope update: gold uses the shared `--brand-gold-ink` token, so brightening that token will update the reward, offer, and opportunity amounts shown in the captures. The offer page already uses two equal panels on top; its lower 1.35:0.68 split is the unequal pair to correct, producing four equal panels across the 2×2 layout. The proposal action strip needs a transparent/warm surface so it inherits its surrounding container.
- [x] RLC-10 Brighten gold accents and amounts across the shown reward, offer, and opportunity screens while retaining readable contrast. Shared ink is now `#916300` and remains above 4.5:1 on white and pale gold.
- [x] RLC-11 Blend the proposal action strip into its warm parent surface instead of showing a white block. The action row background is transparent.
- [x] RLC-12 Make the four offer overview/coordination panels equal width. Lower offer panels now match the equal two-column summary above and stack on narrow screens.
- [x] RLC-13 Add spacing between registration actions and give Cancel a visible outlined button style. Desktop column gap increased; Cancel has a 44px target, pale background, visible border, and violet hover.
- [x] RLC-14 Increase text contrast on the proposal budget panel, business profile preview, and rewards balance. Light foregrounds now override the global heading color on dark gradient surfaces.
- Route: delegated direct for RLC-13–14 because the changes touch three distinct style contexts in multiple files. Forecast under 100 authored lines.

## Progress and evidence
- Exploration: `BusinessForm` is in `src/App.jsx`; its width and layout are in `src/styles.css`. Catalog is in `src/EntrepreneurScreens.jsx` and `src/entrepreneur.css`.
- CodeGraph initialization was unavailable (`gentle-ai` command missing); targeted filesystem exploration used after reporting the fallback.
- Engram mirror is pending: `engram save` could not acquire `/home/luissagnay/.engram/.instance-id.lock` because that location is read-only in this runtime. Local task file is preserved.
- TDD source: no explicit setting found in inspected project context; effective mode treated as disabled.
- RLC-1 verification: focused diff reviewed; Impeccable detector returned `[]` for changed UI styles. No test suite run as instructed.
- RLC-1 commit: `9d8365c` (`style: compact business registration layout`).
- RLC-2 verification: focused diff reviewed; Impeccable detector returned `[]` for changed UI styles. No test suite run as instructed.
- RLC-2 commit: `c59460e` (`style: unify catalog violet palette`).
- RLC-3 commit: `6f3d8f5` (`style: widen business registration panel`).
- RLC-4 and RLC-5 commit: `777ef2e` (`style: improve catalog action contrast`).
- Follow-up feedback: screenshots show the registration panel still wastes horizontal space and input text clips; catalog buttons lack contrast/affordance and feel disconnected from the header. Engram project lookup also failed (`unknown project`); mirror remains pending.
- Follow-up route: delegated direct. Trigger evidence: latest layout and palette understanding spans `src/App.jsx`, `src/styles.css`, `src/entrepreneur.css`, and `src/EntrepreneurScreens.jsx`; the last two also have concurrent uncommitted edits, so edits must stay narrowly scoped.
- RLC-3–RLC-5 verification: focused diff reviewed; Impeccable detector returned `[]` for `src/styles.css` and `src/entrepreneur.css`. No tests run per session instructions.
- Latest screenshots reopen the registration layout and palette work. RLC-6 and RLC-7 use delegated direct because the mapping spans four source files and implementation touches multiple stylesheets. Forecast for this pass is under 150 authored lines. Existing task runner remains unset and Engram recovery is unavailable for this project.
- Follow-up verification: Vite build succeeded in a temporary directory. Impeccable returned no findings and the CSS diff passed the whitespace check. Chrome captures validated layout and computed colors. The local-file capture could not load the root-relative logo. No automated suite is configured. RDD is disabled by default and unmanaged for this work.
- Engram mirror remains pending because the memory store is read-only in this runtime.
- RLC-6 and RLC-7 commit: `c8724fa` (`style: rework registration and unify title colors`).
