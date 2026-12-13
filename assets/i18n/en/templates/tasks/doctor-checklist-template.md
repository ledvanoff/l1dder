# TASK-NN.99: Sprint Hygiene & Doctor Checklist — Plan

> **MODEL INSTRUCTION:** Mandatory final task of every sprint `SPRINT-NN` (`docs/sprints/SPRINT-NN-<slug>/tasks/TASK-NN.99-doctor/`). Closing `SPRINT-NN` is forbidden until all 4 blocks are completed and the human replies `"ok"` on Human UAT.

| Task Passport Field | Value |
|---------------------|-------|
| **Sprint Task ID** | `TASK-NN.99` (e.g., `TASK-01.99`) |
| **Spec Step ID** | `FEAT-NNN.99` ([`docs/specs/FEAT-NNN-<slug>/tasks.md`](../../../../specs/FEAT-NNN-<slug>/tasks.md)) |
| **Parent Sprint ID** | [`SPRINT-NN`](../../README.md) |
| **Parent Feature / Spec ID** | [`FEAT-NNN`](../../../../backlog.md#feat-nnn) ([`docs/specs/FEAT-NNN-<slug>/`](../../../../specs/FEAT-NNN-<slug>/)) |
| **Parent Idea ID** | [`IDEA-NNN`](../../../../ideas.md#idea-nnn) |
| **Task Type** | `chore` (Mandatory Sprint Hygiene & Doctor Checklist) |
| **Task Status** | `📋 planned` → `🚧 in-progress` → `✅ realized` |
| **Git Branch** | `chore/sprint-NN-TASK-NN.99-doctor` |

---

## 1. Goal

Perform a complete technical audit of `SPRINT-NN` (`FEAT-NNN` ← `IDEA-NNN`), execute approved end-to-end E2E scenarios until a green re-run, **mandatorily synchronize long-term documentation (`docs/concept/`, `docs/specs/`, `docs/adrs/`, `l1dder/rules/`)**, and hand over a clear Human UAT checklist.

---

## 2. 4 Mandatory Blocks of the Doctor Checklist

### Block 1. Code & Repo Doctor + Two-Axis `code-review`
- [ ] 1.1. Run `make ci` (`lint` + `typecheck` + `test` + `build`) with 0 errors; every warning is either fixed or recorded in tech debt.
  - [ ] Run the project checks listed under `Doctor additions` in `l1dder/rules/30-tech-stack.mdc` (property-based tests, visual audits, security scans, migration checks — whatever the project lists).
- [ ] 1.2. Perform **Two-Axis Review**:
  - [ ] **Axis 1 (`Standards`):** compliance with `10-conventions.mdc`, `30-tech-stack.mdc`, Deep Modules (`codebase-design`), and `ponytail-audit` (0 leftover debug logs, dead files, or memory leaks).
  - [ ] **Axis 2 (`Spec`):** verify every Acceptance Criterion in `docs/specs/FEAT-NNN-<slug>/requirements.md`.
- [ ] 1.3. Harvest technical debt via **`ponytail-debt`** (`(#|//) ?(shortcut|ponytail):`) and ensure 0 `[no-trigger]` markers remain.

### Block 2. Agent End-to-End E2E Verification (Full User Simulation)
- [ ] 2.1. Run automated checks (`make test-e2e`, if present) and rebuild the environment with fresh code.
- [ ] 2.2. Execute every approved end-to-end scenario from `l1dder/templates/tasks/doctor-e2e-scenarios-template.md` in a live environment/browser (tooling defined in `30-tech-stack.mdc`):
  - [ ] Record each step ✅/❌ with concrete numbers and observed facts; check console and network for `4xx/5xx`.
  - [ ] **Login / 2FA guard:** if you hit a sign-in form, 2FA, or captcha — stop and ask the human to sign in; never guess passwords.
- [ ] 2.3. Every ❌ → add a row to "Found Defects" below → fix via `diagnosing-bugs` (`RED → GREEN`) → `make ci` → rebuild.
- [ ] 2.4. **Re-run all affected scenarios end-to-end until green.** Handing off to Block 4 (Human UAT) is allowed only after a green re-run.
- [ ] 2.5. Prefix test data with `E2E-`; write into external master systems only after human `"ok"`; list `E2E-` records for cleanup after UAT.

### Block 3. Mandatory Living Docs Sync & `retro`
- [ ] 3.1. Update `docs/concept/{idea,vision,architecture,data-model,integrations,api-contracts}.md` and the root `GLOSSARY.md`.
- [ ] 3.2. Update `docs/specs/FEAT-NNN-<slug>/{requirements,design,tasks}.md` to match the actual implementation.
- [ ] 3.3. **Agent environment retro (`retro`):** record where the sprint wasted time (navigation, missing `Makefile` checks, wrong rules).
  - **Project rules** — only `l1dder/rules/30-tech-stack.mdc` and `l1dder/rules/40-skills-router.mdc`, then `npx l1dder@latest sync`. Domain terms stay in the root `GLOSSARY.md`.
  - **Methodology rules** (`00-methodology.mdc`, `10-conventions.mdc`, `20-workflow.mdc`, bundled skills) — only via `/l1-evo`. Do not edit core rules in place: `sync` overwrites them or raises a manifest conflict.
  - Update `docs/adrs/` when the sprint made an architectural decision.

### Block 4. Human UAT & Cascading Closure
- [ ] 4.1. Present the Block 1–3 report, Found Defects table, and step-by-step Human UAT instructions at `⛔ STOP #2`.
- [ ] 4.2. ⛔ **STOP #2:** Wait for human UAT results and explicit `"ok"`. Triage feedback:
  - **defect** (broken or diverges from spec/expectation) → log in "Found Defects", fix here (`RED → GREEN`), run `make ci`, and re-run E2E until green;
  - **new capability** (not in the spec) → do not implement in `.99`; ask the human whether to append to a related idea or create a new one via `/l1-idea`.
- [ ] 4.3. After human `"ok"`, cascade `✅ realized` across all 6 files (`summary.md`, `SPRINT README.md`, `tasks.md`, `docs/backlog.md`, `docs/roadmap.md`, `docs/ideas.md`). In `docs/roadmap.md`, move `SPRINT-NN` into the table `4. Completed Sprints` and promote the next sprint to `1 (CURRENT)`.

---

## Found Defects

| ID | Source (`review` / `E2E` / `UAT`) | Defect | Root Cause | Fix | Status |
|:--:|:---------------------------------:|--------|------------|-----|:------:|
| D1 | review | `[example: defect description]` | `[root cause]` | `[fix + test]` | ✅ |

---

## 3. Definition of Done (DoD)

**Agent verifies:**

| # | Criterion | Verification Method |
|---|-----------|---------------------|
| 1 | Full quality and build pipeline passes with 0 errors; every warning is either fixed or recorded in tech debt | `make ci` |
| 2 | Automated checks pass | `make test-e2e` (if present) |
| 3 | Approved end-to-end E2E scenarios pass with a green re-run and all defects closed | Live agent run per `doctor-e2e-scenarios-template.md` |
| 4 | Long-term documentation (`concept/`, `specs/`, `adrs/`, `l1dder/rules/`) is synced | Block 3 audit + `git status` |

**Human verifies (Human UAT — fill for the user):**

1. **Run command:** `[e.g.: make dev -> open http://localhost:3000]`
2. **Manual scenario 1:** `[step by step what to click → expected result]`
3. **Manual scenario 2:** `[edge cases]`
